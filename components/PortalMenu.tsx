"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { dicts, type Lang } from "@/lib/dict";
import { waLink } from "@/lib/site";
import { servicesIn, serviceHref } from "@/lib/services";
import { projectsHref } from "@/lib/projectsHref";
import { SocialLinks } from "./Social";

const P: Record<Lang, {
  menu: string; name: string; role: string; tags: Record<string, string>;
  quick: { href: string; t: string; s: string; icon: "check" | "calc" | "gift" }[];
  peekTag: string; peekTitle: string; peekText: string;
}> = {
  ar: {
    menu: "MENU", name: "معاذ", role: "مبرمج ومسوّق رقمي",
    tags: { megaphone: "إعلانات", code: "مواقع", check: "10 أسئلة", layers: "أسعار", grid: "6", book: "مقالات" },
    quick: [
      { href: "/checkup", t: "اطلب فحص مجاني", s: "دقيقتين", icon: "check" },
      { href: "/cost", t: "احسب التكلفة", s: "تقدير فوري", icon: "calc" },
      { href: "/guide", t: "هدية 20 نقطة", s: "PDF", icon: "gift" },
    ],
    peekTag: "آخر مشروع", peekTitle: "عَبَق · متجر عطور", peekText: "متجر مع «اكتشف عطرك» ولوحة تحكم بـ Google Sheets",
  },
  en: {
    menu: "MENU", name: "Muaz", role: "Developer & digital marketer",
    tags: { megaphone: "Ads", code: "Sites", check: "10 Qs", layers: "Prices", grid: "6", book: "Articles" },
    quick: [
      { href: "/checkup", t: "Free audit", s: "2 minutes", icon: "check" },
      { href: "/cost", t: "Cost calculator", s: "Instant estimate", icon: "calc" },
      { href: "/guide", t: "Free 20-point list", s: "PDF", icon: "gift" },
    ],
    peekTag: "Latest project", peekTitle: "Abaq · Perfume store", peekText: "A store with a scent finder and a Google Sheets admin",
  },
};

const Q: Record<string, React.ReactNode> = {
  check: <><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 12l3 3 5-6" /></>,
  calc: <path d="M12 3v18M16 7h-6a2.5 2.5 0 0 0 0 5h4a2.5 2.5 0 0 1 0 5H7" />,
  gift: <><rect x="4" y="9" width="16" height="11" rx="1" /><path d="M3 9h18v-3H3zM12 6v14M12 6c-2-4-6-3-5 0M12 6c2-4 6-3 5 0" /></>,
};
const Svg = ({ children, s = 20 }: { children: React.ReactNode; s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

/** Mobile "golden portal" menu: opens as a circle of light from the toggle button. */
export function PortalMenu({ lang, open, active, h, go, close }: {
  lang: Lang; open: boolean; active: string;
  h: (href: string) => string;
  go: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  close: () => void;
}) {
  const t = dicts[lang];
  const n = t.nav;
  const p = P[lang];
  const [sub, setSub] = useState<string | null>(null);
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null);
  const [o, setO] = useState("50% 0");
  useEffect(() => {
    const b = document.querySelector(".nav__toggle")?.getBoundingClientRect();
    if (b) setO(`${b.left + b.width / 2}px ${b.top + b.height / 2}px`);
    if (!open) setSub(null);
  }, [open]);
  let i = 0;
  const d = () => ({ "--i": i++ } as React.CSSProperties);

  return (
    <div className={`pm${open ? " pm--open" : ""}`} aria-hidden={!open} inert={!open}
      style={{ "--o": o } as React.CSSProperties}
      onPointerMove={(e) => setSpot({ x: e.clientX, y: e.clientY })}>
      <div className="pm__grid" aria-hidden="true" />
      <div className="pm__spot" aria-hidden="true" style={spot ? { left: spot.x, top: spot.y } : undefined} />
      <div className="pm__wm" aria-hidden="true">MUAZ</div>
      <div className="pm__in">
        <div className="pm__me pm-rv" style={d()}>
          <span className="pm__av"><Image src="/images/muaz-avatar.png" alt="" width={54} height={54} /></span>
          <span className="pm__who">
            <b>{p.name}</b>
            <small>{p.role}</small>
            <span className="pm__logo" dir="ltr"><i>M</i>UAZ <i>T</i>ECH <i>&lt;/&gt;</i></span>
          </span>
        </div>

        <p className="pm__k" dir="ltr">{p.menu}</p>
        {n.links.map((l, k) => {
          const group = "menu" in l ? (l.menu as "marketing" | "dev") : null;
          const num = String(k + 1).padStart(2, "0");
          const on = active === l.href.replace(/^.*#/, "");
          if (group) {
            const ex = sub === group;
            return (
              <div key={l.href}>
                <button type="button" className={`pm__it pm-rv${ex ? " is-ex" : ""}${on ? " is-on" : ""}`} style={d()}
                  aria-expanded={ex} onClick={() => setSub(ex ? null : group)}>
                  <span className="pm__n">{num}</span><b>{l.label}</b>
                  <span className="pm__cv"><Svg s={18}><path d="M6 9l6 6 6-6" /></Svg></span>
                </button>
                <div className={`pm__sub${ex ? " is-ex" : ""}`}>
                  <div>
                    <ul>
                      {servicesIn(group).map((s, j) => (
                        <li key={s.slug} style={{ "--j": j } as React.CSSProperties}>
                          <a href={serviceHref(lang, s.slug)} onClick={close}>{s.copy[lang].nav}</a>
                        </li>
                      ))}
                      <li style={{ "--j": servicesIn(group).length } as React.CSSProperties}>
                        <a href={h(l.href)} onClick={go} className="pm__all">{lang === "ar" ? "شوف القسم كامل ←" : "See the whole section →"}</a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            );
          }
          const tag = p.tags[l.icon];
          return (
            <a key={l.href} href={h(l.href)} onClick={go} className={`pm__it pm-rv${on ? " is-on" : ""}`} style={d()}>
              <span className="pm__n">{num}</span><b>{l.label}</b>{tag && <em>{tag}</em>}
            </a>
          );
        })}

        <div className="pm__qa">
          {p.quick.map((q, k) => (
            <a key={q.href} href={q.href} className={`pm-rv${k === 0 ? " is-hot" : ""}`} style={d()}>
              <Svg>{Q[q.icon]}</Svg>{q.t}<small>{q.s}</small>
            </a>
          ))}
        </div>
        <a href="/tools" className="pm__tools pm-rv" style={d()}>{lang === "ar" ? "كل الأدوات والهدايا المجانية ←" : "All free tools & gifts →"}</a>

        <a className="pm__peek pm-rv" style={d()} href={projectsHref(lang)}>
          <Image src="/projects/abaq-1.webp" alt="" width={86} height={110} />
          <span><small>{p.peekTag}</small><b>{p.peekTitle}</b><span>{p.peekText}</span></span>
        </a>

        <div className="pm__ft">
          <a href={waLink(n.waMsg)} target="_blank" rel="noopener noreferrer" className="btn btn--gold pm__wa">{n.waCta}</a>
          <SocialLinks t={t} />
        </div>
      </div>
    </div>
  );
}
