"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function UsernameSettings() {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function save() {
    if (!supabase) return;
    setBusy(true); setMessage("");
    try {
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      if (!token) throw new Error("Please sign in again.");
      const response = await fetch("/api/account/username", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ username })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not update username.");
      setMessage(`Username updated to @${result.username}. Use this username next time you sign in.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not update username.");
    } finally { setBusy(false); }
  }

  return <section className="card" style={{ marginTop: 16 }}>
    <h3>Change username</h3>
    <p className="muted">Your username is your sign-in ID. Your display name stays separate.</p>
    <div className="field"><label>New username</label><input value={username} onChange={e => setUsername(e.target.value)} minLength={3} maxLength={30} pattern="[A-Za-z0-9._]+" placeholder="new.username" /></div>
    <button className="btn" type="button" disabled={busy || username.trim().length < 3} onClick={save}>{busy ? "Saving…" : "Update username"}</button>
    {message && <p className="notice" style={{ marginTop: 12 }}>{message}</p>}
  </section>;
}
