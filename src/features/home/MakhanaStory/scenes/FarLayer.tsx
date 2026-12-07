import { motion, useTransform, type MotionValue } from "motion/react";

import { FAR_WORLD, NIGHT, STAGE } from "../constant";
import { Cull } from "../Cull";
import { Bird, Cloud, Palm, Tree } from "./primitives";

const BASE = STAGE.surfaceY;

type CloudSpec = { x: number; y: number; scale?: number; drift?: number };

/** High cloud, only seen on tall screens. */
const HIGH_CLOUDS: CloudSpec[] = [
  { x: -760, y: -120, scale: 1.2, drift: -3 },
  { x: -300, y: -60, scale: 0.9, drift: -7 },
  { x: 110, y: -150, scale: 1.3, drift: -1 },
  { x: 380, y: -30, scale: 0.8, drift: -5 },
  { x: 700, y: -110, scale: 1.1, drift: -9 },
  { x: 1120, y: -50, scale: 1, drift: -4 },
  { x: 1500, y: -140, scale: 1.2, drift: -6 },
  { x: 1880, y: -110, scale: 1.1, drift: -2 },
  { x: 2240, y: -60, scale: 0.9, drift: -8 },
];

/**
 * Mid-sky clouds. Their tops stay below y ≈ 112, so on landscape screens (where the view
 * starts at y = 46) none drifts behind the header's navigation, down to ~700px tall.
 */
const MID_CLOUDS: CloudSpec[] = [
  { x: -880, y: 146, scale: 0.85, drift: -5 },
  { x: -620, y: 152, drift: -2 },
  { x: -380, y: 162, scale: 0.75, drift: -9 },
  { x: 40, y: 150, scale: 0.9 },
  { x: 230, y: 145, drift: -4 },
  { x: 420, y: 164, scale: 0.8, drift: -8 },
  { x: 640, y: 148, scale: 1.05, drift: -2 },
  { x: 860, y: 160, scale: 0.85, drift: -6 },
  { x: 1060, y: 150, scale: 1.1, drift: -1 },
  { x: 1290, y: 166, scale: 0.8, drift: -7 },
  { x: 1500, y: 146, drift: -4 },
  { x: 1730, y: 158, scale: 0.9, drift: -8 },
  { x: 1960, y: 150, scale: 1.05, drift: -3 },
  { x: 2180, y: 162, scale: 0.85, drift: -6 },
  { x: 2380, y: 148, drift: -1 },
];

/** A cloud is 66 wide before scaling, and drifts up to 12 either way. */
const CLOUD_WIDTH = 66;
const CLOUD_DRIFT = 12;

/** A cloud, culled while it is off screen. */
function CulledCloud(cloud: CloudSpec) {
  const scale = cloud.scale ?? 1;
  return (
    <Cull from={cloud.x - CLOUD_DRIFT} to={cloud.x + CLOUD_WIDTH * scale + CLOUD_DRIFT}>
      <Cloud {...cloud} />
    </Cull>
  );
}

/** A Bihar-style temple spire (shikhara) with its kalash finial. */
function Temple({ x }: { x: number }) {
  return (
    <g className="fill-beige-300">
      <rect x={x - 16} y={BASE - 20} width={32} height={20} />
      <path d={`M${x - 13} ${BASE - 20} C ${x - 12} ${BASE - 50} ${x - 6} ${BASE - 66} ${x} ${BASE - 74} C ${x + 6} ${BASE - 66} ${x + 12} ${BASE - 50} ${x + 13} ${BASE - 20} Z`} />
      <circle cx={x} cy={BASE - 77} r={3.2} />
      <line x1={x} y1={BASE - 80} x2={x} y2={BASE - 90} className="stroke-beige-400" strokeWidth={1.2} />
      <path d={`M${x} ${BASE - 90} l 7 2.5 l -7 2.5 Z`} className="fill-terracotta" opacity={0.55} />
    </g>
  );
}

