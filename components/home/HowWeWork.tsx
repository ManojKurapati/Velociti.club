"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Step = { n: string; title: string; body: string };

const Tick = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 8.5 6.5 12 13 4.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Illustrative panel for each step: the map, the working prototype, the production system. */
function Panel({ index }: { index: number }) {
  if (index === 0) {
    const systems = ["ERP", "CRM", "Bank feeds", "Email", "Spreadsheets"];
    return (
      <div className="flex h-full flex-col justify-between gap-8">
        <p className="t-mono text-cobalt-on-night">Workflow map</p>
        <svg viewBox="0 0 400 200" className="w-full" fill="none" aria-hidden="true">
          {[20, 60, 100, 140, 180].map((y, i) => (
            <path key={y} className="how-wire" style={{ animationDelay: `${i * 0.12}s` }} d={`M110 ${y} C 200 ${y}, 210 100, 290 100`} stroke="#8fa2ff" strokeWidth="1.5" pathLength={1} />
          ))}
          {systems.map((s, i) => (
            <g key={s}>
              <rect x="2" y={6 + i * 40} width="108" height="28" rx="8" fill="#151821" stroke="#2a2e3a" />
              <text x="56" y={24.5 + i * 40} textAnchor="middle" fill="#e6e8ee" fontSize="12" fontFamily="var(--font-geist-sans)">
                {s}
              </text>
            </g>
          ))}
          <rect x="290" y="76" width="108" height="48" rx="12" fill="#2b4bff" />
          <text x="344" y="105" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600" fontFamily="var(--font-geist-sans)">
            How work flows
          </text>
        </svg>
        <p className="text-[14px]">Every system, handoff and workaround, on one page.</p>
      </div>
    );
  }
  if (index === 1) {
    const lines = ["Invoice read from the finance inbox", "Matched to its purchase order", "Price differs from the contract", "Draft ready for a person to approve"];
    return (
      <div className="flex h-full flex-col justify-between gap-8">
        <p className="t-mono text-cobalt-on-night">Prototype · one real process</p>
        <ol className="space-y-3">
          {lines.map((l, i) => (
            <li key={l} className="how-line flex items-center gap-3 rounded-[12px] border border-night-line bg-night-2 px-4 py-3.5 text-[15px] text-white" style={{ animationDelay: `${i * 0.22}s` }}>
              <span className="t-mono text-cobalt-on-night">{String(i + 1).padStart(2, "0")}</span>
              {l}
            </li>
          ))}
        </ol>
        <p className="text-[14px]">Shown working on your data, not on a slide.</p>
      </div>
    );
  }
  const rows = ["Finance", "Sales", "Marketing", "Operations"];
  return (
    <div className="flex h-full flex-col justify-between gap-8">
      <p className="t-mono text-cobalt-on-night">In production</p>
      <ul className="space-y-3">
        {rows.map((r, i) => (
          <li key={r} className="how-line flex items-center justify-between rounded-[12px] border border-night-line bg-night-2 px-4 py-3.5 text-[15px] text-white" style={{ animationDelay: `${i * 0.16}s` }}>
            {r}
            <span className="inline-flex items-center gap-2 text-[13px] text-[#7fd6a4]">
              <span className="how-pulse inline-block h-2 w-2 rounded-full bg-[#4cc38a]" />
              Running
            </span>
          </li>
        ))}
      </ul>
      <p className="flex items-center gap-2 text-[14px]">
        <Tick /> Approvals, audit logs and monitoring on every action.
      </p>
    </div>
  );
}

/**
 * "How we work" on Home. On desktop the section pins while the three steps swap as the
 * visitor scrolls; on small screens and under reduced motion it is a plain stacked list.
 */
export function HowWeWork({ eyebrow, title, steps }: { eyebrow: string; title: string; steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const apply = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      if (span <= 0) return;
      const p = Math.min(0.999, Math.max(0, -r.top / span));
      setActive(Math.floor(p * steps.length));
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
  }, [steps.length]);

  const header = (id?: string) => (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="t-h2 mt-4 max-w-[560px] text-white">
        {title}
      </h2>
    </>
  );

  return (
    <section aria-labelledby="how-title" className="night bg-night text-night-body" data-no-reveal>
      {/* Pinned version: desktop, motion allowed */}
      <div ref={ref} className="how-pin" style={{ height: `${steps.length * 85 + 100}vh` }}>
        <div className="sticky top-0 flex h-screen items-center">
          <div className="container-site grid grid-cols-[1fr_1.05fr] items-center gap-20">
            <div>
              {header("how-title")}
              <ol className="mt-12">
                {steps.map((s, i) => (
                  <li key={s.n} className={cn("how-step relative border-l-2 py-5 pl-7 transition-[border-color,opacity] duration-500", i === active ? "border-cobalt-on-night opacity-100" : "border-night-line opacity-75")}>
                    <p className="t-mono text-cobalt-on-night">{s.n}</p>
                    <h3 className="mt-2 text-[28px] font-semibold leading-tight tracking-[-0.025em] text-white">{s.title}</h3>
                    <div className={cn("grid transition-[grid-template-rows,opacity] duration-500", i === active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                      <p className="max-w-[440px] overflow-hidden text-[17px] leading-relaxed">
                        <span className="block pt-3">{s.body}</span>
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="relative aspect-[5/4]" aria-hidden="true">
              {steps.map((s, i) => (
                <div
                  key={s.n}
                  className={cn(
                    "absolute inset-0 rounded-[24px] border border-night-line bg-[#0F1520] p-9 transition-[opacity,transform] duration-500",
                    i === active ? "how-on translate-y-0 opacity-100" : i < active ? "-translate-y-6 opacity-0" : "translate-y-6 opacity-0",
                  )}
                >
                  <Panel index={i} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stacked version: small screens and reduced motion */}
      <div className="how-stack section-y">
        <div className="container-site">
          {header()}
          <ol className="mt-10 space-y-10">
            {steps.map((s, i) => (
              <li key={s.n}>
                <p className="t-mono text-cobalt-on-night">{s.n}</p>
                <h3 className="mt-2 text-[26px] font-semibold leading-tight tracking-[-0.025em] text-white">{s.title}</h3>
                <p className="mt-3 max-w-[520px] text-[17px] leading-relaxed">{s.body}</p>
                <div className="how-on mt-6 rounded-[20px] border border-night-line bg-[#0F1520] p-6" aria-hidden="true">
                  <Panel index={i} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
