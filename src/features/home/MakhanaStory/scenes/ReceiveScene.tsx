import { LogoMark } from "@/components/brand/Logo/Logo";

import { DESTINATION } from "../constant";
import { animationDelay, Burst, Pearl } from "./primitives";

const Y = DESTINATION.groundY;
/** The brand marks are nested in their own sized viewports; CSS sizing is ignored on nested SVGs. */
const VAN_LOGO_SIZE = 22;
const CARTON_STAMP_SIZE = 11;
/** Vertical seams of the warehouse cladding. */
const CLADDING = Array.from({ length: 19 }, (_, index) => 274 + index * 20);
/** Stripes of the shop awning. */
const AWNING = Array.from({ length: 10 }, (_, index) => 274 + index * 8.4);
/** Pearls rising from the open carton: x offset from its centre, size and start delay. */
const RISING_PEARLS = [
  { x: -6, r: 4.4, delay: 0 },
  { x: 5, r: 5, delay: 0.35 },
  { x: -1, r: 4, delay: 0.7 },
  { x: 8, r: 3.8, delay: 1.05 },
  { x: -9, r: 4.2, delay: 1.4 },
];
/** Pearls heaped in the carton's mouth: x offset from its centre and size. */
const HEAPED_PEARLS = [
  { x: -9, r: 3.6 },
  { x: 9, r: 3.6 },
  { x: -3, r: 4 },
  { x: 4, r: 4.2 },
];
const CARTON = { x: 178, width: 32, height: 26 } as const;
const CARTON_MID = CARTON.x + CARTON.width / 2;
const CARTON_TOP = Y - CARTON.height;

/** The Bharath Finds delivery van, idling where it has pulled up, its hazard light blinking. */
function DeliveryVan() {
  return (
    <g>
      <ellipse cx={98} cy={Y} rx={68} ry={3} className="fill-maroon-950" opacity={0.15} />
      <g className="fill-beige-300">
        {[0, -0.9, -1.8].map((delay) => (
          <circle key={delay} cx={30} cy={Y - 9} r={3} className="ms-puff" style={animationDelay(delay)} />
        ))}
      </g>
      <g className="ms-self-base ms-idle">
        <rect x={34} y={266} width={94} height={60} rx={3} className="fill-beige-50 stroke-maroon-700" strokeWidth={0.8} />
        <rect x={34} y={266} width={94} height={4} rx={1.5} className="fill-terracotta" />
        <line x1={112} y1={272} x2={112} y2={322} className="stroke-beige-400" strokeWidth={0.8} />
        <svg x={50} y={279} width={VAN_LOGO_SIZE} height={VAN_LOGO_SIZE} className="text-maroon-700">
          <LogoMark accent="var(--color-terracotta)" />
        </svg>
        <text x={77} y={289} className="fill-maroon-700 font-sans" fontSize={7} fontWeight={700} letterSpacing={1}>
          BHARATH
        </text>
        <text x={77} y={298} className="fill-terracotta font-sans" fontSize={7} fontWeight={700} letterSpacing={1}>
          FINDS
        </text>
        <path d="M128 282 H 146 Q 152 282 156 292 L 163 306 Q 166 311 166 317 V 326 H 128 Z" className="fill-maroon-700" />
        <path d="M134 287 H 146 Q 149.5 287 152 293 L 156 302 H 134 Z" className="fill-beige-200" />
        <line x1={140} y1={289} x2={144} y2={300} className="stroke-beige-50" strokeWidth={1} opacity={0.7} />
        <rect x={34} y={318} width={132} height={6} className="fill-maroon-800" />
        <rect x={161} y={309} width={5} height={4} rx={1} className="fill-brass" />
        <circle cx={165} cy={316} r={1.6} className="ms-blink fill-terracotta-light" />
      </g>
      {[60, 144].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={Y - 8} r={8} className="fill-maroon-900" />
          <circle cx={cx} cy={Y - 8} r={3.4} className="fill-beige-300" />
        </g>
      ))}
    </g>
  );
}

