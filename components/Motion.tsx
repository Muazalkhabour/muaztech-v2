"use client";

import { useEffect } from "react";

/**
 * Site-wide motion that matches the golden-portal menu: blocks rise out of a
 * soft blur as they scroll into view, siblings one after another.
 */
const SEL = [
  ".section-head", ".card", ".leak-card", ".lib-card", ".mk-card", ".post-card",
  ".svc-hero__inner > *", ".hero__inner > *", ".proj-filter", ".sec-more",
].join(",");

export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("mt-js");
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    const mark = (scope: ParentNode) => {
      scope.querySelectorAll<HTMLElement>(SEL).forEach((el) => {
        if (el.dataset.rv || el.closest(".pm, header, [data-rv]:not(.is-in) [data-rv]")) return;
        if (el.parentElement?.closest("[data-rv]")) return; // only the outer block moves
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) return; // already on screen: leave it as is, no flash
        const sibs = el.parentElement ? [...el.parentElement.children].filter((c) => c.matches(SEL)) : [];
        el.dataset.rv = "1";
        el.style.setProperty("--i", String(Math.min(Math.max(sibs.indexOf(el), 0), 6)));
        io.observe(el);
      });
    };
    mark(document);
    const mo = new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => {
      if (!(n instanceof HTMLElement)) return;
      n.querySelectorAll<HTMLElement>("[data-rv]:not(.is-in)").forEach((el) => el.classList.add("is-in"));
      if (n.matches("[data-rv]")) n.classList.add("is-in");
    })));
    mo.observe(document.querySelector("main") ?? document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
  return null;
}
