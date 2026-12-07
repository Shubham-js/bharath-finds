import { groupBy } from "@/utils/collection";

import { DESTINATION, SHORE, STAGE, WORLD } from "../constant";
import { Cull } from "../Cull";
import { buildWavePath, scatterPoints } from "../helper";
import { animationDelay, Seed } from "./primitives";

const Y = STAGE.surfaceY;
const WORLD_START = WORLD.start;
const WORLD_END = WORLD.end;
const SOIL_BOTTOM = STAGE.height + 20;
/** Each deeper soil band is a shade darker, so the section reads as layered earth. */
const STRATA_OPACITY = [0.35, 0.6, 0.85];

/** Where water meets land: the pond on the left, the harbour after the drying yards, and the destination quay across the sea. */
const POND_EDGE = SHORE.pond;
const HARBOUR_EDGE = SHORE.harbour;
const QUAY_EDGE = SHORE.quay;
const QUAY_Y = DESTINATION.groundY;
/** The destination's made ground: an asphalt deck over a gravel bed, with service pipes running beneath. */
const ROAD_DEPTH = 9;
const GRAVEL_DEPTH = 14;
const QUAY_WALL_WIDTH = 16;
const QUAY_WALL_JOINTS = [362, 388, 414, 440, 466, 492, 518];
/** Service duct banks under the road: a water main with a cable duct beside it. */
const DUCT_BANKS = [3990, 4380, 4770].map((x, index) => ({ x, y: 382 + (index % 2) * 18 }));

const STRATA = [392, 446, 508].map((y, index) =>
  buildWavePath({ from: WORLD_START, to: WORLD_END, y, amplitude: 3 + index, wavelength: 140 + index * 30 }),
);
const PEBBLES = scatterPoints(200, { x: WORLD_START, y: Y + 14, width: WORLD_END - WORLD_START, height: 190 }, 11);
const POND_BED_SEEDS = scatterPoints(60, { x: WORLD_START + 40, y: 494, width: 650 - WORLD_START, height: 12 }, 23);
const RIPPLES = scatterPoints(52, { x: WORLD_START, y: Y + 4, width: 740 - WORLD_START, height: 16 }, 5);
const HARBOUR_RIPPLES = scatterPoints(48, { x: HARBOUR_EDGE + 18, y: Y + 4, width: QUAY_EDGE - HARBOUR_EDGE - 50, height: 16 }, 9);

/** Ripples are culled a stretch of water at a time; a ripple is at most this long. */
const RIPPLE_STRETCH = STAGE.width;
const RIPPLE_MAX_LENGTH = 28;
const RIPPLE_STRETCHES = groupBy(
  [...RIPPLES, ...HARBOUR_RIPPLES].map((point, index) => ({ ...point, index })),
  ({ x }) => Math.floor(x / RIPPLE_STRETCH) * RIPPLE_STRETCH,
).map(([from, ripples]) => ({ from, ripples }));
const GRAVEL = scatterPoints(70, { x: QUAY_EDGE + QUAY_WALL_WIDTH, y: QUAY_Y + ROAD_DEPTH + 2, width: WORLD_END - QUAY_EDGE - QUAY_WALL_WIDTH, height: GRAVEL_DEPTH - 4 }, 31);

/** The destination's ground in section: quay wall and fender, paved deck with lane markings, gravel bed and service pipes. */
function DestinationGround() {
  return (
    <g>
      <rect x={QUAY_EDGE} y={QUAY_Y + ROAD_DEPTH} width={WORLD_END - QUAY_EDGE} height={GRAVEL_DEPTH} className="fill-beige-400" />
      <g className="fill-beige-500" opacity={0.8}>
        {GRAVEL.map((p, index) => (
          <circle key={index} cx={p.x} cy={p.y} r={1.3} />
        ))}
      </g>
      <rect x={QUAY_EDGE} y={QUAY_Y} width={WORLD_END - QUAY_EDGE} height={ROAD_DEPTH} className="fill-maroon-800" />
      <line x1={QUAY_EDGE} y1={QUAY_Y + 0.6} x2={WORLD_END} y2={QUAY_Y + 0.6} className="stroke-beige-400" strokeWidth={1.2} />
      <line
        x1={QUAY_EDGE + 30}
        y1={QUAY_Y + 4.5}
        x2={WORLD_END}
        y2={QUAY_Y + 4.5}
        className="stroke-beige-200"
        strokeWidth={1.2}
        strokeDasharray="14 12"
        opacity={0.7}
      />
      {DUCT_BANKS.map((bank) => (
        <g key={bank.x} className="stroke-beige-500" strokeWidth={1.2}>
          <circle cx={bank.x} cy={bank.y} r={6} className="fill-beige-200" />
          <circle cx={bank.x + 10} cy={bank.y + 2} r={3.4} className="fill-terracotta-light" />
          <circle cx={bank.x + 17} cy={bank.y + 3} r={2.6} className="fill-beige-200" />
        </g>
      ))}

      <rect x={QUAY_EDGE} y={QUAY_Y} width={QUAY_WALL_WIDTH} height={STAGE.height + 20 - QUAY_Y} className="fill-beige-200 stroke-maroon-700" strokeWidth={0.8} />
      <g className="stroke-beige-400" strokeWidth={0.8}>
        {QUAY_WALL_JOINTS.map((y, index) => (
          <g key={y}>
            <line x1={QUAY_EDGE} y1={y} x2={QUAY_EDGE + QUAY_WALL_WIDTH} y2={y} />
            <line x1={QUAY_EDGE + (index % 2 === 0 ? 6 : 11)} y1={y - 26} x2={QUAY_EDGE + (index % 2 === 0 ? 6 : 11)} y2={y} />
          </g>
        ))}
      </g>
      <rect x={QUAY_EDGE - 3} y={QUAY_Y - 3} width={QUAY_WALL_WIDTH + 6} height={5} rx={1} className="fill-beige-300 stroke-maroon-700" strokeWidth={0.6} />
      <rect x={QUAY_EDGE - 5} y={Y - 2} width={6} height={16} rx={2.5} className="fill-maroon-900" />
    </g>
  );
}
const TUFTS = scatterPoints(22, { x: POND_EDGE + 10, y: Y, width: HARBOUR_EDGE - POND_EDGE - 30, height: 0 }, 3);

