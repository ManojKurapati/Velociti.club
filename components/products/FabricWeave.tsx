import { ART } from "@/components/art/ArtFrame";

const mono = "var(--font-geist-mono), ui-monospace, monospace";
const SYSTEMS = ["ERP", "CRM", "HR", "TICKETS", "DOCS"];
const CULTURE = ["VALUES", "PRINCIPLES", "STANDARDS", "RITUALS"];
const X0 = 96, DX = 74, Y0 = 74, DY = 52;

// The route one piece of work takes through the fabric: (column, row) crossings.
const ROUTE: [number, number][] = [[0, 0], [1, 0], [1, 2], [2, 2], [2, 3], [3, 3], [3, 4]];
const px = (c: number) => X0 + c * DX;
const py = (r: number) => Y0 + r * DY;
const routePath = `M${X0 - 56} ${py(0)} ` + ROUTE.map(([c, r]) => `L${px(c)} ${py(r)}`).join(" ") + ` L${px(3) + 70} ${py(4)}`;

/**
 * Fabrik's signature visual: systems run across, culture runs down, and a
 * piece of work travels the weave, lighting each crossing it passes.
 */
export function FabricWeave({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 340" className={`art-draw fw ${className ?? ""}`} role="img" aria-label="Diagram: your systems woven with your culture, with a piece of work travelling across the fabric">
      <rect width="420" height="340" rx="20" fill={ART.bg} />
      <g className="art-lines" fill="none" strokeLinecap="round">
        {SYSTEMS.map((s, r) => (
          <path key={s} d={`M${X0 - 56} ${py(r)} H${px(3) + 70}`} stroke={ART.stroke} strokeWidth="2" />
        ))}
        {CULTURE.map((c, i) => (
          <path key={c} d={`M${px(i)} ${Y0 - 34} V${py(4) + 34}`} stroke={ART.light} strokeOpacity="0.55" strokeWidth="2" />
        ))}
      </g>
      {SYSTEMS.map((s, r) => (
        <text key={s} x={X0 - 60} y={py(r) - 8} fill="#7C8293" fontFamily={mono} fontSize="9.5" letterSpacing="0.12em">
          {s}
        </text>
      ))}
      {CULTURE.map((c, i) => (
        <text key={c} x={px(i)} y={Y0 - 44} textAnchor="middle" fill={ART.light} fontFamily={mono} fontSize="9.5" letterSpacing="0.12em">
          {c}
        </text>
      ))}
      {/* Crossings */}
      {SYSTEMS.map((_, r) => CULTURE.map((_, c) => <circle key={`${c}-${r}`} cx={px(c)} cy={py(r)} r="3" fill={ART.stroke} />))}
      {/* Route and the crossings it lights */}
      <path d={routePath} fill="none" stroke={ART.cobalt} strokeWidth="2.5" strokeOpacity="0.5" strokeLinejoin="round" />
      {ROUTE.map(([c, r], i) => (
        <circle key={i} className="fw-node" cx={px(c)} cy={py(r)} r="6" fill={ART.cobalt} style={{ animationDelay: `${0.9 + i * 0.86}s` }} />
      ))}
      <circle className="fw-dot" r="6" fill="#fff" style={{ offsetPath: `path("${routePath}")` }} />
    </svg>
  );
}
