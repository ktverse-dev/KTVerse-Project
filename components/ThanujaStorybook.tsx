"use client";

import { useState } from "react";

const defaultChapters = [
  {
    no: "01", label: "THE BEGINNING", title: "A story takes shape",
    years: "BENGALURU · EARLY YEARS",
    body: "Thanuja Puttaswamy, also known professionally as Thanuja Gowda, grew up in Bengaluru. Published profiles report that she completed her education in the city and graduated from Bangalore University. She has generally kept her personal life private, so this story stays focused on her public work.",
    note: "A grounded beginning, before the cameras.",
    image: "https://content.tupaki.com/h-upload/2025/12/24/1054123-snapinsta-ai3711394347733919229.webp",
    credit: "Photo: Tupaki editorial gallery · contemporary portrait"
  },
  {
    no: "02", label: "FIRST SCREENS", title: "Finding her frame",
    years: "2013–2014 · KANNADA CINEMA",
    body: "Her early screen credits include the Kannada horror film 6-5=2, in which she played Deepa, followed by Dhande Boys. These first film appearances marked the start of a career that would soon move into television and across languages.",
    note: "From a film set to a much wider audience.",
    image: "https://images.moviebuff.com/1ec35084-b5f7-4878-990a-0b36164c553c?w=1000",
    credit: "Poster: Moviebuff · 6-5=2 (2013)"
  },
  {
    no: "03", label: "TELUGU DEBUT", title: "A new language, a new audience",
    years: "2014 · ANDALA RAKSHASI",
    body: "Thanuja entered Telugu television with Andala Rakshasi. The move introduced her to a new audience and led into the role that would become one of the most recognisable chapters of her career.",
    note: "The next role would change everything.",
    image: "https://content.tupaki.com/h-upload/2025/12/24/1054115-snapinsta-ai3490844142463378108.webp",
    credit: "Photo: Tupaki editorial gallery · portrait, not an Andala Rakshasi still"
  },
  {
    no: "04", label: "THE PARVATHI YEARS", title: "Muddha Mandaram",
    years: "2014–2019 · ZEE TELUGU",
    body: "As Parvathi, opposite Pavan Sai as Deva, Thanuja became a familiar face in Telugu homes. Muddha Mandaram ran for more than five years and crossed 1,500 episodes. Entertainment profiles report recognition at the Zee Kutumbam Awards, including Favourite Heroine, Evergreen Couple and Zee Telugu Tharachandrulu honours across 2018 and 2019.",
    note: "A defining role. A long-running connection with viewers.",
    image: "https://akamaividz2.zee5.com/image/upload/w_822,h_462,c_scale,f_webp,q_auto:eco/resources/0-1-manual-1mound76vf6g/list/01manual1mound72011120743.jpg",
    credit: "Photo: ZEE5 · Muddha Mandaram episode still"
  },
  {
    no: "05", label: "ACROSS LANGUAGES", title: "Shakthi, Agnipariksha & more",
    years: "2019–2022 · TAMIL & TELUGU",
    body: "In 2019, she took the title role of Shakthi in the Tamil serial Siva Manasula Sakthi, opposite Vikram Shri. After that chapter, she returned to Telugu television with Agnipariksha in 2021. The serial was later dubbed into Kannada as Agniparikshe, expanding its reach to another language audience.",
    note: "Different characters. Different languages. The same craft.",
    image: "https://akamaividz2.zee5.com/image/upload/w_1170,h_658,c_scale,f_webp,q_auto:eco/resources/0-1-6z5206754/list/00000075f443c22d07f24d088ed429a0e499f398.jpg",
    credit: "Photo: ZEE5 · Agnipariksha episode still"
  },
  {
    no: "06", label: "A DIFFERENT STAGE", title: "Cooku with Jathiratnalu",
    years: "ETV · COOKING-COMEDY REALITY SHOW",
    body: "Thanuja explored a different format through ETV's Cooku with Jathiratnalu. ABP Desam reported her as a runner-up in the first season. In August 2026, Samayam Telugu reported that she returned for Season 2 and won the title. It became a notable non-fiction milestone alongside her acting work.",
    note: "From the screen to the kitchen — and a Season 2 title.",
    image: "https://images.filmibeat.com/te/img/2026/05/thanuja-1778852636.jpg",
    credit: "Photo: Filmibeat · Cooku with Jathiratnalu Season 2 promo"
  },
  {
    no: "07", label: "THE BIG HOUSE", title: "Bigg Boss Telugu 9",
    years: "7 SEP – 21 DEC 2025 · 105 DAYS",
    body: "Thanuja entered Bigg Boss Telugu 9 on launch day and reached the finale after the full 105-day season. She finished as the first runner-up, with Kalyan Padala taking the title. The reality show introduced her to a broader cross-section of viewers and created a new chapter in her public journey.",
    note: "A long run, a finale finish, and a new wave of fans.",
    image: "https://pbs.twimg.com/media/G8roxc_XYAApYjc.jpg",
    credit: "Photo: Bigg Boss Telugu 9 promotional image · rights with broadcaster"
  },
  {
    no: "08", label: "AFTER THE FINALE", title: "The story keeps moving",
    years: "2026 · APPEARANCES & FILM PROJECTS",
    body: "After Bigg Boss, Thanuja and fellow contestant Kalyan Padala appeared in a Star Maa Sankranti special, reported in January 2026. Her screen credits include Legally Veer. She is also part of Hatah, a mystical suspense thriller directed by Anush Gorak and produced by Kiran Abbavaram and Shivashankar Naidu. Thanuja said she had been associated with the project for nearly three years.",
    note: "The next chapter is still being written.",
    image: "https://content.tupaki.com/h-upload/2025/12/24/1054123-snapinsta-ai3711394347733919229.webp",
    credit: "Photo: Tupaki editorial gallery · contemporary portrait"
  },
  {
    no: "09", label: "A NEW FILM CHAPTER", title: "Hatah — a date to come",
    years: "2026 · MYSTICAL THRILLER",
    body: "Hatah features Thanuja Puttaswamy alongside Kushlu Maddala, Rehman and Namritha MV. The teaser launched in September 2026 and the film was initially announced for 6 November. The makers postponed that release on 4 November, citing release-date clashes and the need to deliver the intended theatrical sound experience. As of the latest reports checked for this profile, a revised date had not been announced.",
    note: "A new date. A new chapter waiting to open.",
    image: "https://img.youtube.com/vi/3uhHj6HAuWk/hqdefault.jpg",
    credit: "Thumbnail: Pournami Entertainments · Hatah official teaser"
  },
];