function Hut({ x, scale = 1 }: { x: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${BASE}) scale(${scale})`} className="fill-beige-300">
      <rect x={-14} y={-16} width={28} height={16} />
      <path d="M-20 -15 L 0 -32 L 20 -15 Z" className="fill-beige-400" />
      <rect x={-3} y={-10} width={6} height={10} className="fill-beige-400" />
    </g>
  );
}

function Lighthouse({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x - 7} ${BASE} L ${x - 4} ${BASE - 58} H ${x + 4} L ${x + 7} ${BASE} Z`} className="fill-beige-300" />
      <g className="fill-beige-400">
        <rect x={x - 5.6} y={BASE - 40} width={11.2} height={6} />
        <rect x={x - 6.4} y={BASE - 18} width={12.8} height={6} />
      </g>
      <rect x={x - 5} y={BASE - 66} width={10} height={8} className="fill-brass" opacity={0.7} />
      <path d={`M${x - 6} ${BASE - 66} L ${x} ${BASE - 73} L ${x + 6} ${BASE - 66} Z`} className="fill-beige-400" />
    </g>
  );
}

function DistantShip({ x }: { x: number }) {
  return (
    <g className="fill-beige-300">
      <path d={`M${x} ${BASE - 2} H ${x + 40} L ${x + 34} ${BASE + 2} H ${x + 4} Z`} />
      <rect x={x + 8} y={BASE - 9} width={20} height={7} />
      <rect x={x + 12} y={BASE - 15} width={6} height={6} />
    </g>
  );
}

/** A small sail on the open sea. */
function Sailboat({ x }: { x: number }) {
  return (
    <g className="fill-beige-300">
      <path d={`M${x - 12} ${BASE - 2} H ${x + 12} L ${x + 8} ${BASE + 1} H ${x - 8} Z`} />
      <path d={`M${x} ${BASE - 3} V ${BASE - 26} L ${x + 11} ${BASE - 5} Z`} />
      <path d={`M${x - 1.5} ${BASE - 6} V ${BASE - 20} L ${x - 9} ${BASE - 6} Z`} className="fill-beige-400" />
    </g>
  );
}

