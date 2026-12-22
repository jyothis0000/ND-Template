import type { Post } from "@/lib/blog";
import { Ph, ph } from "./icons";

// Reference guide card.
export function PostCard({ p }: { p: Omit<Post, "html"> }) {
  return (
    <article className="hgc">
      <a href={`/blog/${p.slug}`} className="hgc__link" aria-label={p.title}>
        {p.title}
      </a>
      <div className="hgc__media">
        {p.image && <img src={p.image} width={400} height={250} alt={p.title} loading="lazy" className="hgc__img" />}
        <span className="hgc__edge" aria-hidden="true" />
      </div>
      <div className="hgc__body">
        <div className="hgc__meta">
          <span className="hgc__date">{p.date}</span>
          <span className="hgc__rule" aria-hidden="true" />
          <span>{p.minutes} min</span>
        </div>
        {p.category && <span className="hgc__category">{p.category}</span>}
        <h3 className="hgc__title">{p.title}</h3>
        <p className="hgc__excerpt">{p.excerpt}</p>
        <div className="hgc__foot">
          <span className="hgc__author">
            <img src="/icon.png" alt="" aria-hidden="true" className="h-6 w-6 shrink-0 rounded-full border border-seam bg-white" />
            <span>National Dispatching</span>
          </span>
          <span className="hgc__cta" aria-hidden="true">
            <span className="hgc__cta-text">Read</span>
            <Ph d={ph.caret} size={12} />
          </span>
        </div>
      </div>
    </article>
  );
}

export const searchInput =
  "w-full rounded-lg border border-seam bg-white py-3 pl-10 pr-4 text-bedrock placeholder:text-clay focus:border-brand-ink focus:outline-none focus:ring-2 focus:ring-brand/30";

export function SearchBox({ placeholder, defaultValue }: { placeholder: string; defaultValue?: string }) {
  return (
    <form action="/search" method="get" role="search" className="relative mt-6 max-w-xl">
      <Ph d={ph.search} className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-clay" />
      <input type="search" name="q" defaultValue={defaultValue} placeholder={placeholder} aria-label={placeholder} className={searchInput} />
    </form>
  );
}
