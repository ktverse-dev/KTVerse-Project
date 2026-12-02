import { Layout } from "@/components/Site";

const milestones = [
  { year: "2013", title: "A first step on screen", detail: "Made her film debut with the Kannada horror film 6-5=2, playing Deepa." },
  { year: "2014", title: "Television takes centre stage", detail: "Entered Telugu television with Andala Rakshasi and went on to play Parvathi in Muddha Mandaram." },
  { year: "2014–2019", title: "The Parvathi years", detail: "Muddha Mandaram became a defining chapter, running for more than five years and over 1,500 episodes." },
  { year: "2019–2020", title: "A new language, a new role", detail: "Played the title character Shakthi in the Tamil serial Siva Manasula Sakthi." },
  { year: "2021", title: "Agnipariksha", detail: "Returned to Telugu television with the serial Agnipariksha." },
  { year: "2025", title: "A different kind of spotlight", detail: "Entered Bigg Boss Telugu 9 and finished as the season’s first runner-up." },
  { year: "2026", title: "Hatah", detail: "Listed among her screen credits in 2026. Project details should be expanded only when confirmed by official production sources." },
];

const projects = [
  { type: "Kannada film", name: "6-5=2", year: "2013", note: "Film debut · Deepa" },
  { type: "Kannada film", name: "Dhande Boys", year: "2014", note: "Early film credit" },
  { type: "Telugu television", name: "Andala Rakshasi", year: "2014", note: "Telugu television debut" },
  { type: "Telugu television", name: "Muddha Mandaram", year: "2014–2019", note: "Parvathi · breakthrough role" },
  { type: "Tamil television", name: "Siva Manasula Sakthi", year: "2019–2020", note: "Title role · Shakthi" },
  { type: "Telugu television", name: "Agnipariksha", year: "2021", note: "Television drama" },
  { type: "Film", name: "Legally Veer", year: "2024", note: "Screen credit" },
  { type: "Reality television", name: "Bigg Boss Telugu 9", year: "2025", note: "First runner-up" },
  { type: "Film", name: "Hatah", year: "2026", note: "Listed screen credit" },
];

