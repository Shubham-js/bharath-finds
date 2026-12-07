import { animationDelay, Bubbles, LilyPad, SeedPod } from "./primitives";

const OUTER_PETALS = [-46, -23, 0, 23, 46];
const INNER_PETALS = [-30, -10, 10, 30];

const BUBBLES = [
  { x: 112, y: 470, r: 2.4, delay: 0 },
  { x: 120, y: 486, r: 1.6, delay: -1.6 },
  { x: 214, y: 480, r: 2, delay: -0.8 },
  { x: 300, y: 488, r: 2.6, delay: -2.6 },
  { x: 312, y: 476, r: 1.5, delay: -3.4 },
  { x: 54, y: 482, r: 1.8, delay: -2 },
];

/** The flower of the prickly water lily on its spiny stalk; sways from the base at (x, y). */
function WaterLily({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="ms-pivot ms-sway">
        <path d="M0 2 C -2 -14 2 -30 0 -44" fill="none" className="stroke-maroon-600" strokeWidth={2.6} strokeLinecap="round" />
        <g className="stroke-maroon-600" strokeWidth={1}>
          <line x1={-1} y1={-12} x2={-4.5} y2={-14} />
          <line x1={1} y1={-22} x2={4.5} y2={-24} />
          <line x1={-1} y1={-32} x2={-4.5} y2={-34} />
        </g>
        <g transform="translate(0 -46)">
          <path d="M0 2 C -8 0 -17 -4 -22 -13 C -13 -11 -6 -7 0 2 Z" className="fill-maroon-500" />
          <path d="M0 2 C 8 0 17 -4 22 -13 C 13 -11 6 -7 0 2 Z" className="fill-maroon-500" />
          <g className="ms-pivot ms-breathe">
            {OUTER_PETALS.map((angle) => (
              <path
                key={angle}
                d="M0 0 C -6.5 -8 -6.5 -21 0 -30 C 6.5 -21 6.5 -8 0 0 Z"
                transform={`rotate(${angle})`}
                className="fill-terracotta"
              />
            ))}
            {INNER_PETALS.map((angle) => (
              <path
                key={angle}
                d="M0 0 C -4.5 -6 -4.5 -16 0 -22 C 4.5 -16 4.5 -6 0 0 Z"
                transform={`rotate(${angle})`}
                className="fill-terracotta-light"
              />
            ))}
            <circle cy={-7} r={4.4} className="fill-brass" />
            <g className="fill-maroon-700">
              <circle cx={-2} cy={-8} r={0.8} />
              <circle cx={1.6} cy={-6} r={0.8} />
              <circle cx={0.4} cy={-9.6} r={0.7} />
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

function LilyBud({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="ms-pivot ms-sway" style={animationDelay(-2)}>
        <path d="M0 0 C 1 -10 -1 -20 0 -30" fill="none" className="stroke-maroon-600" strokeWidth={2.2} strokeLinecap="round" />
        <g transform="translate(0 -30)">
          <path d="M0 0 C -6 -7 -6 -18 0 -26 C 6 -18 6 -7 0 0 Z" className="fill-terracotta" />
          <path d="M0 0 C -7 -4 -8 -12 -5 -18 C -3 -10 -1 -5 0 0 Z" className="fill-maroon-500" />
          <path d="M0 0 C 7 -4 8 -12 5 -18 C 3 -10 1 -5 0 0 Z" className="fill-maroon-500" />
        </g>
      </g>
    </g>
  );
}

/** Chapter 1 — the pond: leaves and flowers above, stems and spiny fruit below. */
export function BloomScene() {
  return (
    <g>
      <g fill="none" className="stroke-maroon-400" strokeWidth={2} strokeLinecap="round" opacity={0.55}>
        <path d="M95 352 C 84 392 112 432 98 492" />
        <path d="M150 352 C 160 384 138 410 150 440" />
        <path d="M262 354 C 272 398 248 440 262 494" />
        <path d="M352 344 C 360 380 344 420 356 494" />
      </g>
      <SeedPod x={124} y={428} r={10} stem={[103, 420]} />
      <SeedPod x={238} y={460} r={8} stem={[256, 450]} />
      <SeedPod x={334} y={416} r={7} stem={[352, 404]} />
      <Bubbles items={BUBBLES} />

      <LilyPad cx={352} cy={337} rx={30} ry={5} />
      <LilyPad cx={262} cy={345} rx={58} ry={9} />
      <LilyBud x={276} y={342} />
      <LilyPad cx={95} cy={343} rx={84} ry={12.5} />
      <WaterLily x={150} y={338} />
    </g>
  );
}
