import { LogoMark } from "@/components/brand/Logo/Logo";

import { animationDelay, Bird } from "./primitives";

const JIB_LATTICE = Array.from({ length: 12 }, (_, index) => 160 + index * 14);
const TOWER_LATTICE = Array.from({ length: 13 }, (_, index) => 330 - index * 15);
/** The brand mark is nested in its own sized viewport; CSS sizing is ignored on nested SVGs. */
const STAMP_SIZE = 14;
/** Pier piles run from the deck down into the harbour bed. */
const PILE_DEPTH = 186;

function Crate({ x, y, width, height, stamped = false }: { x: number; y: number; width: number; height: number; stamped?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} className="fill-beige-400 stroke-beige-500" strokeWidth={1} />
      <g className="stroke-maroon-700" strokeWidth={1}>
        <line x1={x} y1={y + height * 0.2} x2={x + width} y2={y + height * 0.2} />
        <line x1={x} y1={y + height * 0.8} x2={x + width} y2={y + height * 0.8} />
      </g>
      {stamped ? (
        <svg
          x={x + width / 2 - STAMP_SIZE / 2}
          y={y + height / 2 - STAMP_SIZE / 2}
          width={STAMP_SIZE}
          height={STAMP_SIZE}
          className="text-terracotta"
        >
          <LogoMark accent="currentColor" />
        </svg>
      ) : null}
    </g>
  );
}

function Pier() {
  return (
    <g>
      <g className="fill-maroon-800">
        <rect x={156} y={340} width={5} height={PILE_DEPTH} />
        <rect x={196} y={340} width={5} height={PILE_DEPTH} />
        <rect x={234} y={340} width={5} height={PILE_DEPTH} />
      </g>
      <g className="stroke-maroon-800" strokeWidth={1.4} opacity={0.6}>
        <line x1={160} y1={350} x2={198} y2={400} />
        <line x1={198} y1={350} x2={236} y2={400} />
        <line x1={198} y1={420} x2={236} y2={470} />
      </g>
      <rect x={146} y={334} width={98} height={6} className="fill-beige-500 stroke-maroon-700" strokeWidth={0.6} />
    </g>
  );
}

/** A dockside crane: the trolley runs out along the jib while the cable lowers a crate onto the ship. */
function Crane() {
  return (
    <g>
      <g className="stroke-maroon-700" strokeWidth={2.2} strokeLinecap="round">
        <line x1={182} y1={334} x2={182} y2={128} />
        <line x1={194} y1={334} x2={194} y2={128} />
      </g>
      <path
        d={`M182 ${TOWER_LATTICE[0]} ${TOWER_LATTICE.map((y, index) => `L ${index % 2 === 0 ? 194 : 182} ${y}`).join(" ")}`}
        fill="none"
        className="stroke-maroon-700"
        strokeWidth={0.9}
      />
      <rect x={176} y={140} width={20} height={14} rx={2} className="fill-brass" />
      <rect x={180} y={144} width={8} height={5} className="fill-beige-100" />

      <g className="stroke-maroon-700" strokeLinecap="round">
        <line x1={150} y1={126} x2={326} y2={126} strokeWidth={2} />
        <line x1={160} y1={134} x2={326} y2={134} strokeWidth={1.6} />
        <path d={`M160 134 ${JIB_LATTICE.map((x, index) => `L ${x + 7} ${index % 2 === 0 ? 126 : 134}`).join(" ")}`} fill="none" strokeWidth={0.8} />
        <line x1={188} y1={126} x2={188} y2={104} strokeWidth={2} />
        <line x1={188} y1={104} x2={326} y2={126} strokeWidth={0.8} />
        <line x1={188} y1={104} x2={152} y2={126} strokeWidth={0.8} />
      </g>
      <rect x={146} y={124} width={18} height={14} className="fill-maroon-800" />

      <g transform="translate(206 134)">
        <g className="ms-pivot ms-trolley">
          <rect x={-6} y={0} width={12} height={5} className="fill-maroon-800" />
          <g transform="translate(0 5)">
            <rect x={-0.6} y={0} width={1.2} height={100} className="ms-pivot ms-cable fill-maroon-700" />
            <g className="ms-pivot ms-load">
              <path d="M-3 -5 L 0 0 L 3 -5" fill="none" className="stroke-maroon-800" strokeWidth={1.2} />
              <rect x={-9} y={0} width={18} height={13} className="fill-terracotta stroke-maroon-700" strokeWidth={0.8} />
              <line x1={-9} y1={6.5} x2={9} y2={6.5} className="stroke-maroon-700" strokeWidth={0.8} />
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

/** The bridge's windows, top-left corners in the ship's coordinates: brass by day, lit at night (see VoyageShip). */
export const SHIP_WINDOWS: ReadonlyArray<readonly [number, number]> = [
  [252, 268],
  [260, 268],
  [252, 278],
  [260, 278],
];
export const SHIP_WINDOW = { width: 5, height: 4 } as const;

/** The Bharath Finds cargo ship, drawn at its berth in the origin port's local coordinates (hull from x 244 to 418); VoyageShip rocks it on the swell. */
export function CargoShip() {
  return (
    <g>
      <g className="fill-beige-300">
        <circle cx={259} cy={240} r={5} className="ms-smoke" />
        <circle cx={262} cy={236} r={5} className="ms-smoke" style={animationDelay(-1.6)} />
        <circle cx={258} cy={238} r={5} className="ms-smoke" style={animationDelay(-3)} />
      </g>
      <rect x={254} y={246} width={11} height={16} className="fill-terracotta" />
      <rect x={254} y={250} width={11} height={3} className="fill-maroon-700" />
      <rect x={248} y={262} width={24} height={42} className="fill-beige-100 stroke-maroon-700" strokeWidth={0.8} />
      <g className="fill-brass">
        {SHIP_WINDOWS.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={SHIP_WINDOW.width} height={SHIP_WINDOW.height} />
        ))}
      </g>
      <g strokeWidth={0.6} className="stroke-maroon-700">
        <rect x={276} y={286} width={26} height={18} className="fill-terracotta" />
        <rect x={304} y={286} width={26} height={18} className="fill-brass" />
        <rect x={332} y={286} width={26} height={18} className="fill-beige-400" />
        <rect x={360} y={286} width={26} height={18} className="fill-maroon-500" />
        <rect x={290} y={268} width={26} height={18} className="fill-beige-400" />
        <rect x={318} y={268} width={26} height={18} className="fill-terracotta" />
        <rect x={346} y={268} width={26} height={18} className="fill-brass" />
      </g>
      <path d="M244 304 L 418 304 L 404 336 Q 330 348 260 336 Z" className="fill-maroon-700" />
      <path d="M256 330 Q 330 342 408 330" fill="none" className="stroke-terracotta" strokeWidth={3} />
      <text x={300} y={321} className="fill-beige-200 font-sans" fontSize={7} fontWeight={600} letterSpacing={1.4}>
        BHARATH FINDS
      </text>
    </g>
  );
}

/** Chapter 5 — dockside at dusk: branded crates and the crane loading the ship (drawn by VoyageShip, which sails it on). */
export function ShipScene() {
  return (
    <g>
      <rect x={34} y={338} width={92} height={4} className="fill-maroon-700" />
      <Crate x={38} y={298} width={42} height={40} stamped />
      <Crate x={82} y={308} width={34} height={30} />
      <Crate x={50} y={266} width={30} height={32} />
      <Pier />
      <Crane />
      <g className="ms-fly">
        <Bird x={300} y={196} />
        <Bird x={322} y={188} scale={0.75} flap={-0.3} />
      </g>
    </g>
  );
}
