import { scatterPoints } from "../helper";
import { animationDelay, Burst, Flame, Pearl } from "./primitives";

const KADHAI_SEEDS = scatterPoints(26, { x: 84, y: 287, width: 72, height: 5 }, 17);
const THATCH = Array.from({ length: 24 }, (_, index) => 38 + index * 8);
const FRINGE = Array.from({ length: 29 }, (_, index) => 12 + index * 8);
const BASKET_PILE: Array<[number, number, number]> = [
  [-10, -17, 4.6],
  [0, -19, 5],
  [10, -17, 4.6],
  [-5, -23, 4.6],
  [5, -24, 4.8],
  [0, -29, 4.4],
];

function Shed() {
  return (
    <g>
      <g className="fill-maroon-700">
        <rect x={28} y={196} width={4} height={144} />
        <rect x={226} y={196} width={4} height={144} />
      </g>
      <path d="M12 206 L 246 206 L 226 176 L 32 176 Z" className="fill-beige-400" />
      <g className="stroke-beige-500" strokeWidth={0.8}>
        {THATCH.map((x) => (
          <line key={x} x1={x} y1={178} x2={x - 5} y2={205} />
        ))}
      </g>
      <path
        d={`M12 206 ${FRINGE.map(() => "l 4 7 l 4 -7").join(" ")} Z`}
        className="fill-beige-400"
      />
      <line x1={32} y1={176} x2={226} y2={176} className="stroke-brass" strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
}

function Chulha() {
  return (
    <g>
      <circle cx={120} cy={330} r={34} className="ms-glow fill-brass" />
      <path d="M68 340 L 74 300 Q 120 284 166 300 L 172 340 Z" className="fill-terracotta" />
      <path d="M140 292 Q 160 296 166 300 L 172 340 H 150 Z" className="fill-maroon-700" opacity={0.18} />
      <path d="M80 302 Q 120 290 160 302" fill="none" className="stroke-terracotta-light" strokeWidth={1.2} opacity={0.7} />
      <path d="M100 340 V 322 Q 120 304 140 322 V 340 Z" className="fill-maroon-950" />
      <g transform="translate(120 340)">
        <Flame scale={1} className="fill-terracotta-light" />
        <g transform="translate(-2 0)">
          <Flame scale={0.72} className="fill-brass" flicker={-0.3} />
        </g>
        <Flame scale={0.4} className="fill-beige-50" flicker={-0.5} />
      </g>
      <g className="stroke-maroon-800" strokeWidth={2.4} strokeLinecap="round">
        <line x1={104} y1={339} x2={90} y2={344} />
        <line x1={136} y1={339} x2={152} y2={345} />
      </g>
    </g>
  );
}

function Kadhai() {
  return (
    <g>
      <path d="M74 291 Q 120 322 166 291 Z" className="fill-maroon-950" />
      <ellipse cx={120} cy={290} rx={46} ry={5.5} className="fill-maroon-800 stroke-maroon-950" strokeWidth={1} />
      <g className="fill-beige-500">
        {KADHAI_SEEDS.map((p, index) => (
          <ellipse key={index} cx={p.x} cy={p.y} rx={1.8} ry={1.2} />
        ))}
      </g>
      <g fill="none" className="stroke-maroon-950" strokeWidth={2.2}>
        <path d="M74 290 q -8 -2 -8 4 q 0 5 8 3" />
        <path d="M166 290 q 8 -2 8 4 q 0 5 -8 3" />
      </g>
      <g transform="translate(128 289)">
        <g className="ms-pivot ms-stir">
          <line x1={0} y1={0} x2={26} y2={-48} className="stroke-beige-500" strokeWidth={3.2} strokeLinecap="round" />
          <circle cx={27} cy={-50} r={2.4} className="fill-beige-500" />
        </g>
      </g>
      <g className="fill-beige-300">
        <circle cx={110} cy={278} r={6} className="ms-smoke" />
        <circle cx={124} cy={272} r={6} className="ms-smoke" style={animationDelay(-1.4)} />
        <circle cx={136} cy={280} r={6} className="ms-smoke" style={animationDelay(-2.8)} />
      </g>
    </g>
  );
}

/**
 * The popper's bench, seed and figure are drawn at the scale of the rest of the scene, then grown and drawn in
 * a little from the right edge (about the bench's foot) so he reads at phone size and stays whole on a narrow screen.
 */
const POPPER_TRANSFORM = "translate(-14 0) translate(286 339) scale(1.2) translate(-286 -339)";

/** The popping station: a kneeling man strikes each roasted seed; it bursts and hops into the basket. */
function PoppingStation() {
  return (
    <g>
      <g transform="translate(248 336)">
        <path d="M-18 0 L -16 -14 H 16 L 18 0 Z" className="fill-brass" />
        <g className="stroke-beige-500" strokeWidth={0.8}>
          <line x1={-17} y1={-9} x2={17} y2={-9} />
          <line x1={-17.5} y1={-4} x2={17.5} y2={-4} />
        </g>
        {BASKET_PILE.map(([x, y, r], index) => (
          <g key={index} transform={`translate(${x} ${y})`}>
            <Pearl r={r} />
          </g>
        ))}
        <ellipse cy={-14} rx={17} ry={3.4} fill="none" className="stroke-beige-500" strokeWidth={1.2} />
      </g>

      <g transform={POPPER_TRANSFORM}>
        <rect x={286} y={332} width={64} height={7} rx={2} className="fill-beige-500" />
        <path d="M292 335 H 344" className="stroke-beige-400" strokeWidth={0.8} />

        <ellipse cx={312} cy={330} rx={3.2} ry={2.4} className="ms-seed fill-maroon-900" />
        <g transform="translate(312 325)">
          <g className="ms-pivot ms-burst">
            <Burst r={8} length={5} />
          </g>
          <g className="ms-pivot ms-pearl">
            <Pearl r={5.2} />
          </g>
        </g>

        {/* Popper, kneeling on his heels, facing left */}
        <path d="M362 322 L 346 338 L 372 338" fill="none" className="stroke-maroon-800" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M354 316 L 368 318 L 366 330 L 348 340 L 342 336 Z" className="fill-beige-50 stroke-maroon-700" strokeWidth={0.7} />
        <path d="M354 318 L 349 297 Q 355 293 361 296 L 368 318 Z" className="fill-beige-300 stroke-maroon-700" strokeWidth={0.7} />
        <line x1={351} y1={297} x2={366} y2={314} className="stroke-terracotta" strokeWidth={2.4} strokeLinecap="round" />
        <circle cx={352} cy={287} r={5.8} className="fill-maroon-800" />
        <path d="M346.2 286 Q 352 278 357.8 286 Q 352 283 346.2 286 Z" className="fill-terracotta" />
        <path d="M360 300 Q 356 312 350 320" fill="none" className="stroke-maroon-800" strokeWidth={2.8} strokeLinecap="round" />
        <g transform="translate(352 299)">
          <g className="ms-pivot ms-strike">
            <path d="M0 0 Q -10 8 -20 12" fill="none" className="stroke-maroon-800" strokeWidth={2.8} strokeLinecap="round" />
            <line x1={-20} y1={12} x2={-36} y2={22} className="stroke-beige-500" strokeWidth={2.4} strokeLinecap="round" />
            <rect x={-45} y={21} width={12} height={8} rx={2} className="fill-maroon-700" />
          </g>
        </g>
      </g>
    </g>
  );
}

/** Chapter 4 — roasting in the iron kadhai, then popping by hand. */
export function PopScene() {
  return (
    <g>
      <Shed />
      <Chulha />
      <Kadhai />
      <PoppingStation />
    </g>
  );
}
