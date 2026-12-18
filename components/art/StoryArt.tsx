import { ART, ArtFrame, Focal, type ArtProps } from "./ArtFrame";

const S = { stroke: ART.stroke, strokeWidth: 1.5 };
const L = { stroke: ART.light, strokeWidth: 2.5 };
const soft = "rgba(143,162,255,0.12)";

/** Polymer plant: silos feeding a line of pellets. */
function ManufacturingArt(props: ArtProps) {
  return (
    <ArtFrame label="Line illustration of a polymer plant with silos and a pellet line" {...props}>
      <path d="M0 400 H1050" {...S} />
      {[400, 480, 560].map((x, i) => (
        <g key={x}>
          <rect x={x} y={130} width={56} height={170} rx={8} {...(i === 1 ? L : S)} strokeWidth={2} fill={i === 1 ? soft : "none"} />
          <path d={`M${x} 300 L${x + 28} 340 L${x + 56} 300`} {...(i === 1 ? L : S)} strokeWidth={2} />
          <path d={`M${x + 28} 340 V366`} {...S} strokeWidth={2} />
          <path d={`M${x + 10} 160 H${x + 46} M${x + 10} 190 H${x + 46}`} {...S} />
        </g>
      ))}
      <path d="M428 130 V100 H588 V130 M508 100 V80" {...S} strokeWidth={2} />
      {/* Conveyor with pellets */}
      <path d="M360 366 H700 M360 384 H700" {...L} />
      <circle cx={360} cy={375} r={9} {...L} fill={ART.bg} />
      <circle cx={700} cy={375} r={9} {...L} fill={ART.bg} />
      {[440, 470, 520, 550, 600, 630].map((x) => (
        <circle key={x} cx={x} cy={358} r={4} fill={ART.light} stroke="none" />
      ))}
      <Focal cx={664} cy={356} r={5} />
      {/* Plant buildings */}
      <path d="M120 400 V280 L170 250 V280 L220 250 V280 L270 250 V400 M780 400 V240 H900 V400 M810 240 V190 H840 V240" {...S} />
    </ArtFrame>
  );
}

/** Container vessel at sea. */
function LogisticsArt(props: ArtProps) {
  const stacks = [
    [372, 3], [420, 4], [468, 4], [516, 3], [564, 4], [612, 2],
  ] as const;
  return (
    <ArtFrame label="Line illustration of a container ship at sea" {...props}>
      {[372, 392].map((y, i) => (
        <path key={y} d={`M0 ${y} q 26 -8 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0`} {...S} strokeOpacity={0.8 - i * 0.3} />
      ))}
      {/* Hull */}
      <path d="M330 300 H720 L690 356 H366 Z" {...L} fill={soft} />
      {/* Bridge */}
      <path d="M668 300 V226 H712 V300 M676 244 H704 M690 226 V204" {...L} />
      {/* Containers */}
      {stacks.map(([x, n]) =>
        Array.from({ length: n }, (_, r) => (
          <rect key={`${x}-${r}`} x={x} y={274 - r * 26} width={42} height={22} rx={2} {...S} strokeWidth={2} stroke={(x + r) % 3 === 0 ? ART.light : ART.stroke} />
        )),
      )}
      <Focal cx={441} cy={207} r={5} />
      {/* Quay crane */}
      <path d="M170 372 V160 H300 M170 200 L250 160 M280 160 V230 M268 230 H292" {...S} strokeWidth={2} />
      <path d="M860 372 V250 M830 372 V280 M890 372 V300" {...S} />
    </ArtFrame>
  );
}

/** Two markets linked by goods one way and money the other. */
function TradingArt(props: ArtProps) {
  return (
    <ArtFrame label="Line illustration of goods and payments moving between two markets" {...props}>
      {[390, 660].map((cx, i) => (
        <g key={cx}>
          <circle cx={cx} cy={225} r={86} {...(i === 0 ? L : S)} strokeWidth={2.5} stroke={ART.light} strokeOpacity={i === 0 ? 1 : 0.6} />
          <ellipse cx={cx} cy={225} rx={36} ry={86} {...S} />
          <path d={`M${cx - 86} 225 H${cx + 86} M${cx - 74} 180 H${cx + 74} M${cx - 74} 270 H${cx + 74}`} {...S} />
        </g>
      ))}
      {/* Goods one way */}
      <path d="M440 150 C 500 96, 560 96, 612 150" {...L} />
      <path d="M600 132 L614 152 L590 154" {...L} />
      <rect x={510} y={92} width={30} height={24} rx={3} {...L} fill={ART.bg} />
      {/* Payment back */}
      <path d="M612 300 C 560 354, 500 354, 440 300" stroke={ART.cobalt} strokeWidth={2.5} strokeDasharray="6 7" />
      <path d="M452 318 L438 298 L462 296" stroke={ART.cobalt} strokeWidth={2.5} />
      <Focal cx={525} cy={340} r={6} />
      <path d="M120 320 h70 M120 340 h100 M120 360 h50 M860 110 h80 M860 130 h50" {...S} />
    </ArtFrame>
  );
}

