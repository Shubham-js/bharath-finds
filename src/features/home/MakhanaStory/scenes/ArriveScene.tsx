import { LogoMark } from "@/components/brand/Logo/Logo";

import { DESTINATION } from "../constant";

const Y = DESTINATION.groundY;
/** Container size, matching the boxes stacked on the ship's deck. */
const BOX = { width: 26, height: 18 } as const;
/** The brand mark is nested in its own sized viewport; CSS sizing is ignored on nested SVGs. */
const STAMP_SIZE = 10;
/** Rungs of the crane's boom, from the tip over the ship to the short backreach. */
const BOOM_LATTICE = Array.from({ length: 18 }, (_, index) => 74 + index * 14);
/** Where the trolley sets each container down, between the crane's legs, on top of the one already landed. */
const LANDED_X = 250;
/**
 * The official stands just clear of the crane's right leg and the gate further along the quay, so on narrow
 * screens the frame closes between them, past the action, rather than across it.
 */
const OFFICIAL_X = 322;
const GATE_X = 372;

/** A corrugated shipping container with the Bharath Finds stamp, top-left corner at (x, y). */
function Container({ x, y, colour }: { x: number; y: number; colour: string }) {
  return (
    <g>
      <rect x={x} y={y} width={BOX.width} height={BOX.height} className={`${colour} stroke-maroon-700`} strokeWidth={0.7} />
      <g className="stroke-maroon-700" strokeWidth={0.5} opacity={0.45}>
        {[5, 9, 17, 21].map((offset) => (
          <line key={offset} x1={x + offset} y1={y + 2} x2={x + offset} y2={y + BOX.height - 2} />
        ))}
      </g>
      <svg x={x + BOX.width / 2 - STAMP_SIZE / 2} y={y + BOX.height / 2 - STAMP_SIZE / 2} width={STAMP_SIZE} height={STAMP_SIZE} className="text-beige-50">
        <LogoMark accent="currentColor" />
      </svg>
    </g>
  );
}

/**
 * A ship-to-shore gantry crane on the quay. Its trolley runs out over the docked ship, lifts a
 * container off the deck and carries it between the legs onto the one already landed.
 */