/** The stamped carton: its flaps open, a glow wells up and makhana pearls float out, then it closes again. */
function Carton() {
  return (
    <g>
      <circle cx={CARTON_MID} cy={CARTON_TOP - 4} r={24} className="ms-carton-glow fill-brass" />
      {RISING_PEARLS.map((pearl, index) => (
        <g key={index} transform={`translate(${CARTON_MID + pearl.x} ${CARTON_TOP - 2})`}>
          <g className="ms-pivot ms-rise-pearl" style={animationDelay(pearl.delay)}>
            <Pearl r={pearl.r} />
          </g>
        </g>
      ))}
      <g transform={`translate(${CARTON_MID} ${CARTON_TOP - 44})`}>
        <g className="ms-pivot ms-carton-sparkle">
          <Burst r={7} length={5} />
        </g>
      </g>

      <rect x={CARTON.x} y={CARTON_TOP} width={CARTON.width} height={CARTON.height} className="fill-beige-400 stroke-beige-500" strokeWidth={0.9} />
      <rect x={CARTON.x} y={CARTON_TOP} width={CARTON.width} height={3} className="fill-maroon-900" opacity={0.7} />
      {HEAPED_PEARLS.map((pearl) => (
        <g key={pearl.x} transform={`translate(${CARTON_MID + pearl.x} ${CARTON_TOP + 0.5})`}>
          <Pearl r={pearl.r} />
        </g>
      ))}
      <line x1={CARTON.x} y1={CARTON_TOP + 8} x2={CARTON.x + CARTON.width} y2={CARTON_TOP + 8} className="stroke-terracotta" strokeWidth={2} />
      <svg x={CARTON.x + 4} y={CARTON_TOP + 11} width={CARTON_STAMP_SIZE} height={CARTON_STAMP_SIZE} className="text-terracotta">
        <LogoMark accent="currentColor" />
      </svg>
      <circle cx={CARTON.x + 24} cy={CARTON_TOP + 17} r={5} fill="none" className="stroke-maroon-700" strokeWidth={0.8} />
      <path d={`M${CARTON.x + 21.5} ${CARTON_TOP + 17} l 1.8 1.8 l 3.2 -3.6`} fill="none" className="stroke-maroon-700" strokeWidth={0.9} />

      <g transform={`translate(${CARTON.x} ${CARTON_TOP})`}>
        <path d="M0 0 H 15 L 14 -2.4 H 0 Z" className="ms-pivot ms-flap-left fill-beige-500" />
      </g>
      <g transform={`translate(${CARTON.x + CARTON.width} ${CARTON_TOP})`}>
        <path d="M0 0 H -15 L -14 -2.4 H 0 Z" className="ms-pivot ms-flap-right fill-beige-500" />
      </g>
    </g>
  );
}

