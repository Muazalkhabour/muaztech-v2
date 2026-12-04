"use client";

import { useState } from "react";
import Image from "next/image";
import { dicts, type Dict, type Lang } from "@/lib/dict";
import { waLink } from "@/lib/site";
import { projectsHref } from "@/lib/projectsHref";

type ProjectId = keyof Dict["projects"]["items"];

type ProjectMeta = {
  id: ProjectId;
  kind: "systems" | "sites";
  tags: string[];
  shots?: [string, string];
  bg?: string;
  live?: string;
  code?: string;
  plan?: string;
};

const PROJECTS: ProjectMeta[] = [
  {
    id: "rehlati",
    kind: "systems",
    tags: ["Next.js", "Prisma", "PostgreSQL", "React-PDF"],
    shots: ["/projects/rehlati-1.webp", "/projects/rehlati-2.webp"],
    bg: "radial-gradient(80% 70% at 50% 30%, rgba(212,175,55,0.22), #0e0e10 75%)",
    live: "https://rehlati-sys.vercel.app",
  },
  {
    id: "aqari",
    kind: "systems",
    tags: ["Next.js", "Supabase", "Prisma", "Leaflet"],
    shots: ["/projects/aqari-1.webp", "/projects/aqari-2.webp"],
    bg: "radial-gradient(80% 70% at 50% 30%, rgba(80,190,140,0.22), #0e0e10 75%)",
    live: "https://aqari-saas.vercel.app",
    code: "https://github.com/Muazalkhabour/aqari-saas",
  },
  {
    id: "hms",
    kind: "systems",
    tags: ["Next.js", "Supabase Auth", "Realtime", "React Query"],
  },
  {
    id: "chicken",
    kind: "sites",
    tags: ["Next.js", "GA4", "Google Ads", "i18n"],
    shots: ["/projects/chicken-1.webp", "/projects/chicken-2.webp"],
    bg: "radial-gradient(80% 70% at 50% 30%, rgba(230,110,40,0.28), #0e0e10 75%)",
    live: "https://chicken-plus-site.vercel.app",
  },
  {
    id: "hayat",
    kind: "sites",
    tags: ["HTML", "CSS", "JavaScript", "i18n"],
    shots: ["/projects/hayat-1.webp", "/projects/hayat-2.webp"],
    bg: "radial-gradient(80% 70% at 50% 30%, rgba(40,170,200,0.26), #0e0e10 75%)",
    live: "https://hayaturkey-travel.vercel.app",
  },
  {
    id: "abaq",
    kind: "sites",
    tags: ["HTML", "JavaScript", "Google Sheets", "Apps Script"],
    shots: ["/projects/abaq-1.webp", "/projects/abaq-2.webp"],
    bg: "radial-gradient(80% 70% at 50% 30%, rgba(226,196,143,0.26), #0e0e10 75%)",
    live: "https://abaq-store-bay.vercel.app",
    code: "https://github.com/Muazalkhabour/abaq-store",
    plan: "https://abaq-store-bay.vercel.app/campaign.html",
  },
];

/** Drawn calendar screen for projects without public screenshots. */
function CalendarMock({ label }: { label: string }) {
  return (
    <div className="mock" role="img" aria-label={label}>
      <div className="mock__bar"><i /><i /><i /></div>
      <div className="mock__body">
        <div className="mock__cal">
          {Array.from({ length: 21 }, (_, i) => (
            <span key={i} className={[3, 8, 9, 15].includes(i) ? "on" : i === 11 ? "now" : ""} />
          ))}
        </div>
        <div className="mock__rows">
          {[0, 1].map((i) => <span key={i}><i /><em /></span>)}
        </div>
      </div>
    </div>
  );
}

const FEATURED: ProjectId[] = ["abaq"];