function QuayCrane() {
  return (
    <g>
      {/* Tie rods from the apex to the boom ends */}
      <g className="stroke-maroon-700" strokeWidth={0.9}>
        <line x1={284} y1={70} x2={74} y2={118} />
        <line x1={284} y1={70} x2={160} y2={118} />
        <line x1={284} y1={70} x2={328} y2={118} />
      </g>
      <path d="M272 150 L 282 70 H 288 L 300 150 Z" className="fill-terracotta" />
      <path d="M279 140 L 285 84 L 292 140 Z" className="fill-beige-100" opacity={0.6} />

      {/* Legs, portal beam and bogies */}
      <g className="fill-terracotta">
        <rect x={238} y={126} width={7} height={Y - 132} />
        <rect x={291} y={126} width={7} height={Y - 132} />
        <rect x={232} y={146} width={72} height={8} />
        <rect x={238} y={210} width={60} height={6} />
      </g>
      <path d="M245 216 L 291 146 M245 154 L 291 210" className="stroke-terracotta" strokeWidth={2.2} />
      <g className="fill-maroon-800">
        <rect x={230} y={Y - 7} width={22} height={5} rx={1.5} />
        <rect x={284} y={Y - 7} width={22} height={5} rx={1.5} />
      </g>
      <g className="fill-maroon-900">
        {[234, 241, 248, 288, 295, 302].map((x) => (
          <circle key={x} cx={x} cy={Y - 1.6} r={2.2} />
        ))}
      </g>

      {/* Boom over the ship, with machinery house on the backreach */}
      <rect x={70} y={118} width={262} height={8} className="fill-terracotta" />
      <path
        d={`M74 118 ${BOOM_LATTICE.map((x, index) => `L ${x + 7} ${index % 2 === 0 ? 126 : 118}`).join(" ")}`}
        fill="none"
        className="stroke-beige-100"
        strokeWidth={0.8}
        opacity={0.7}
      />
      <rect x={292} y={98} width={36} height={20} rx={1.5} className="fill-beige-100 stroke-maroon-700" strokeWidth={0.8} />
      <rect x={292} y={98} width={36} height={4} className="fill-terracotta" />
      <g className="fill-maroon-700" opacity={0.5}>
        <rect x={297} y={106} width={6} height={4} />
        <rect x={307} y={106} width={6} height={4} />
        <rect x={317} y={106} width={6} height={4} />
      </g>

      {/* Trolley with the operator's cab, cable and spreader */}
      <g transform="translate(123 126)">
        <g className="ms-pivot ms-unload-trolley">
          <rect x={-9} y={0} width={18} height={11} rx={1.5} className="fill-brass stroke-maroon-700" strokeWidth={0.6} />
          <rect x={-6} y={3} width={7} height={5} className="fill-beige-100" />
          <g transform="translate(0 11)">
            <rect x={-0.6} y={0} width={1.2} height={100} className="ms-pivot ms-unload-cable fill-maroon-700" />
            <g className="ms-pivot ms-unload-load">
              <rect x={-14} y={-3} width={28} height={3} className="fill-maroon-800" />
              <g transform={`translate(${-BOX.width / 2} 0)`}>
                <Container x={0} y={0} colour="fill-terracotta" />
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

/** A port official in a cap and hi-vis vest, ticking off the shipment's papers on a clipboard. */
function PortOfficial({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} ${Y})`}>
      <g className="stroke-maroon-900" strokeWidth={3.2} strokeLinecap="round">
        <line x1={-3} y1={-1} x2={-2.4} y2={-16} />
        <line x1={3} y1={-1} x2={2.4} y2={-16} />
      </g>
      <path d="M-6.5 -15 L -6 -31 Q 0 -35 6 -31 L 6.5 -15 Z" className="fill-maroon-700" />
      <path d="M-5.6 -16 L -5.2 -30 L -1 -32 V -16 Z M5.6 -16 L 5.2 -30 L 1 -32 V -16 Z" className="fill-brass" />
      <line x1={-5.6} y1={-22} x2={5.6} y2={-22} className="stroke-beige-50" strokeWidth={1.4} />
      <circle cy={-39} r={5} className="fill-maroon-800" />
      <path d="M-5.6 -42 Q 0 -48 5.6 -42 Z" className="fill-maroon-900" />
      <path d="M-5.6 -42 H -10 Q -8 -40.5 -5.6 -40.6 Z" className="fill-maroon-900" />
      <circle cx={-0.5} cy={-44} r={1.1} className="fill-brass" />

      {/* Clipboard held out in the left hand */}
      <line x1={-4} y1={-29} x2={-9} y2={-23} className="stroke-maroon-700" strokeWidth={2.6} strokeLinecap="round" />
      <g transform="rotate(-8 -14 -26)">
        <rect x={-19} y={-33} width={9} height={12} rx={0.8} className="fill-beige-50 stroke-maroon-700" strokeWidth={0.6} />
        <rect x={-16.5} y={-34} width={4} height={2} className="fill-brass" />
        <g className="stroke-maroon-400" strokeWidth={0.6}>
          <line x1={-17} y1={-29} x2={-12} y2={-29} />
          <line x1={-17} y1={-26.5} x2={-12} y2={-26.5} />
          <line x1={-17} y1={-24} x2={-13} y2={-24} />
        </g>
        <path d="M-18 -26.5 l 1 1 l 2 -2.6" fill="none" className="ms-tick-mark stroke-terracotta" strokeWidth={0.9} strokeLinecap="round" />
      </g>

      {/* The pen hand, ticking */}
      <g transform="translate(4 -30)">
        <g className="ms-pivot ms-tick">
          <path d="M0 0 Q -6 6 -14 4" fill="none" className="stroke-maroon-700" strokeWidth={2.4} strokeLinecap="round" />
          <line x1={-14} y1={4} x2={-17} y2={0.6} className="stroke-maroon-900" strokeWidth={1} strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
}

/** The port gate, its barrier raised: the shipment is cleared. */
function ClearedGate({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 4} y={Y - 22} width={8} height={22} className="fill-beige-100 stroke-maroon-700" strokeWidth={0.7} />
      <circle cx={x} cy={Y - 17} r={1.8} className="fill-brass" />
      <line x1={x} y1={Y - 20} x2={x + 10} y2={Y - 78} className="stroke-beige-50" strokeWidth={3.4} strokeLinecap="round" />
      <line
        x1={x}
        y1={Y - 20}
        x2={x + 10}
        y2={Y - 78}
        className="stroke-terracotta"
        strokeWidth={3.4}
        strokeDasharray="6 6"
      />
    </g>
  );
}

/** A mooring bollard at the quay edge. */
function Bollard({ x }: { x: number }) {
  return (
    <g className="fill-maroon-800">
      <rect x={x - 3} y={Y - 7} width={6} height={7} rx={1} />
      <rect x={x - 4.5} y={Y - 9} width={9} height={3} rx={1.5} />
    </g>
  );
}

/** Chapter 6 — the destination port on a new morning: the crane unloads the branded containers as an official checks the papers. */
export function ArriveScene() {
  return (
    <g>
      <Bollard x={224} />
      <Container x={LANDED_X} y={Y - BOX.height} colour="fill-brass" />
      <QuayCrane />
      <PortOfficial x={OFFICIAL_X} />
      <ClearedGate x={GATE_X} />
    </g>
  );
}