type EditableChapter = { block_key: string; title: string; eyebrow: string; body: string; image_url: string | null; sort_order: number };

export default function ThanujaStorybook({ content = [] }: { content?: EditableChapter[] }) {
  const chapters = defaultChapters.map((chapter, index) => {
    const key = `chapter-${String(index + 1).padStart(2, "0")}`;
    const override = content.find((item) => item.block_key === key);
    if (!override) return chapter;
    return {
      ...chapter,
      title: override.title || chapter.title,
      label: override.eyebrow || chapter.label,
      body: override.body || chapter.body,
      image: override.image_url || chapter.image,
    };
  });
  const [page, setPage] = useState(0);
  const current = chapters[page];
  const previous = () => setPage((p) => Math.max(0, p - 1));
  const next = () => setPage((p) => Math.min(chapters.length - 1, p + 1));

  return (
    <main className="storybook-wrap">
      <header className="storybook-intro">
        <div className="eyebrow">KTVerse · An original fan archive</div>
        <h1>Her story,<br /><em>one chapter at a time.</em></h1>
        <p>A living storybook of Thanuja Puttaswamy's public career — from early screen appearances to the moments that brought her to a wider audience.</p>
        <div className="storybook-hint">TURN THE PAGES · EXPLORE THE JOURNEY</div>
      </header>

      <section className="storybook-stage" aria-label="Interactive career storybook">
        <div className="storybook-book">
          <aside className="storybook-spine"><span>KTV</span><b>THANUJA · THE JOURNEY</b></aside>
          <div className="storybook-left">
            <div className="book-small">CHAPTER {current.no} / 09</div>
            <div className="book-left-rule" />
            <div className="book-quote">“{current.note}”</div>
            <div className="book-left-bottom"><span>THANUJA PUTTASWAMY</span><span>{current.years}</span></div>
          </div>
          <article className="storybook-right" key={current.no}>
            <div className="book-photo-wrap">
              <img src={current.image} alt={`Thanuja Puttaswamy — ${current.label}`} loading="lazy" />
              <span className="book-photo-credit">{current.credit}</span>
            </div>
            <div className="book-page-copy">
              <div className="book-small">{current.label}</div>
              <h2>{current.title}</h2>
              <p>{current.body}</p>
              <div className="book-page-footer"><span>KTV / THE STORY ARCHIVE</span><span>{current.no}</span></div>
            </div>
          </article>
        </div>
        <div className="storybook-controls">
          <button type="button" className="book-control" onClick={previous} disabled={page === 0}>← Previous</button>
          <div className="book-progress"><span>{String(page + 1).padStart(2, "0")}</span><div><i style={{ width: `${((page + 1) / chapters.length) * 100}%` }} /></div><span>{String(chapters.length).padStart(2, "0")}</span></div>
          <button type="button" className="book-control book-control-next" onClick={next} disabled={page === chapters.length - 1}>Turn page →</button>
        </div>
        <nav className="book-chapter-nav" aria-label="Choose a story chapter">
          {chapters.map((chapter, index) => <button type="button" key={chapter.no} className={page === index ? "active" : ""} onClick={() => setPage(index)} aria-label={`Go to chapter ${index + 1}: ${chapter.title}`}><span>{chapter.no}</span><small>{chapter.label}</small></button>)}
        </nav>
      </section>

      <section className="storybook-facts">
        <div><span>01 / LANGUAGES</span><b>Kannada · Telugu · Tamil</b></div>
        <div><span>02 / DEFINING ROLE</span><b>Parvathi · Muddha Mandaram</b></div>
        <div><span>03 / REALITY TV</span><b>Bigg Boss Telugu 9 · Runner-up</b></div>
      </section>

      <section className="storybook-sources">
        <div className="eyebrow">RESEARCH DESK / SOURCES & IMAGE CREDITS</div>
        <p>Biographical and career details are paraphrased, not copied. The Canva reference site could not be read by the available page extractor, so this edition is based on independently accessible reporting and listings. Some image URLs are third-party editorial or programme stills; attribution is provided as a research aid, not a copyright licence. Replace with approved press/official images before broad public promotion.</p>
        <div className="storybook-source-links">
          <a href="https://telugu.abplive.com/entertainment/tv/thanuja-puttaswamy-biography-real-life-serials-bigg-boss-journey-unknown-facts-251277" target="_blank" rel="noreferrer">ABP Desam · Biography & Cooku with Jathiratnalu ↗</a>
          <a href="https://nettv4u.com/celebrity/kannada/actress/thanuja-puttaswamy" target="_blank" rel="noreferrer">NETTV4U · Career & awards ↗</a>
          <a href="https://telugu.samayam.com/tv/news/thanuja-puttaswamy-is-the-winner-of-cooku-with-jathiratnalu-season-2-grand-finale-episode-38/articleshow/133062120.cms" target="_blank" rel="noreferrer">Samayam Telugu · Cooku Season 2 winner ↗</a>
          <a href="https://timesofindia.indiatimes.com/topic/thanuja-puttaswamy/news" target="_blank" rel="noreferrer">Times of India · News archive ↗</a>
          <a href="https://www.cinemaexpress.com/telugu/news/2026/Sep/19/kiran-abbavarams-hatah-teaser-out-now-release-date-locked" target="_blank" rel="noreferrer">Cinema Express · Hatah cast & teaser ↗</a>
          <a href="https://teluguscope.com/hatah-postponed-kiran-abbavaram-thriller-6-november/" target="_blank" rel="noreferrer">Hatah postponement report ↗</a>
          <a href="https://www.youtube.com/@Thanuja_Puttaswamy5" target="_blank" rel="noreferrer">Thanuja Puttaswamy Official · YouTube ↗</a>
          <a href="https://www.instagram.com/thanuja_puttaswamy_/" target="_blank" rel="noreferrer">Instagram · @thanuja_puttaswamy_ ↗</a>
        </div>
      </section>
    </main>
  );
}