/** A low island on the horizon with a couple of palms. */
function Island({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x - 46} ${BASE} Q ${x - 18} ${BASE - 16} ${x + 6} ${BASE - 12} Q ${x + 30} ${BASE - 9} ${x + 44} ${BASE} Z`} className="fill-beige-300" />
      <Palm x={x - 8} base={BASE - 13} height={26} />
      <Palm x={x + 10} base={BASE - 10} height={20} />
    </g>
  );
}

/** An offshore or hilltop wind turbine; its rotor turns slowly. */
function Turbine({ x, base, height, blade }: { x: number; base: number; height: number; blade: number }) {
  return (
    <g>
      <path d={`M${x - 1.6} ${base} L ${x - 0.6} ${base - height} H ${x + 0.6} L ${x + 1.6} ${base} Z`} className="fill-beige-300" />
      <g transform={`translate(${x} ${base - height})`}>
        <g className="ms-pivot ms-turbine fill-beige-300">
          {[0, 120, 240].map((angle) => (
            <path key={angle} d={`M0 0 L -1.6 ${-blade * 0.3} L 0 ${-blade} L 1.4 ${-blade * 0.3} Z`} transform={`rotate(${angle})`} />
          ))}
        </g>
        <circle r={1.8} className="fill-beige-400" />
      </g>
    </g>
  );
}

/** A far-off container crane at the destination's terminal. */
function TerminalCrane({ x }: { x: number }) {
  return (
    <g className="fill-beige-400">
      <rect x={x} y={BASE - 34} width={2} height={34} />
      <rect x={x + 14} y={BASE - 34} width={2} height={34} />
      <rect x={x - 16} y={BASE - 38} width={42} height={3} />
      <path d={`M${x + 4} ${BASE - 38} L ${x + 8} ${BASE - 50} L ${x + 12} ${BASE - 38} Z`} />
    </g>
  );
}

/** A civic clock tower, the tallest old building on the destination's skyline. */
function ClockTower({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 7} y={BASE - 70} width={14} height={70} className="fill-beige-300" />
      <rect x={x - 5} y={BASE - 88} width={10} height={18} className="fill-beige-300" />
      <path d={`M${x - 6} ${BASE - 88} L ${x} ${BASE - 104} L ${x + 6} ${BASE - 88} Z`} className="fill-beige-400" />
      <line x1={x} y1={BASE - 104} x2={x} y2={BASE - 110} className="stroke-beige-400" strokeWidth={1} />
      <circle cx={x} cy={BASE - 80} r={3.8} className="fill-beige-50 stroke-beige-400" strokeWidth={0.8} />
      <path d={`M${x} ${BASE - 82.6} V ${BASE - 80} H ${x + 2}`} fill="none" className="stroke-maroon-700" strokeWidth={0.7} />
      <g className="stroke-beige-200" strokeWidth={1.4} strokeDasharray="2 4">
        <line x1={x - 3} y1={BASE - 6} x2={x - 3} y2={BASE - 64} />
        <line x1={x + 3} y1={BASE - 6} x2={x + 3} y2={BASE - 64} />
      </g>
    </g>
  );
}

/** Tower silhouettes of the destination's skyline: [left x, width, height, roof]. */
type TowerSpec = [number, number, number, "flat" | "stepped" | "mast" | "slant"];

/** A modern tower on the skyline, with a hint of window bands on the wider ones. */
function Tower({ spec: [x, width, height, roof], className }: { spec: TowerSpec; className: string }) {
  const top = BASE - height;
  return (
    <g className={className}>
      {roof === "slant" ? (
        <path d={`M${x} ${BASE} V ${top + 9} L ${x + width} ${top} V ${BASE} Z`} />
      ) : (
        <rect x={x} y={top} width={width} height={height} />
      )}
      {roof === "stepped" ? <rect x={x + width * 0.2} y={top - height * 0.14} width={width * 0.6} height={height * 0.14} /> : null}
      {roof === "mast" ? (
        <g>
          <line x1={x + width / 2} y1={top} x2={x + width / 2} y2={top - 14} className="stroke-beige-400" strokeWidth={1} />
          <circle cx={x + width / 2} cy={top - 14} r={1.4} className="ms-blink fill-terracotta" />
        </g>
      ) : null}
      {width >= 16 ? (
        <g className="stroke-beige-100" strokeWidth={1.3} strokeDasharray="2 3" opacity={0.75}>
          <line x1={x + width * 0.33} y1={BASE - 4} x2={x + width * 0.33} y2={top + 12} />
          <line x1={x + width * 0.67} y1={BASE - 4} x2={x + width * 0.67} y2={top + 12} />
        </g>
      ) : null}
    </g>
  );
}

const BACK_TOWERS: TowerSpec[] = [
  [1404, 22, 70, "flat"],
  [1452, 18, 96, "flat"],
  [1500, 26, 64, "flat"],
  [1574, 20, 116, "flat"],
  [1640, 24, 84, "flat"],
  [1712, 18, 124, "flat"],
  [1764, 28, 76, "flat"],
  [1840, 20, 102, "flat"],
  [1900, 24, 68, "flat"],
  [1966, 18, 88, "flat"],
  [2020, 26, 60, "flat"],
  [2330, 24, 72, "flat"],
  [2376, 20, 58, "flat"],
];

const FRONT_TOWERS: TowerSpec[] = [
  [1392, 14, 30, "flat"],
  [1420, 18, 46, "stepped"],
  [1440, 12, 60, "mast"],
  [1476, 22, 38, "flat"],
  [1528, 16, 52, "slant"],
  [1552, 20, 42, "flat"],
  [1634, 16, 34, "flat"],
  [1652, 22, 64, "stepped"],
  [1680, 14, 48, "mast"],
  [1700, 18, 36, "flat"],
  [1736, 24, 74, "slant"],
  [1766, 16, 44, "flat"],
  [1790, 20, 58, "stepped"],
  [1818, 14, 40, "mast"],
  [1860, 22, 50, "flat"],
  [1888, 16, 66, "slant"],
  [1912, 20, 38, "flat"],
  [1940, 14, 54, "mast"],
  [1986, 22, 42, "stepped"],
  [2014, 16, 30, "flat"],
  [2040, 18, 36, "flat"],
  [2306, 18, 32, "flat"],
  [2350, 22, 44, "stepped"],
  [2386, 16, 30, "flat"],
];

/** Where the destination's shore begins on the horizon. */
const DESTINATION_SHORE = 1328;

/** Crown heights of the distant canopy west of the ponds, one bump per CANOPY_STEP units. */
const CANOPY_WEST = [18, 26, 14, 22, 30, 16, 24, 12, 20, 28, 15, 23, 19, 27, 13, 21, 25, 17, 29, 14, 22, 18, 26, 16];
const CANOPY_STEP = 40;

/** A soft row of canopy bumps from `from` eastwards, closed down to the horizon. */
const WEST_CANOPY_PATH = CANOPY_WEST.reduce(
  (d, height, index) => {
    const x = FAR_WORLD.start + index * CANOPY_STEP;
    return `${d} Q ${x + CANOPY_STEP / 2} ${BASE - height} ${x + CANOPY_STEP} ${BASE - 11}`;
  },
  `M${FAR_WORLD.start} ${BASE} V ${BASE - 11}`,
) + ` V ${BASE} Z`;

/**
 * The horizon: a long tree line and villages behind the ponds and drying yards, open sea with a
 * lighthouse, ships, an island and offshore turbines, then the destination's modern skyline with a
 * clock tower and wind turbines on the hills. Moves at about a third of camera speed, and
 * runs wide enough that no screen shape ever sees its ends. Its clouds dim with the voyage's night.
 */
export function FarLayer({ darkness }: { darkness: MotionValue<number> }) {
  const cloudOpacity = useTransform(darkness, [0, 1], [1, NIGHT.cloudOpacity]);

  return (
    <g>
      {/* A soft back row of canopy */}
      <path
        d={`M-30 ${BASE} V ${BASE - 10} Q -10 ${BASE - 24} 10 ${BASE - 12} Q 34 ${BASE - 28} 60 ${BASE - 13} Q 90 ${BASE - 26} 116 ${BASE - 12} Q 150 ${BASE - 30} 190 ${BASE - 12} Q 226 ${BASE - 24} 262 ${BASE - 11} Q 300 ${BASE - 27} 340 ${BASE - 12} Q 380 ${BASE - 22} 420 ${BASE - 11} Q 470 ${BASE - 28} 520 ${BASE - 12} Q 570 ${BASE - 24} 620 ${BASE - 10} Q 660 ${BASE - 18} 700 ${BASE - 8} V ${BASE} Z`}
        className="fill-beige-200"
      />

      {/* West of the ponds: a quiet tree line for the opening frame */}
      <path d={WEST_CANOPY_PATH} className="fill-beige-200" />
      <Tree x={-940} base={BASE} size={16} />
      <Palm x={-900} base={BASE} height={56} />
      <Hut x={-850} scale={0.85} />
      <Tree x={-800} base={BASE} size={19} />
      <Palm x={-742} base={BASE} height={64} />
      <Tree x={-690} base={BASE} size={13} />
      <Temple x={-620} />
      <Tree x={-556} base={BASE} size={18} />
      <Palm x={-500} base={BASE} height={50} />
      <Tree x={-446} base={BASE} size={14} />
      <Hut x={-392} scale={0.8} />
      <Tree x={-330} base={BASE} size={21} />
      <Palm x={-270} base={BASE} height={60} />
      <Tree x={-214} base={BASE} size={12} />
      <Tree x={-150} base={BASE} size={17} />
      <Palm x={-92} base={BASE} height={46} />
      <Tree x={-40} base={BASE} size={13} />

      <Tree x={24} base={BASE} size={20} />
      <Tree x={70} base={BASE} size={14} />
      <Palm x={112} base={BASE} height={62} />
      <Temple x={176} />
      <Tree x={238} base={BASE} size={17} />
      <Palm x={286} base={BASE} height={54} />
      <Palm x={318} base={BASE} height={70} />
      <Tree x={372} base={BASE} size={15} />
      <Hut x={438} />
      <Hut x={470} scale={0.8} />
      <Palm x={500} base={BASE} height={58} />
      <Tree x={548} base={BASE} size={18} />
      <Hut x={600} scale={0.9} />
      <Tree x={646} base={BASE} size={12} />

      {/* Open sea toward the port */}
      <rect x={690} y={BASE - 3} width={FAR_WORLD.end - 690} height={3} className="fill-beige-300" />
      <DistantShip x={752} />
      <Lighthouse x={872} />
      <Sailboat x={1010} />
      <Island x={1110} />
      <DistantShip x={1168} />
      <Cull from={1220} to={1320}>
        <Turbine x={1236} base={BASE - 1} height={34} blade={13} />
        <Turbine x={1270} base={BASE - 1} height={30} blade={11} />
        <Turbine x={1302} base={BASE - 1} height={36} blade={13} />
      </Cull>

      {/* The destination: terminal cranes, a modern skyline and turbines on the hills */}
      <path
        d={`M2052 ${BASE} Q 2110 ${BASE - 30} 2170 ${BASE - 22} Q 2230 ${BASE - 34} 2300 ${BASE} Z`}
        className="fill-beige-200"
      />
      <Cull from={2090} to={2265}>
        <Turbine x={2112} base={BASE - 22} height={50} blade={18} />
        <Turbine x={2178} base={BASE - 22} height={44} blade={16} />
        <Turbine x={2244} base={BASE - 26} height={54} blade={19} />
      </Cull>
      {BACK_TOWERS.map((spec) => (
        <Tower key={spec[0]} spec={spec} className="fill-beige-200" />
      ))}
      <rect x={DESTINATION_SHORE} y={BASE - 4} width={FAR_WORLD.end - DESTINATION_SHORE} height={4} className="fill-beige-300" />
      <TerminalCrane x={1346} />
      <TerminalCrane x={1372} />
      {FRONT_TOWERS.map((spec) => (
        <Tower key={spec[0]} spec={spec} className="fill-beige-300" />
      ))}
      <ClockTower x={1612} />

      <motion.g style={{ opacity: cloudOpacity }}>
        {[...HIGH_CLOUDS, ...MID_CLOUDS].map((cloud) => (
          <CulledCloud key={`${cloud.x} ${cloud.y}`} {...cloud} />
        ))}
      </motion.g>

      {/* Flocks; each flies up to 18 east of where it is drawn. */}
      <Cull from={280} to={350}>
        <g className="ms-fly">
          <Bird x={290} y={150} />
          <Bird x={306} y={142} scale={0.8} flap={-0.2} />
          <Bird x={318} y={154} scale={0.7} flap={-0.4} />
        </g>
      </Cull>
      <Cull from={690} to={745}>
        <g className="ms-fly" style={{ animationDelay: "-4s" }}>
          <Bird x={700} y={168} scale={0.9} flap={-0.3} />
          <Bird x={716} y={160} scale={0.7} />
        </g>
      </Cull>
      <Cull from={1250} to={1320}>
        <g className="ms-fly" style={{ animationDelay: "-6s" }}>
          <Bird x={1260} y={180} scale={0.85} />
          <Bird x={1278} y={172} scale={0.7} flap={-0.35} />
          <Bird x={1292} y={184} scale={0.6} flap={-0.6} />
        </g>
      </Cull>
      <Cull from={1670} to={1725}>
        <g className="ms-fly" style={{ animationDelay: "-2s" }}>
          <Bird x={1680} y={176} scale={0.85} flap={-0.2} />
          <Bird x={1698} y={168} scale={0.7} />
        </g>
      </Cull>
    </g>
  );
}
