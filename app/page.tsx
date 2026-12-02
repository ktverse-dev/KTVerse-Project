import Link from "next/link";
import { Layout } from "@/components/Site";
import EditableContentSections from "@/components/EditableContentSections";
import { getPublishedContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function Home() {
  const blocks = await getPublishedContent("home");
  const get = (key: string) => blocks.find(item => item.block_key === key);
  const hero = get("hero"), thanuja = get("thanuja-card"), kalyan = get("kalyan-card");
  const extra = blocks.filter(item => !["hero", "thanuja-card", "kalyan-card"].includes(item.block_key));
  return <Layout><main>
    <section className="hero">
      <div className="eyebrow">{hero?.eyebrow || "A shared celebration · Est. 2026"}</div>
      <h1 className="serif">{hero?.title ? hero.title.split("|").map((part, i) => <span key={i} className={i === 1 ? "gold" : ""}>{part}{i === 0 ? <br/> : null}</span>) : <>TWO JOURNEYS.<br/><span className="gold">ONE UNIVERSE.</span></>}</h1>
      <p>{hero?.body || "A fan-created space celebrating the journeys, achievements and moments of Thanuja Puttaswamy and Kalyan Padala — and the community that brings their stories together."}</p>
      <div className="hero-actions"><Link className="btn" href="/community">Join the community</Link><Link className="btn ghost" href="#stories">Explore KTVerse</Link></div>
    </section>
    <section className="duo" id="stories">
      <article className="person">{thanuja?.image_url ? <img className="person-bg-image" src={thanuja.image_url} alt="Thanuja Puttaswamy"/> : null}<span className="placeholder">{thanuja?.eyebrow || "THE STORY · 01"}</span><div className="content"><div className="eyebrow">Artist · Performer</div><h2>{thanuja?.title || <>Thanuja<br/>Puttaswamy</>}</h2><p>{thanuja?.body || "Explore her career, projects, milestones and memorable moments."}</p><Link className="btn small ghost" href="/thanuja">Explore her story ↗</Link></div></article>
      <article className="person">{kalyan?.image_url ? <img className="person-bg-image" src={kalyan.image_url} alt="Kalyan Padala"/> : null}<span className="placeholder">{kalyan?.eyebrow || "THE STORY · 02"}</span><div className="content"><div className="eyebrow">The journey · The champion</div><h2>{kalyan?.title || <>Kalyan<br/>Padala</>}</h2><p>{kalyan?.body || "Discover his journey, achievements and the moments that inspired fans."}</p><Link className="btn small ghost" href="/kalyan">Explore his story ↗</Link></div></article>
    </section>
    <section className="section"><div className="section-head"><div className="eyebrow">Beyond the individual stories</div><h2>One community. Countless memories.</h2><p>A place for fans to connect, celebrate and contribute positively.</p></div><div className="cards"><div className="card"><div className="iconbox">✦</div><h3>Fan community</h3><p className="muted">Create your member profile and connect with fellow fans.</p></div><div className="card"><div className="iconbox">◷</div><h3>Moments & updates</h3><p className="muted">Follow announcements, milestones and fan celebrations.</p></div><div className="card"><div className="iconbox">♡</div><h3>Birthday wishes</h3><p className="muted">Opt in to birthday greetings and celebrate together.</p></div></div></section>
    <section className="section" style={{textAlign:"center"}}><div className="eyebrow">Your place in the story</div><h2 className="serif" style={{fontSize:34}}>Become part of KTVerse</h2><p className="muted">Join respectfully. Celebrate creatively. Keep the community welcoming.</p><Link className="btn" href="/signup">Become a member ↗</Link></section>
    <EditableContentSections items={extra} />
  </main></Layout>;
}
