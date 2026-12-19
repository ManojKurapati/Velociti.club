"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import type Lenis from "lenis";

// Blocks that fade and rise into view as the visitor scrolls.
const AUTO_REVEAL = [
  "main section .container-site > *",
  "main > .container-site > *",
  "main ul.grid > li",
  "main ol.grid > li",
  "main dl.grid > div",
  "main ul.divide-y > li",
  "main ol.divide-y > li",
].join(",");

/**
 * Site-wide motion controller:
 *  - scroll reveals (`.reveal`, plus auto-tagged blocks that start below the fold,
 *    staggered across each row of a grid),
 *  - line illustrations that draw themselves (`.art-draw`),
 *  - step sequences that play on first view (`.seq`) and a cursor glow on dark cards,
 *  - smooth scrolling on desktop pointers (Lenis, loaded after first paint).
 * Everything is skipped under prefers-reduced-motion.
 */
export function Motion() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth scrolling: mouse/trackpad devices only; touch keeps native momentum.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let cancelled = false;
    const start = () =>
      import("lenis").then(({ default: LenisCtor }) => {
        if (cancelled) return;
        lenisRef.current = new LenisCtor({ autoRaf: true, anchors: { offset: -88 }, lerp: 0.11 });
      });
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    if (ric) ric(start);
    else setTimeout(start, 800);
    return () => {
      cancelled = true;
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Dark cards: a soft glow follows the cursor (position handed to CSS as --mx / --my).
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>(".card-night");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Keep Lenis in step with the new page (Next has already moved the scroll position).
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.resize();
      if (!window.location.hash) lenis.scrollTo(0, { immediate: true, force: true });
    }

    if (reduce || !("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal, .art-draw, .seq").forEach((el) => el.classList.add("is-in"));
      root.setAttribute("data-reveal-ready", "");
      return;
    }

    // Auto-tag blocks that are still below the fold, so nothing visible ever blinks out.
    const fold = window.innerHeight * 0.92;
    const rows = new Map<string, number>();
    document.querySelectorAll<HTMLElement>(AUTO_REVEAL).forEach((el) => {
      if (el.classList.contains("reveal") || el.classList.contains("sr-only") || el.closest("[data-no-reveal], .scroll-row, dialog")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < fold || rect.height === 0) return;
      el.classList.add("reveal");
      if (el.tagName === "LI" || el.parentElement?.tagName === "DL") {
        // Stagger items that share a row.
        const key = `${el.parentElement ? Array.prototype.indexOf.call(document.querySelectorAll("main ul, main ol, main dl"), el.parentElement) : 0}:${Math.round(rect.top + window.scrollY)}`;
        const n = rows.get(key) ?? 0;
        rows.set(key, n + 1);
        if (n) el.style.transitionDelay = `${Math.min(n, 5) * 80}ms`;
      }
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    document.querySelectorAll<HTMLElement>(".reveal:not(.is-in), .art-draw:not(.is-in), .seq:not(.is-in)").forEach((el) => io.observe(el));
    root.setAttribute("data-reveal-ready", "");
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