/** Showroom with a car on the floor and a service bay beside it. */
function DealershipArt(props: ArtProps) {
  return (
    <ArtFrame label="Line illustration of a car showroom with a service bay" {...props}>
      <path d="M0 400 H1050" {...S} />
      {/* Showroom */}
      <path d="M330 400 V170 H720 V400" {...L} />
      <path d="M318 170 H732 M330 210 H720" {...L} />
      <path d="M427 210 V400 M525 210 V400 M622 210 V400" {...S} />
      {/* Car */}
      <path d="M400 360 H650 M414 360 L430 322 H480 L512 290 H590 L626 322 H640 L650 360" {...L} fill={soft} />
      <circle cx={452} cy={366} r={18} {...L} fill={ART.bg} />
      <circle cx={606} cy={366} r={18} {...L} fill={ART.bg} />
      <Focal cx={551} cy={306} r={4} />
      {/* Service bay */}
      <path d="M760 400 V250 H900 V400 M780 400 V290 H880 V400 M780 320 H880 M780 350 H880" {...S} strokeWidth={2} />
      <path d="M150 400 V280 H270 V400 M180 320 h60 M180 345 h60" {...S} />
    </ArtFrame>
  );
}

/** Order on a phone becomes a parcel and lands in the bank. */
function EcommerceArt(props: ArtProps) {
  return (
    <ArtFrame label="Line illustration of an online order becoming a parcel and a bank payout" {...props}>
      {/* Phone */}
      <rect x={352} y={110} width={96} height={190} rx={14} {...L} fill={soft} />
      <path d="M372 150 H428 M372 174 H414 M372 198 H428" {...S} />
      <rect x={372} y={236} width={56} height={26} rx={13} stroke={ART.cobalt} strokeWidth={2} fill="rgba(43,75,255,0.3)" />
      {/* Parcel */}
      <path d="M490 220 L545 196 L600 220 V290 L545 314 L490 290 Z M490 220 L545 244 L600 220 M545 244 V314" {...L} />
      {/* Bank */}
      <path d="M640 200 L700 160 L760 200 Z M650 200 V290 M680 200 V290 M720 200 V290 M750 200 V290 M636 290 H764 M628 306 H772" {...L} />
      {/* Flow */}
      <path d="M452 205 H484 M606 245 H636" stroke={ART.cobalt} strokeWidth={2.5} strokeDasharray="4 6" />
      <Focal cx={700} cy={180} r={5} />
      <path d="M0 370 H1050" {...S} />
      <path d="M130 250 h80 M130 270 h50 M860 250 h90 M860 270 h60" {...S} />
    </ArtFrame>
  );
}

/** A street of storefronts with awnings. */
function RetailArt(props: ArtProps) {
  const shops = [300, 440, 580];
  return (
    <ArtFrame label="Line illustration of a row of shopfronts with awnings" {...props}>
      <path d="M0 400 H1050" {...S} />
      {shops.map((x, i) => (
        <g key={x}>
          <rect x={x} y={150} width={130} height={250} {...(i === 1 ? L : S)} strokeWidth={2} />
          <path d={`M${x - 8} 220 H${x + 138} L${x + 126} 252 H${x + 4} Z`} {...L} fill={i === 1 ? "rgba(43,75,255,0.28)" : soft} stroke={i === 1 ? ART.cobalt : ART.light} />
          <rect x={x + 16} y={272} width={56} height={84} rx={2} {...S} strokeWidth={2} />
          <rect x={x + 84} y={272} width={32} height={128} {...S} strokeWidth={2} />
          <path d={`M${x + 20} 176 H${x + 110}`} {...S} strokeWidth={3} />
        </g>
      ))}
      <Focal cx={505} cy={236} r={5} />
      <path d="M160 400 V260 H260 V400 M750 400 V230 H860 V400 M780 270 h50 M780 300 h50" {...S} />
    </ArtFrame>
  );
}

const map = {
  manufacturing: ManufacturingArt,
  logistics: LogisticsArt,
  trading: TradingArt,
  dealership: DealershipArt,
  ecommerce: EcommerceArt,
  retail: RetailArt,
} as const;

export type StoryArtName = keyof typeof map;

export function StoryArt({ name, ...props }: ArtProps & { name: StoryArtName }) {
  const C = map[name];
  return <C {...props} />;
}
