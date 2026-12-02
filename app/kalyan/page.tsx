import { Layout } from "@/components/Site";
import EditableContentSections from "@/components/EditableContentSections";
import { getPublishedContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function Kalyan() {
  const blocks = await getPublishedContent("kalyan");
  const intro = blocks.find(item => item.block_key === "intro");
  const extra = blocks.filter(item => item.block_key !== "intro");
  return <Layout><main className="pagehead">
    <div className="eyebrow">{intro?.eyebrow || "The story · 02"}</div>
    <h1>{intro?.title || "Kalyan Padala"}</h1>
    <p className="muted">{intro?.body || "A fan-curated profile celebrating his public journey and achievements."}</p>
    {intro?.image_url ? <img className="profile-editor-image" src={intro.image_url} alt={intro.title || "Kalyan Padala"} /> : null}
    <div className="notice">This page is an unofficial fan tribute. Verify facts and dates against reliable public sources, and use only content you have permission to publish.</div>
    <EditableContentSections items={extra} heading="Journey & achievements" />
    {!extra.length ? <section className="section"><h2 className="serif">Journey & achievements</h2><p className="muted">Add verified career details, public milestones, show appearances and achievements through the admin dashboard. Create content blocks with IDs such as early-journey, milestones or gallery.</p></section> : null}
  </main></Layout>;
}
