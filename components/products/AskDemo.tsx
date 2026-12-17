"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Item = { q: string; a: string; sources: string[] };
type Phase = "typing" | "thinking" | "answer";

/**
 * A self-running "ask" demo: the question types itself, the product thinks,
 * and a short answer appears with its sources. Runs only while on screen;
 * visitors can also pick a question. Reduced motion shows answers at once.
 */
export function AskDemo({ name, items, label }: { name: string; items: Item[]; label: string }) {
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(items[0].q.length);
  const [phase, setPhase] = useState<Phase>("answer");
  const [auto, setAuto] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const item = items[index];

  // Start the loop when the demo scrolls into view, pause when it leaves.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setAuto(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto) return;
    let t: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      t = typed < item.q.length ? setTimeout(() => setTyped((n) => n + 1), 28) : setTimeout(() => setPhase("thinking"), 250);
    } else if (phase === "thinking") {
      t = setTimeout(() => setPhase("answer"), 1100);
    } else {
      t = setTimeout(() => {
        setIndex((i) => (i + 1) % items.length);
        setTyped(0);
        setPhase("typing");
      }, 4200);
    }
    return () => clearTimeout(t);
  }, [auto, phase, typed, item.q.length, items.length]);

  const pick = (i: number) => {
    setAuto(false);
    setIndex(i);
    setTyped(items[i].q.length);
    setPhase("answer");
  };

  return (
    <div ref={rootRef} className="night overflow-hidden rounded-[20px] border border-night-line bg-night text-night-body">
      <div className="flex items-center justify-between gap-3 border-b border-night-line px-5 py-3.5">
        <span className="text-[14px] font-semibold text-white">Ask {name}</span>
        <span className="t-mono rounded-full border border-night-line px-2 py-0.5 text-[10px]">{label}</span>
      </div>

      <div className="flex min-h-[236px] flex-col gap-3 px-5 py-5">
        <p className="ml-auto max-w-[88%] rounded-[16px] rounded-br-[4px] bg-cobalt px-4 py-2.5 text-[15px] leading-snug text-white">
          {item.q.slice(0, typed)}
          {phase === "typing" && <span className="ask-caret" aria-hidden="true" />}
        </p>
        {phase === "thinking" && (
          <p className="flex items-center gap-2 text-[13px]">
            <span className="pv-pulse h-1.5 w-1.5 rounded-full bg-cobalt-on-night" />
            {name} is reading the books
          </p>
        )}
        {phase === "answer" && (
          <div className="ask-answer max-w-[92%] rounded-[16px] rounded-bl-[4px] border border-night-line bg-night-2 px-4 py-3">
            <p className="text-[16px] leading-snug text-white">{item.a}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {item.sources.map((s) => (
                <li key={s} className="rounded-full border border-night-line px-2.5 py-1 text-[12px] leading-none text-cobalt-on-night">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="flex gap-2 overflow-x-auto border-t border-night-line px-5 py-3 [scrollbar-width:none]" role="group" aria-label={`Example questions for ${name}`}>
        {items.map((it, i) => (
          <button
            key={it.q}
            type="button"
            onClick={() => pick(i)}
            aria-pressed={i === index}
            className={cn(
              "min-h-9 shrink-0 rounded-full border px-3 text-[13px] transition-colors",
              i === index ? "border-cobalt-on-night text-white" : "border-night-line text-night-body hover:text-white",
            )}
          >
            {it.q.length > 34 ? it.q.slice(0, 32).trimEnd() + "…" : it.q}
          </button>
        ))}
      </div>
    </div>
  );
}