/** The buyer, out of the shop to meet the van, signing the delivery note. */
function Customer({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} ${Y})`}>
      <g className="stroke-maroon-800" strokeWidth={3.2} strokeLinecap="round">
        <line x1={-3} y1={-1} x2={-2.4} y2={-17} />
        <line x1={3} y1={-1} x2={2.4} y2={-17} />
      </g>
      <path d="M-7 -16 L -6.4 -32 Q 0 -37 6.4 -32 L 7 -16 Z" className="fill-terracotta" />
      <path d="M-4.2 -16 L -3.8 -30 H 3.8 L 4.2 -16 Z" className="fill-beige-100" />
      <circle cy={-42} r={5.6} className="fill-maroon-800" />
      <path d="M-5.8 -43 Q -4 -50.5 3 -48.6 Q 6.4 -47 5.9 -42 Q 2 -46 -5.8 -43 Z" className="fill-maroon-950" />

      {/* Delivery note on a clipboard, a signature being drawn across it */}
      <line x1={-4} y1={-31} x2={-10} y2={-25} className="stroke-terracotta" strokeWidth={2.6} strokeLinecap="round" />
      <g transform="rotate(-10 -15 -28)">
        <rect x={-20} y={-35} width={10} height={13} rx={0.8} className="fill-beige-50 stroke-maroon-700" strokeWidth={0.6} />
        <rect x={-17} y={-36} width={4} height={2} className="fill-maroon-700" />
        <g className="stroke-maroon-400" strokeWidth={0.6}>
          <line x1={-18} y1={-31} x2={-12} y2={-31} />
          <line x1={-18} y1={-28.6} x2={-13} y2={-28.6} />
        </g>
        <path
          d="M-18.5 -24.6 q 1.2 -3 2 0 t 2 0 t 2 -0.6 t 2 0.4"
          fill="none"
          pathLength={1}
          className="ms-signature stroke-maroon-900"
          strokeWidth={0.7}
          strokeLinecap="round"
        />
      </g>
      <g transform="translate(4 -31)">
        <g className="ms-pivot ms-sign">
          <path d="M0 0 Q -6 7 -15 6" fill="none" className="stroke-terracotta" strokeWidth={2.6} strokeLinecap="round" />
          <line x1={-15} y1={6} x2={-18} y2={2.4} className="stroke-maroon-900" strokeWidth={1} strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
}

/** The buyer's shop and warehouse: an awning over a half-raised shutter with stock inside, windows and a loading bay. */
function Warehouse() {
  return (
    <g>
      <rect x={262} y={198} width={400} height={Y - 198} className="fill-beige-100 stroke-maroon-700" strokeWidth={0.8} />
      <g className="stroke-beige-300" strokeWidth={0.8}>
        {CLADDING.map((x) => (
          <line key={x} x1={x} y1={204} x2={x} y2={Y} />
        ))}
      </g>
      <rect x={258} y={190} width={408} height={10} className="fill-maroon-700" />
      <g className="fill-beige-300 stroke-maroon-700" strokeWidth={0.6}>
        <rect x={430} y={176} width={28} height={14} />
        <rect x={566} y={180} width={22} height={10} />
      </g>

      {/* Shop door with awning and sign */}
      <rect x={284} y={212} width={64} height={17} rx={2} className="fill-maroon-700" />
      <g transform="translate(296 220.5)">
        <Pearl r={4.6} />
      </g>
      <text x={306} y={224} className="fill-beige-100 font-sans" fontSize={7.5} fontWeight={700} letterSpacing={1.4}>
        MARKET
      </text>
      <rect x={278} y={252} width={76} height={Y - 252} className="fill-maroon-900" />
      <g className="fill-beige-500" opacity={0.55}>
        <rect x={286} y={Y - 20} width={18} height={20} />
        <rect x={306} y={Y - 14} width={16} height={14} />
        <rect x={290} y={Y - 34} width={14} height={14} />
        <rect x={326} y={Y - 22} width={20} height={22} />
      </g>
      <rect x={278} y={252} width={76} height={28} className="fill-beige-300" />
      <g className="stroke-beige-400" strokeWidth={0.8}>
        {[256, 261, 266, 271, 276].map((y) => (
          <line key={y} x1={278} y1={y} x2={354} y2={y} />
        ))}
      </g>
      <rect x={278} y={252} width={76} height={Y - 252} fill="none" className="stroke-maroon-700" strokeWidth={1.2} />
      {AWNING.map((x, index) => (
        <path
          key={x}
          d={`M${x} 236 H ${x + 8.4} V 246 Q ${x + 4.2} 251 ${x} 246 Z`}
          className={index % 2 === 0 ? "fill-terracotta" : "fill-beige-50"}
        />
      ))}

      {/* Shop window and a planter */}
      <rect x={372} y={254} width={70} height={52} className="fill-beige-200 stroke-maroon-700" strokeWidth={0.9} />
      <line x1={407} y1={254} x2={407} y2={306} className="stroke-maroon-700" strokeWidth={0.9} />
      <g className="stroke-beige-50" strokeWidth={1.4} opacity={0.8}>
        <line x1={378} y1={296} x2={392} y2={262} />
        <line x1={414} y1={296} x2={428} y2={262} />
      </g>
      <rect x={376} y={Y - 12} width={62} height={12} className="fill-maroon-600" />
      <g className="fill-maroon-500">
        <circle cx={388} cy={Y - 14} r={6} />
        <circle cx={407} cy={Y - 16} r={7} />
        <circle cx={426} cy={Y - 14} r={6} />
      </g>

      {/* Loading bay */}
      <rect x={470} y={244} width={78} height={Y - 244} className="fill-beige-300 stroke-maroon-700" strokeWidth={0.9} />
      <g className="stroke-beige-400" strokeWidth={0.8}>
        {Array.from({ length: 15 }, (_, index) => 250 + index * 6).map((y) => (
          <line key={y} x1={470} y1={y} x2={548} y2={y} />
        ))}
      </g>
      <g className="fill-maroon-800">
        <rect x={466} y={Y - 16} width={4} height={12} rx={1} />
        <rect x={548} y={Y - 16} width={4} height={12} rx={1} />
      </g>
      <rect x={566} y={252} width={70} height={40} className="fill-beige-200 stroke-maroon-700" strokeWidth={0.9} />
      <line x1={601} y1={252} x2={601} y2={292} className="stroke-maroon-700" strokeWidth={0.9} />
    </g>
  );
}

/** A street tree and low fence east of the warehouse, so the widest screens never run out of town. */
function Street() {
  return (
    <g>
      <rect x={704} y={Y - 44} width={4} height={44} className="fill-maroon-700" />
      <g className="fill-maroon-500">
        <circle cx={706} cy={Y - 58} r={18} />
        <circle cx={692} cy={Y - 46} r={11} />
        <circle cx={720} cy={Y - 47} r={12} />
      </g>
      <g className="stroke-maroon-700" strokeWidth={1.4}>
        <line x1={730} y1={Y - 14} x2={900} y2={Y - 14} />
        <line x1={730} y1={Y - 6} x2={900} y2={Y - 6} />
        {Array.from({ length: 10 }, (_, index) => 736 + index * 18).map((x) => (
          <line key={x} x1={x} y1={Y - 18} x2={x} y2={Y} />
        ))}
      </g>
    </g>
  );
}

/** Chapter 7 — delivered: the van pulls up at the buyer's door, the note is signed and the stamped carton opens on white pearls. */
export function ReceiveScene() {
  return (
    <g>
      <Warehouse />
      <Street />
      <DeliveryVan />
      <Carton />
      <Customer x={236} />
    </g>
  );
}