/** featured: home page shows 3 projects + a link to the full /projects page */
export function Projects({ lang, featured = false }: { lang: Lang; featured?: boolean }) {
  const P = dicts[lang].projects;
  const [kind, setKind] = useState<"all" | "systems" | "sites">("all");
  const shown = featured
    ? FEATURED.map((id) => PROJECTS.find((m) => m.id === id)!).filter(Boolean)
    : PROJECTS.filter((m) => kind === "all" || m.kind === kind);
  return (
    <section id="projects" className="section">
      <div className="section__inner">
        <div className="section-head">
          <span className="eyebrow">{P.eyebrow}</span>
          <h2 className="h2">{P.title[0]}<span className="gold">{P.title[1]}</span></h2>
          <p className="lead">{P.lead}</p>
        </div>

        {!featured && <div className="proj-filter" role="group" aria-label={P.eyebrow}>
          {(["all", "systems", "sites"] as const).map((k) => (
            <button key={k} type="button" aria-pressed={kind === k} className={`mk-goal${kind === k ? " is-on" : ""}`}
              onClick={() => setKind(k)}>
              {k === "all" ? P.filterAll : P.filters[k]}
            </button>
          ))}
        </div>}

        <div className="grid projects-grid" style={featured ? { gridTemplateColumns: "minmax(0, 1fr)", maxWidth: 560, marginInline: "auto" } : undefined}>
          {shown.map((m) => {
            const p = P.items[m.id];
            return (
              <article key={m.id} className="project card">
                <div className={`project__visual${m.shots ? " project__visual--shots" : ""}`}
                  style={m.bg ? { background: m.bg } : undefined}>
                  {m.shots ? (
                    m.shots.map((src, k) => (
                      <div key={src} className={`phone-shot phone-shot--${k}`}>
                        <Image src={src} alt={P.alts[m.id][k]} width={560} height={721}
                          sizes="(max-width: 700px) 45vw, 200px" />
                      </div>
                    ))
                  ) : (
                    <CalendarMock label={P.alts[m.id][0]} />
                  )}
                </div>
                <div className="project__body">
                  <div className="project__head">
                    <span className="project__type">{p.type}</span>
                    <h3>{p.name}</h3>
                    <span className="project__latin" dir="auto">{p.sub}</span>
                  </div>
                  <p>{p.summary}</p>
                  <ul className="project__did">
                    {p.did.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                  <div className="chips" dir="ltr">
                    {m.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}
                  </div>
                  {(m.live || m.plan || m.code) && (
                    <div className="project__links">
                      {m.live && <a href={m.live} target="_blank" rel="noopener noreferrer">{P.visit}</a>}
                      {m.plan && <a href={m.plan} target="_blank" rel="noopener noreferrer">{P.plan}</a>}
                      {m.code && <a href={m.code} target="_blank" rel="noopener noreferrer" className="muted-link">{P.code}</a>}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
          {featured ? null : (
          <a className="project project--cta" href={waLink(P.cta.msg)} target="_blank" rel="noopener noreferrer">
            <span className="project--cta__code" aria-hidden="true" dir="ltr">&lt;/&gt;</span>
            <h3>{P.cta.title}</h3>
            <p>{P.cta.text}</p>
            <span className="btn btn--gold" style={{ minHeight: 52, fontSize: 16 }}>{P.cta.button}</span>
          </a>
          )}
        </div>

        {featured && (
          <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
            <a className="btn btn--gold" href={projectsHref(lang)} style={{ minHeight: 52, fontSize: 16, paddingInline: 28 }}>
              {P.all.button.replace("{n}", String(PROJECTS.length))}
            </a>
          </div>
        )}

      </div>
    </section>
  );
}

/** Client testimonials: its own section, placed right before the packages */
export function Reviews({ lang }: { lang: Lang }) {
  const P = dicts[lang].projects;
  return (
    <section id="reviews" className="section">
      <div className="section__inner">
        <div className="reviews">
          <div className="section-head">
            <span className="eyebrow">{P.reviews.eyebrow}</span>
            <h2 className="h2">{P.reviews.title[0]}<span className="gold">{P.reviews.title[1]}</span></h2>
          </div>
          <div className="reviews__grid">
          {P.reviews.items.map((r) => (
            <figure key={r.id} className="review card">
              <span className="review__mark" aria-hidden="true">&rdquo;</span>
              <blockquote>
                <p className="review__highlight">«{r.highlight}»</p>
                <p className="review__text">{r.text}</p>
              </blockquote>
              <figcaption className="review__who">
                <span className="review__avatar" aria-hidden="true">{r.avatar}</span>
                <span className="review__meta">
                  <strong>{r.who}</strong>
                  <span>{r.what}</span>
                </span>
                <span className="chips review__chips">
                  {r.services.map((s) => <span key={s} className="chip">{s}</span>)}
                </span>
              </figcaption>
            </figure>
          ))}
          </div>
          <p className="review__source">{P.reviews.source}</p>
        </div>
      </div>
    </section>
  );
}
