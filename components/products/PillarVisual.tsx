import { ART } from "@/components/art/ArtFrame";

const mono = "var(--font-geist-mono), ui-monospace, monospace";

// Scattered offsets (x, y in px, rotation in deg) each file returns from.
const FILES: { tag: string; name: string; x: number; y: number; r: number }[] = [
  { tag: "XLS", name: "Group P&L v7 FINAL", x: -34, y: -8, r: -7 },
  { tag: "PDF", name: "Bank statement", x: 46, y: 10, r: 5 },
  { tag: "MAIL", name: "Remittance advice", x: -18, y: 14, r: 9 },
  { tag: "CHAT", name: "Supplier invoice", x: 58, y: -12, r: -6 },
  { tag: "CSV", name: "ERP export", x: -52, y: 6, r: 4 },
];

/** Scattered files gather into one tidy ledger, then drift apart again. */
function CleanVisual() {
  return (
    <div className="pv-clean relative flex h-full flex-col justify-center gap-1.5 px-6 py-4" aria-hidden="true">
      <p className="t-mono relative mb-1 h-4 text-[10px] text-[#7C8293]">
        <span className="pv-label-mess absolute inset-0">Scattered across 5 places</span>
        <span className="pv-label-clean absolute inset-0 text-[#7FD8A6]">One clean ledger</span>
      </p>
      {FILES.map((f, i) => (
        <div
          key={f.name}
          className="pv-file flex items-center gap-2.5 rounded-[8px] border border-night-line bg-night-2 px-3 py-1.5"
          style={{ "--x": `${f.x}px`, "--y": `${f.y}px`, "--r": `${f.r}deg`, animationDelay: `${i * 60}ms` } as React.CSSProperties}
        >
          <span className="w-9 text-[10px] font-medium text-cobalt-on-night" style={{ fontFamily: mono }}>
            {f.tag}
          </span>
          <span className="flex-1 truncate text-[12.5px] text-night-body">{f.name}</span>
          <svg viewBox="0 0 12 12" width="12" height="12" className="pv-tick text-[#7FD8A6]" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M2.5 6.5 5 9l4.5-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ))}
    </div>
  );
}

const FEED = [
  ["Card payment", "Stripe"],
  ["Supplier invoice", "WhatsApp"],
  ["Customer payment", "Bank"],
  ["Online order", "Shopify"],
  ["Expense claim", "Finance inbox"],
];

/** Transactions arriving one by one. */
function LiveVisual() {
  return (
    <div className="flex h-full flex-col px-6 py-5" aria-hidden="true">
      <p className="t-mono flex items-center gap-2 text-[10px] text-[#7C8293]">
        <span className="pv-pulse h-1.5 w-1.5 rounded-full bg-[#7FD8A6]" />
        Live · capturing
      </p>
      <div className="relative mt-3 flex-1 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_80%,transparent)]">
        <ul className="pv-feed absolute inset-x-0 top-0">
          {[...FEED, ...FEED].map(([what, where], i) => (
            <li key={i} className="flex h-[46px] items-center">
              <span className="flex w-full items-center justify-between gap-3 rounded-[8px] border border-night-line bg-night-2 px-3 py-2">
                <span className="text-[12.5px] text-white">{what}</span>
                <span className="text-[10px] text-cobalt-on-night" style={{ fontFamily: mono }}>
                  {where.toUpperCase()}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Actuals to date, then a forecast that draws forward with its range. */
function ForeseenVisual() {
  return (
    <svg viewBox="0 0 320 220" className="art-draw h-full w-full" role="img" aria-label="Chart: cash to date and a forecast drawn forward from today" preserveAspectRatio="xMidYMid meet">
      <g stroke={ART.stroke} strokeOpacity="0.35" strokeWidth="1">
        {[60, 100, 140, 180].map((y) => (
          <path key={y} d={`M24 ${y} H296`} />
        ))}
      </g>
      <text x="24" y="30" fill="#7C8293" fontFamily={mono} fontSize="10" letterSpacing="0.12em">
        CASH FORECAST
      </text>
      <path className="pv-band" d="M170 118 C 205 100, 240 78, 296 52 L296 112 C 250 120, 210 128, 170 118 Z" fill={ART.cobalt} fillOpacity="0.22" />
      <g className="art-lines" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 170 C 50 162, 66 176, 90 150 S 130 140, 170 118" stroke="#B9BDC8" strokeWidth="2.5" />
        <path d="M170 118 C 205 112, 240 96, 296 80" stroke={ART.light} strokeWidth="2.5" strokeDasharray="5 6" />
      </g>
      <path d="M170 44 V190" stroke={ART.cobalt} strokeWidth="1.5" strokeDasharray="3 5" />
      <text x="170" y="204" textAnchor="middle" fill="#B9BDC8" fontFamily={mono} fontSize="10" letterSpacing="0.12em">
        TODAY
      </text>
      <circle cx="170" cy="118" r="5" fill={ART.cobalt} />
      <circle cx="170" cy="118" r="11" fill="none" stroke={ART.cobalt} strokeOpacity="0.5" strokeWidth="1.5" className="pv-ring" />
    </svg>
  );
}

export function PillarVisual({ kind }: { kind: "clean" | "live" | "foreseen" }) {
  return (
    <div className="night relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#0F1520]">
      {kind === "clean" ? <CleanVisual /> : kind === "live" ? <LiveVisual /> : <ForeseenVisual />}
    </div>
  );
}
