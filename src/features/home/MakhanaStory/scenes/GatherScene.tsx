import { scatterPoints } from "../helper";
import { Bubbles, Seed } from "./primitives";

const NET_SEEDS = scatterPoints(7, { x: -76, y: 8, width: 16, height: 6 }, 31);

const DIVER_BUBBLES = [
  { x: 108, y: 432, r: 2.2, delay: 0 },
  { x: 112, y: 440, r: 1.5, delay: -1.2 },
  { x: 104, y: 438, r: 1.8, delay: -2.3 },
];

/** A harvester standing in the boat, pushing a bamboo pole. Feet at the local origin. */
function Harvester() {
  return (
    <g className="ms-pivot ms-lean">
      <line x1={-4} y1={-78} x2={69} y2={140} className="stroke-beige-500" strokeWidth={2.6} strokeLinecap="round" />
      <g className="stroke-beige-400" strokeWidth={1}>
        <line x1={6.4} y1={-50} x2={9.6} y2={-50} />
        <line x1={21} y1={-6} x2={24} y2={-6} />
      </g>
      <g className="stroke-maroon-800" strokeWidth={3} strokeLinecap="round">
        <line x1={-3} y1={0} x2={-2} y2={-14} />
        <line x1={4} y1={0} x2={3} y2={-14} />
      </g>
      <path d="M-9 -26 H 9 L 10 -11 H -10 Z" className="fill-beige-50 stroke-maroon-700" strokeWidth={0.7} />
      <path d="M-8 -26 L -7 -44 Q 0 -47 7 -44 L 8 -26 Z" className="fill-terracotta" />
      <line x1={-5} y1={-44} x2={7} y2={-29} className="stroke-brass" strokeWidth={2.2} strokeLinecap="round" />
      <circle cy={-51} r={5.6} className="fill-maroon-800" />
      <path d="M-5.8 -52 Q 0 -60 5.8 -52 Q 0 -55 -5.8 -52 Z" className="fill-beige-50" />
      <g fill="none" className="stroke-maroon-800" strokeWidth={2.8} strokeLinecap="round">
        <path d="M-6 -43 Q 1 -38 8 -42" />
        <path d="M6 -43 Q 12 -38 12 -30" />
      </g>
    </g>
  );
}

function Boat() {
  return (
    <g transform="translate(210 336)">
      <g className="ms-pivot ms-bob">
        <g transform="translate(20 -6)">
          <Harvester />
        </g>
        <path d="M-58 -16 L -56 -5 H -32 L -30 -16 Z" className="fill-brass" />
        <g className="stroke-beige-500" strokeWidth={0.8}>
          <line x1={-57} y1={-12} x2={-31} y2={-12} />
          <line x1={-56.5} y1={-8} x2={-31.5} y2={-8} />
        </g>
        <ellipse cx={-44} cy={-16} rx={14} ry={3} className="fill-beige-500" />
        <g className="fill-maroon-900">
          <circle cx={-50} cy={-16.5} r={1.4} />
          <circle cx={-45} cy={-15.5} r={1.4} />
          <circle cx={-39} cy={-16.6} r={1.4} />
          <circle cx={-43} cy={-17.4} r={1.2} />
        </g>
        <path d="M-84 -10 Q 0 4 84 -10 L 74 6 Q 0 18 -74 6 Z" className="fill-maroon-700" />
        <path d="M-80 -9 Q 0 2 80 -9" fill="none" className="stroke-maroon-500" strokeWidth={1.5} />
        <path d="M-76 -1 Q 0 10 76 -1" fill="none" className="stroke-brass" strokeWidth={0.8} opacity={0.7} />
      </g>
    </g>
  );
}

/** A diver sweeping seeds from the pond floor into a cone net (gaanja). Hips at the local origin. */
function Diver() {
  return (
    <g transform="translate(156 450) rotate(-14) scale(1.2)">
      <g className="ms-drift">
        <g className="ms-pivot ms-kick">
          <path d="M2 -3 L 18 -8 L 24 -6" fill="none" className="stroke-beige-200" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g className="ms-pivot ms-kick ms-kick-alt">
          <path d="M2 3 L 18 7 L 24 5" fill="none" className="stroke-beige-200" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <rect x={-26} y={-5} width={26} height={10} rx={5} className="fill-beige-200" />
        <rect x={-6} y={-5} width={10} height={10} rx={3} className="fill-terracotta" />
        <circle cx={-32} cy={-1} r={5.5} className="fill-beige-200" />
        <path d="M-36.5 -3.5 Q -32 -8 -27.5 -4.5" fill="none" className="stroke-terracotta" strokeWidth={1.6} strokeLinecap="round" />
        <g fill="none" className="stroke-beige-200" strokeWidth={2.6} strokeLinecap="round">
          <line x1={-22} y1={-3} x2={-46} y2={4} />
          <line x1={-20} y1={2} x2={-45} y2={9} />
        </g>
        <line x1={-46} y1={6} x2={-58} y2={9} className="stroke-beige-500" strokeWidth={2} strokeLinecap="round" />
        <path d="M-56 2 L -86 14 L -58 20 Z" className="fill-brass stroke-brass" fillOpacity={0.45} strokeWidth={0.8} />
        <g className="stroke-brass" strokeWidth={0.6} opacity={0.7}>
          <line x1={-62} y1={4} x2={-60} y2={19} />
          <line x1={-70} y1={7} x2={-66} y2={18} />
          <line x1={-78} y1={10} x2={-74} y2={16} />
        </g>
        {NET_SEEDS.map((p, index) => (
          <Seed key={index} x={p.x} y={p.y} light />
        ))}
      </g>
    </g>
  );
}

/** Chapter 2 — gathering: a boat above, a diver below on the pond floor. */
export function GatherScene() {
  return (
    <g>
      <Diver />
      <Bubbles items={DIVER_BUBBLES} />
      <g fill="none" className="stroke-maroon-400" strokeWidth={1.8} strokeLinecap="round" opacity={0.5}>
        <path d="M320 346 C 330 390 312 440 326 486" />
        <path d="M30 346 C 20 380 42 420 30 488" />
      </g>
      <Boat />
    </g>
  );
}
