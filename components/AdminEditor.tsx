"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";

type Item = { id: string; page_key: string; block_key: string; title: string; eyebrow: string; body: string; image_url: string | null; sort_order: number; published: boolean };
const pages = ["home", "thanuja", "kalyan", "community", "updates"];
const blank = (): Omit<Item, "id"> => ({ page_key: "home", block_key: "", title: "", eyebrow: "", body: "", image_url: "", sort_order: 0, published: true });

export default function AdminEditor() {
  const [items, setItems] = useState<Item[]>([]);
  const [draft, setDraft] = useState<Omit<Item, "id"> & { id?: string }>(blank());
  const [page, setPage] = useState("home");
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function getToken() {
    if (!supabase) return "";
    const { data } = await supabase.auth.getSession();
    return data.session?.access_token || "";
  }
  async function load() {
    setLoading(true); setMessage("");
    const access = await getToken(); setToken(access);
    if (!access) { setMessage("Sign in with your KTVerse account to continue."); setLoading(false); return; }
    const response = await fetch("/api/admin/content", { headers: { Authorization: `Bearer ${access}` }, cache: "no-store" });
    const result = await response.json();
    if (!response.ok) setMessage(result.error || "Unable to open the admin editor.");
    else setItems(result.items || []);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  const visibleItems = useMemo(() => items.filter(item => item.page_key === page), [items, page]);
  function edit(item: Item) { setDraft({ ...item }); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function fresh() { setDraft({ ...blank(), page_key: page }); }

  async function save() {
    setBusy(true); setMessage("");
    const response = await fetch("/api/admin/content", { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify(draft) });
    const result = await response.json();
    if (!response.ok) setMessage(result.error || "Save failed.");
    else { setItems(old => [...old.filter(item => item.id !== result.item.id), result.item]); setDraft({ ...result.item }); setMessage("Saved. Published content is now available to the website."); }
    setBusy(false);
  }

  async function upload(file?: File) {
    if (!file) return;
    setBusy(true); setMessage("Uploading image…");
    const form = new FormData(); form.append("file", file);
    const response = await fetch("/api/admin/upload", { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: form });
    const result = await response.json();
    if (response.ok) { setDraft(old => ({ ...old, image_url: result.url })); setMessage("Image uploaded. Save the content block to publish it."); }
    else setMessage(result.error || "Image upload failed.");
    setBusy(false);
  }

  async function remove(item: Item) {
    if (!confirm(`Delete “${item.title || item.block_key}”? This cannot be undone.`)) return;
    setBusy(true);
    const response = await fetch(`/api/admin/content?id=${encodeURIComponent(item.id)}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    const result = await response.json();
    if (response.ok) { setItems(old => old.filter(row => row.id !== item.id)); if (draft.id === item.id) fresh(); setMessage("Content block deleted."); }
    else setMessage(result.error || "Delete failed.");
    setBusy(false);
  }

  return <main className="pagehead admin-editor">
    <div className="eyebrow">KTV / CONTROL ROOM</div>
    <h1>Website content editor</h1>
    <p className="muted">Manage text and image blocks across every KTVerse page. Only approved administrators can save changes.</p>
    {message ? <div className="notice" role="status">{message}</div> : null}
    {loading ? <p className="muted">Checking administrator access…</p> : message.includes("Sign in") || message.includes("Administrator") || message.includes("invalid") ? null : <>
      <div className="admin-toolbar">
        <label className="field">Page<select value={page} onChange={e => { setPage(e.target.value); setDraft({ ...blank(), page_key: e.target.value }); }} className="admin-select">{pages.map(key => <option key={key} value={key}>{key.toUpperCase()}</option>)}</select></label>
        <button className="btn ghost" type="button" onClick={fresh}>＋ New content block</button>
      </div>
      <div className="notice admin-help">
        <strong>Content IDs guide:</strong> Home uses <code>hero</code>, <code>thanuja-card</code> and <code>kalyan-card</code>. Thanuja storybook chapters use <code>chapter-01</code> through <code>chapter-09</code>. Kalyan, Community and Updates use <code>intro</code> for the page introduction; any other ID creates an additional content section.
      </div>
      <section className="admin-edit card">
        <div className="eyebrow">{draft.id ? "EDIT CONTENT" : "NEW CONTENT BLOCK"}</div>
        <div className="grid2">
          <label className="field">Page key<input value={draft.page_key} onChange={e => setDraft(old => ({ ...old, page_key: e.target.value }))} placeholder="e.g. thanuja" /></label>
          <label className="field">Block ID<input value={draft.block_key} onChange={e => setDraft(old => ({ ...old, block_key: e.target.value }))} placeholder="e.g. chapter-01" /></label>
        </div>
        <label className="field">Small heading / eyebrow<input value={draft.eyebrow} onChange={e => setDraft(old => ({ ...old, eyebrow: e.target.value }))} /></label>
        <label className="field">Main heading<input value={draft.title} onChange={e => setDraft(old => ({ ...old, title: e.target.value }))} /></label>
        <label className="field">Description / text<textarea rows={6} value={draft.body} onChange={e => setDraft(old => ({ ...old, body: e.target.value }))} /></label>
        <label className="field">Image URL<input value={draft.image_url || ""} onChange={e => setDraft(old => ({ ...old, image_url: e.target.value }))} placeholder="Paste an image URL or upload below" /></label>
        <label className="field">Upload image<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={e => upload(e.target.files?.[0])} /></label>
        {draft.image_url ? <div className="admin-image-preview"><img src={draft.image_url} alt="Selected content preview" /><button className="btn ghost" type="button" onClick={() => setDraft(old => ({ ...old, image_url: "" }))}>Remove image</button></div> : null}
        <div className="grid2">
          <label className="field">Display order<input type="number" value={draft.sort_order} onChange={e => setDraft(old => ({ ...old, sort_order: Number(e.target.value) }))} /></label>
          <label className="field admin-check"><input type="checkbox" checked={draft.published} onChange={e => setDraft(old => ({ ...old, published: e.target.checked }))} /> Publish this block</label>
        </div>
        <div className="admin-actions"><button className="btn" type="button" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save content"}</button><button className="btn ghost" type="button" onClick={fresh}>Clear form</button></div>
      </section>
      <section className="section">
        <div className="eyebrow">CONTENT LIBRARY / {page.toUpperCase()}</div>
        <h2 className="serif">Existing content blocks</h2>
        {visibleItems.length ? visibleItems.map(item => <article className="admin-item" key={item.id}>
          <div>{item.image_url ? <img src={item.image_url} alt="" /> : <div className="admin-no-image">TEXT</div>}</div>
          <div className="admin-item-copy"><div className="eyebrow">{item.eyebrow || item.block_key} · {item.published ? "PUBLISHED" : "DRAFT"}</div><h3>{item.title || "Untitled block"}</h3><p className="muted">{item.body.slice(0, 180)}{item.body.length > 180 ? "…" : ""}</p></div>
          <div className="admin-item-actions"><button className="btn ghost" type="button" onClick={() => edit(item)}>Edit</button><button className="btn ghost" type="button" disabled={busy} onClick={() => remove(item)}>Delete</button></div>
        </article>) : <p className="muted">No content blocks saved for this page yet. Add one above.</p>}
      </section>
    </>}
  </main>;
}
