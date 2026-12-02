import type { SiteContentBlock } from "@/lib/site-content";

export default function EditableContentSections({ items, heading = "More from KTVerse" }: { items: SiteContentBlock[]; heading?: string }) {
  if (!items.length) return null;
  return <section className="section editable-content">
    <div className="eyebrow">KTVERSE / EDITORIAL</div><h2 className="serif">{heading}</h2>
    <div className="cards">
      {items.map(item => <article className="card" key={item.id}>
        {item.image_url ? <img className="editable-content-image" src={item.image_url} alt={item.title || item.eyebrow || "KTVerse image"} loading="lazy" /> : null}
        {item.eyebrow ? <div className="eyebrow">{item.eyebrow}</div> : null}
        {item.title ? <h3>{item.title}</h3> : null}
        {item.body ? <p className="muted">{item.body}</p> : null}
      </article>)}
    </div>
  </section>;
}
