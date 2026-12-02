import { Layout } from "@/components/Site";
import EditableContentSections from "@/components/EditableContentSections";
import { getPublishedContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function Updates() {
  const blocks = await getPublishedContent("updates");
  const intro = blocks.find(item => item.block_key === "intro");
  const extra = blocks.filter(item => item.block_key !== "intro");
  return <Layout><main className="pagehead">
    <div className="eyebrow">{intro?.eyebrow || "What's happening"}</div>
    <h1>{intro?.title || "Latest updates"}</h1>
    <p className="muted">{intro?.body || "Announcements, milestones, project news and community events."}</p>
    {intro?.image_url ? <img className="profile-editor-image" src={intro.image_url} alt={intro.title || "KTVerse updates"} /> : null}
    <EditableContentSections items={extra} heading="Announcements & highlights" />
    {!extra.length ? <div className="card"><span className="pill">WELCOME</span><h3>KTVerse is taking shape</h3><p className="muted">The community hub is being prepared. Follow official channels for verified announcements and use this space for sourced updates.</p></div> : null}
  </main></Layout>;
}