/** Soil cross-section, the pond, the harbour and open sea, the destination quay, and the ground line, drawn once across the whole world. */
export function WorldBase() {
  return (
    <g>
      {/* Soil, seen in section */}
      <rect x={WORLD_START} y={Y} width={WORLD_END - WORLD_START} height={STAGE.height - Y + 20} className="fill-beige-300" />
      <g className="fill-beige-400">
        {STRATA.map((d, index) => (
          <path key={d} d={`${d} V ${SOIL_BOTTOM} H ${WORLD_START} Z`} opacity={STRATA_OPACITY[index]} />
        ))}
      </g>
      <g fill="none" className="stroke-beige-400" strokeWidth={1.4}>
        {STRATA.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g className="fill-beige-500" opacity={0.45}>
        {PEBBLES.map((p, index) => (
          <ellipse key={index} cx={p.x} cy={p.y} rx={2.6} ry={1.6} />
        ))}
      </g>

      {/* The pond: water in section, with seeds resting on its bed */}
      <path
        d={`M${WORLD_START} ${Y} H ${POND_EDGE} C 758 392 738 440 700 470 C 664 498 596 512 480 516 H ${WORLD_START} Z`}
        fill="url(#ms-water)"
      />
      <path
        d={`M${WORLD_START} 494 C -900 500 -500 486 -200 494 S 80 488 200 496 C 260 498 300 496 330 494 C 460 488 600 498 690 476 C 662 500 596 512 480 516 H ${WORLD_START} Z`}
        className="fill-maroon-950"
        opacity={0.7}
      />
      {POND_BED_SEEDS.map((p, index) => (
        <Seed key={index} x={p.x} y={p.y} light />
      ))}

      {/* The harbour */}
      <path d={`M${HARBOUR_EDGE} ${Y} H ${QUAY_EDGE} V ${STAGE.height + 20} H ${HARBOUR_EDGE} Z`} fill="url(#ms-water)" />
      <path
        d={`M${HARBOUR_EDGE} 524 C 1850 516 1950 528 2060 520 S 2600 516 3000 522 S 3500 514 ${QUAY_EDGE} 520 V ${STAGE.height + 20} H ${HARBOUR_EDGE} Z`}
        className="fill-maroon-950"
        opacity={0.7}
      />

      {/* Surfaces */}
      <rect x={POND_EDGE} y={Y} width={HARBOUR_EDGE - POND_EDGE} height={6} className="fill-beige-400" />
      <line x1={POND_EDGE} y1={Y} x2={HARBOUR_EDGE} y2={Y} className="stroke-maroon-700" strokeWidth={1.2} />
      <g className="fill-maroon-400">
        <rect x={WORLD_START} y={Y - 1} width={POND_EDGE - WORLD_START} height={2.4} opacity={0.8} />
        <rect x={HARBOUR_EDGE} y={Y - 1} width={QUAY_EDGE - HARBOUR_EDGE} height={2.4} opacity={0.8} />
      </g>
      <g className="stroke-beige-100" strokeWidth={1.2} strokeLinecap="round">
        {RIPPLE_STRETCHES.map(({ from, ripples }) => (
          <Cull key={from} from={from} to={from + RIPPLE_STRETCH + RIPPLE_MAX_LENGTH}>
            {ripples.map(({ x, y, index }) => (
              <line
                key={index}
                x1={x}
                y1={y}
                x2={x + 10 + (index % 4) * 6}
                y2={y}
                className="ms-ripple"
                style={animationDelay(-(index % 7) * 0.6)}
              />
            ))}
          </Cull>
        ))}
      </g>
      <g fill="none" className="stroke-maroon-500" strokeWidth={1.3} strokeLinecap="round">
        {TUFTS.map((p) => (
          <path key={p.x} d={`M${p.x} ${Y} l -3 -7 M${p.x} ${Y} l 0 -9 M${p.x} ${Y} l 4 -6`} />
        ))}
      </g>
      <g fill="none" className="stroke-beige-500" strokeWidth={0.9} strokeLinecap="round" opacity={0.7}>
        {TUFTS.map((p) => (
          <path key={p.x} d={`M${p.x} ${Y + 6} q -4 7 -2 15 M${p.x} ${Y + 6} q 1 5 0 9 M${p.x} ${Y + 6} q 4 4 6 10`} />
        ))}
      </g>

      <DestinationGround />
    </g>
  );
}
