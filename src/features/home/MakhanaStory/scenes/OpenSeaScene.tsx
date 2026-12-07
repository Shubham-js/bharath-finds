import { STAGE } from "../constant";
import { animationDelay, Bird } from "./primitives";

const Y = STAGE.surfaceY;

/** A red-and-white channel buoy, rocking on the swell. */
function Buoy({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} ${Y + 4})`}>
      <g className="ms-pivot ms-bob" style={animationDelay(-1.2)}>
        <path d="M-9 0 Q 0 6 9 0 L 6 -8 H -6 Z" className="fill-terracotta" />
        <rect x={-2} y={-30} width={4} height={22} className="fill-beige-100 stroke-maroon-700" strokeWidth={0.8} />
        <rect x={-2} y={-22} width={4} height={6} className="fill-terracotta" />
        <circle cy={-33} r={3} className="fill-brass" />
      </g>
    </g>
  );
}

/** A small fishing boat with a furled sail. */
function FishingBoat({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} ${Y + 2})`}>
      <g className="ms-pivot ms-bob" style={animationDelay(-2.4)}>
        <path d="M-34 -8 Q -30 4 -14 6 H 16 Q 32 4 36 -10 Z" className="fill-maroon-700" />
        <path d="M-32 -6 H 34" className="stroke-brass" strokeWidth={1.4} />
        <line x1={2} y1={-8} x2={2} y2={-58} className="stroke-maroon-800" strokeWidth={2} strokeLinecap="round" />
        <path d="M4 -54 Q 18 -34 6 -12 Z" className="fill-beige-300" />
        <line x1={2} y1={-56} x2={28} y2={-10} className="stroke-maroon-800" strokeWidth={0.8} />
      </g>
    </g>
  );
}

/** The open sea of the voyage: buoys, fishing boats and gulls slip past the ship, then channel buoys mark the way into the destination. */
export function OpenSeaScene() {
  return (
    <g>
      <Buoy x={2130} />
      <FishingBoat x={2420} />
      <Buoy x={2760} />
      <FishingBoat x={3080} />
      <Buoy x={3330} />
      <Buoy x={3500} />
      <g className="ms-fly" style={animationDelay(-3)}>
        <Bird x={2250} y={232} />
        <Bird x={2272} y={222} scale={0.75} flap={-0.3} />
      </g>
      <g className="ms-fly" style={animationDelay(-7)}>
        <Bird x={2880} y={210} scale={0.9} flap={-0.2} />
      </g>
      <g className="ms-fly" style={animationDelay(-5)}>
        <Bird x={3420} y={224} scale={0.85} />
        <Bird x={3440} y={214} scale={0.7} flap={-0.4} />
      </g>
    </g>
  );
}
