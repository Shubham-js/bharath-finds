import { scatterPoints } from "../helper";
import { animationDelay, Seed } from "./primitives";

/** Seeds spread across the woven top of the charpai (a trapezoid seen from slightly above). */
const COT_SEEDS = scatterPoints(64, { x: 0, y: 0, width: 1, height: 1 }, 41).map(({ x, y }) => {
  const top = { left: 74, right: 288, y: 299.5 };
  const bottom = { left: 60, right: 302, y: 311 };
  const rowY = top.y + y * (bottom.y - top.y);
  const left = top.left + (bottom.left - top.left) * y;
  const right = top.right + (bottom.right - top.right) * y;
  return { x: Math.round((left + x * (right - left)) * 10) / 10, y: Math.round(rowY * 10) / 10 };
});

const WEAVE_ROWS = [301.5, 304.5, 307.5, 310.5];
const WEAVE_COLUMNS = Array.from({ length: 11 }, (_, index) => index);
const SHIMMER = [118, 180, 244];

function Sack({ x, scale = 1 }: { x: number; scale?: number }) {
  return (
    <g transform={`translate(${x} 340) scale(${scale})`}>
      <path d="M0 0 L 2 -30 Q 3 -38 12 -38 L 22 -38 Q 31 -38 32 -30 L 34 0 Z" className="fill-beige-400 stroke-beige-500" strokeWidth={0.8} />
      <path d="M10 -38 Q 17 -47 24 -38" className="fill-beige-400 stroke-beige-500" strokeWidth={0.8} />
      <line x1={13} y1={-39} x2={21} y2={-39} className="stroke-maroon-700" strokeWidth={1.4} />
      <line x1={4} y1={-11} x2={31} y2={-11} className="stroke-maroon-500" strokeWidth={0.8} strokeDasharray="2 2" />
    </g>
  );
}

function Charpai() {
  return (
    <g>
      <g className="fill-maroon-700">
        <rect x={76} y={300} width={5} height={34} rx={2} />
        <rect x={282} y={300} width={5} height={34} rx={2} />
      </g>
      <path d="M72 298 L 290 298 L 306 312 L 56 312 Z" className="fill-beige-400" />
      <g className="stroke-beige-500" strokeWidth={0.7}>
        {WEAVE_ROWS.map((y) => {
          const t = (y - 298) / 14;
          return <line key={y} x1={72 - 16 * t} y1={y} x2={290 + 16 * t} y2={y} />;
        })}
        {WEAVE_COLUMNS.map((index) => (
          <line key={index} x1={72 + index * 21.8} y1={298} x2={56 + index * 25} y2={312} />
        ))}
      </g>
      {COT_SEEDS.map((p, index) => (
        <Seed key={index} x={p.x} y={p.y} />
      ))}
      <g className="stroke-maroon-700" strokeWidth={2} strokeLinecap="round">
        <line x1={72} y1={298} x2={290} y2={298} />
        <line x1={72} y1={298} x2={56} y2={312} />
        <line x1={290} y1={298} x2={306} y2={312} />
      </g>
      <rect x={52} y={311} width={258} height={5} rx={2} className="fill-maroon-700" />
      <g className="fill-maroon-700">
        <rect x={55} y={315} width={6} height={25} rx={2} />
        <rect x={301} y={315} width={6} height={25} rx={2} />
        <ellipse cx={58} cy={326} rx={4.4} ry={3} />
        <ellipse cx={304} cy={326} rx={4.4} ry={3} />
      </g>
    </g>
  );
}

/** A woman winnowing with a soop: the fan tosses seeds, chaff drifts away. Feet at the local origin. */
function Winnower() {
  return (
    <g transform="translate(340 340)">
      <path d="M-10 0 L 10 0 L 7 -34 L -7 -34 Z" className="fill-terracotta" />
      <line x1={-10} y1={-1.2} x2={10} y2={-1.2} className="stroke-brass" strokeWidth={2.2} />
      <path d="M-7 -34 L -6 -50 Q 0 -53 6 -50 L 7 -34 Z" className="fill-maroon-500" />
      <path d="M4 -51 L 8 -48 L -5 -30 L -9 -33 Z" className="fill-terracotta-light" />
      <circle cy={-57} r={5.6} className="fill-maroon-800" />
      <circle cx={-4.6} cy={-59} r={2.8} className="fill-maroon-900" />
      <path d="M-6 -56 Q -4 -64 4 -63 Q -2 -61 -3 -54 Z" className="fill-terracotta-light" />
      <g fill="none" className="stroke-maroon-800" strokeWidth={2.6} strokeLinecap="round">
        <path d="M-5 -49 Q -12 -44 -20 -46" />
        <path d="M5 -49 Q -6 -40 -20 -40" />
      </g>
      <g transform="translate(-22 -44)">
        <g className="ms-pivot ms-winnow">
          <path d="M0 -6 L -27 -9 Q -33 0 -27 8 L 0 6 Q 3 0 0 -6 Z" className="fill-brass" />
          <g className="stroke-beige-500" strokeWidth={0.7}>
            <line x1={-2} y1={-3} x2={-28} y2={-5} />
            <line x1={-2} y1={1} x2={-30} y2={1} />
            <line x1={-2} y1={4} x2={-28} y2={6} />
          </g>
          <path d="M0 -6 L -27 -9" className="stroke-maroon-700" strokeWidth={1.4} />
          <g className="fill-maroon-900">
            <ellipse cx={-9} cy={-10} rx={2.2} ry={1.6} className="ms-hop" />
            <ellipse cx={-15} cy={-12} rx={2.2} ry={1.6} className="ms-hop" style={animationDelay(-0.2)} />
            <ellipse cx={-21} cy={-10} rx={2.2} ry={1.6} className="ms-hop" style={animationDelay(-0.35)} />
          </g>
        </g>
      </g>
    </g>
  );
}

/** Chapter 3 — sun-drying on a woven cot, winnowing beside it. */
export function DryScene() {
  return (
    <g>
      <Sack x={30} scale={0.85} />
      <Sack x={10} />
      <Charpai />
      <g fill="none" className="stroke-brass" strokeWidth={2.4} strokeOpacity={0.45} strokeLinecap="round">
        {SHIMMER.map((x, index) => (
          <path
            key={x}
            d={`M${x} 292 C ${x + 4} 286 ${x - 4} 280 ${x} 274 C ${x + 4} 268 ${x - 4} 262 ${x} 256`}
            className="ms-shimmer"
            style={animationDelay(-index * 0.8)}
          />
        ))}
      </g>
      <Winnower />
    </g>
  );
}
