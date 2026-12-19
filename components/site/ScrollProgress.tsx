"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Long-read pages that show the reading-progress line. */
const LONG_READ = /^\/(customers|insights)\/[^/]+\/?$/;

/** A thin cobalt line across the top of long pages that fills as the visitor reads. */
export function ScrollProgress() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const show = LONG_READ.test(pathname);

  useEffect(() => {
    const el = bar.current;
    if (!el || !show) return;
    let raf = 0;
    const apply = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [show, pathname]);

  if (!show) return null;
  return <div ref={bar} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-cobalt" style={{ transform: "scaleX(0)" }} />;
}
