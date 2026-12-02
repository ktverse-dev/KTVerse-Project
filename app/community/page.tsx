import Link from "next/link";
import { Layout } from "@/components/Site";
import EditableContentSections from "@/components/EditableContentSections";
import { getPublishedContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function Community() {
  const blocks = await getPublishedContent("community");
  const intro = blocks.find(item => item.block_key === "intro");
  const extra = blocks.filter(item => item.block_key !== "intro");
  return <Layout><main className="pagehead">
    <div className="eyebrow">{intro?.eyebrow || "The people behind the passion"}</div>
    <h1>{intro?.title || "KTVerse Community"}</h1>
    <p className="muted">{intro?.body || "A welcoming space for fan creativity, appreciation and shared celebrations."}</p>
    {intro?.image_url ? <img className="profile-editor-image" src={intro.image_url} alt={intro.title || "KTVerse community"} /> : null}
    <div className="cards section"><div className="card"><div className="iconbox">♙</div><h3>Member profiles</h3><p className="muted">Set a display name, profile bio and optional birthday preferences.</p></div><div className="card"><div className="iconbox">✧</div><h3>Fan wall</h3><p className="muted">Share respectful messages, artwork and celebrations.</p></div><div className="card"><div className="iconbox">★</div><h3>Leaderboard</h3><p className="muted">Recognize positive community contributions.</p></div></div>
    <div className="notice">Community functions become persistent after you connect Supabase and apply the included database schema. Member-submitted content should be moderated before public display.</div>
    <p style={{marginTop:24}}><Link className="btn" href="/signup">Create your fan account</Link>　<Link className="btn ghost" href="/login">Sign in</Link></p>
    <EditableContentSections items={extra} heading="Community highlights" />
  </main></Layout>;
}