export default function Thanuja() {
  return (
    <Layout>
      <main className="thanuja-profile">
        <section className="tp-hero">
          <div className="tp-hero-copy">
            <div className="eyebrow">KTVerse spotlight · The artist series</div>
            <p className="tp-index">01 <span>/</span> THE JOURNEY</p>
            <h1>Thanuja<br /><em>Puttaswamy</em></h1>
            <p className="tp-deck">An evolving story told through characters, languages and the connection built with audiences.</p>
            <div className="tp-tags"><span>ACTOR</span><span>TELUGU</span><span>KANNADA</span><span>TAMIL</span></div>
            <a className="tp-cta" href="#career">Explore the journey <span>↘</span></a>
          </div>
          <div className="tp-art" aria-label="Decorative editorial artwork">
            <div className="tp-art-ring" />
            <div className="tp-art-glow" />
            <div className="tp-art-letter">T</div>
            <div className="tp-art-caption"><span>THE STORY CONTINUES</span><b>THANUJA / 01</b></div>
            <div className="tp-art-side">KTV · ORIGINAL FAN FEATURE</div>
          </div>
          <div className="tp-hero-foot"><span>AN UNOFFICIAL FAN TRIBUTE</span><span>SCROLL TO DISCOVER ↓</span></div>
        </section>

        <section className="tp-intro tp-section" id="about">
          <div className="tp-section-kicker">01 / A LITTLE ABOUT HER</div>
          <div>
            <h2>More than a role.<br /><em>A growing body of work.</em></h2>
            <p>Known to many viewers as Thanuja Gowda, Thanuja Puttaswamy is an Indian actor whose work spans Kannada, Telugu and Tamil entertainment. From an early film appearance to the much-loved Parvathi in Muddha Mandaram, her career has moved across formats, languages and very different kinds of audiences.</p>
            <p>This profile focuses on publicly documented professional milestones. Personal details that are inconsistently reported have intentionally been left out.</p>
          </div>
        </section>

        <section className="tp-feature" aria-label="Career highlight">
          <div className="tp-feature-number">1500<span>+</span></div>
          <div className="tp-feature-copy"><span className="eyebrow">A defining chapter</span><h2>Muddha<br />Mandaram</h2><p>As Parvathi, Thanuja became part of a long-running Telugu television story that connected with viewers over more than five years.</p><a href="#projects">See selected credits ↗</a></div>
          <div className="tp-feature-stamp">PARVATHI<br /><small>2014 — 2019</small></div>
        </section>

        <section className="tp-section" id="career">
          <div className="tp-heading-row"><div><div className="tp-section-kicker">02 / THE TIMELINE</div><h2>Chapters of a <em>career.</em></h2></div><p>A selection of publicly reported milestones, arranged by year.</p></div>
          <div className="tp-timeline">
            {milestones.map((item) => (
              <article className="tp-milestone" key={item.year + item.title}>
                <div className="tp-year">{item.year}</div>
                <div className="tp-milestone-mark" />
                <div className="tp-milestone-copy"><h3>{item.title}</h3><p>{item.detail}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="tp-projects tp-section" id="projects">
          <div className="tp-heading-row"><div><div className="tp-section-kicker">03 / SELECTED SCREEN CREDITS</div><h2>Roles, stories <em>& screens.</em></h2></div><p>A curated starting filmography. Credit details can be expanded as primary sources become available.</p></div>
          <div className="tp-project-grid">
            {projects.map((project, index) => (
              <article className="tp-project" key={project.name}>
                <div className="tp-project-top"><span>0{index + 1}</span><span>{project.year}</span></div>
                <div className="tp-project-line" />
                <p>{project.type}</p><h3>{project.name}</h3><span className="tp-project-note">{project.note}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="tp-bb">
          <div className="tp-bb-label">THE REALITY SHOW CHAPTER · 2025</div>
          <div className="tp-bb-main"><div className="tp-bb-rank">#02</div><div><h2>Bigg Boss<br /><em>Telugu 9</em></h2><p>Stepping into a reality-show environment brought her to a wider audience. Thanuja finished the season as the first runner-up.</p></div></div>
          <div className="tp-bb-bottom"><span>FIRST RUNNER-UP</span><span>SEASON 9</span><span>2025</span></div>
        </section>

        <section className="tp-connect tp-section" id="connect">
          <div className="tp-section-kicker">04 / FOLLOW THE JOURNEY</div>
          <h2>The next chapter<br /><em>is still being written.</em></h2>
          <p>Follow Thanuja through her verified public channels for updates, appearances and new work.</p>
          <a className="tp-social-link" href="https://www.instagram.com/thanuja_puttaswamy_/" target="_blank" rel="noreferrer"><span>INSTAGRAM</span><b>@thanuja_puttaswamy_ ↗</b></a>
        </section>

        <section className="tp-sources">
          <div className="tp-section-kicker">EDITORIAL NOTE / SOURCES</div>
          <p>This is an independently written, unofficial fan profile. It is not affiliated with or endorsed by Thanuja Puttaswamy or her representatives. Details are summarized in original wording and cross-checked against published entertainment profiles. Dates and credits may be updated when stronger primary sources become available.</p>
          <div className="tp-source-links">
            <a href="https://nettv4u.com/celebrity/kannada/actress/thanuja-puttaswamy" target="_blank" rel="noreferrer">NETTV4U · Career profile ↗</a>
            <a href="https://timesofindia.indiatimes.com/tv/news/telugu/bigg-boss-telugu-9-contestant-thanuja-gowda-heres-everything-about-the-mudda-mandaram-actress/amp_articleshow/123722371.cms" target="_blank" rel="noreferrer">Times of India · Background ↗</a>
            <a href="https://www.imdb.com/name/nm14362851/bio/" target="_blank" rel="noreferrer">IMDb · Screen credits ↗</a>
          </div>
        </section>
      </main>
    </Layout>
  );
}
