import { motion, useTransform, type MotionValue } from "motion/react";
import type { ReactNode } from "react";

import { CHAPTER_FOCUS, NIGHT, SCENE_SLOTS, STAGE, VOYAGE } from "../constant";
import { animationDelay } from "./primitives";
import { CargoShip, SHIP_WINDOW, SHIP_WINDOWS } from "./ShipScene";

const DEPART = CHAPTER_FOCUS[VOYAGE.from];
const ARRIVE = CHAPTER_FOCUS[VOYAGE.to];
const BERTH_X = SCENE_SLOTS[VOYAGE.from] * STAGE.width;
const WAKE_STOPS = [DEPART, DEPART + VOYAGE.wakeFade, ARRIVE - VOYAGE.wakeFade, ARRIVE];
/** The hull's keel, in the ship's coordinates: the pivot it rocks about on the swell. */
const KEEL = { x: 331, y: 342 } as const;
/** The bow's navigation light, and the warm glow around the lit bridge. */
const BOW_LIGHT = { x: 414, y: 302 } as const;
const BRIDGE_GLOW = { x: 260, y: 276, r: 13 } as const;

/** Foam lines trailing the stern, in the ship's local coordinates. */
const WAKE = [
  { x: 214, y: 339, length: 26, delay: 0 },
  { x: 180, y: 343, length: 34, delay: -0.5 },
  { x: 150, y: 338, length: 22, delay: -1 },
  { x: 120, y: 344, length: 28, delay: -1.4 },
];

/** Churned water behind the stern and a curl of spray at the bow, shown while the ship is under way. */
function Wake() {
  return (
    <g fill="none" className="stroke-beige-100" strokeLinecap="round">
      {WAKE.map((line, index) => (
        <line
          key={index}
          x1={line.x}
          y1={line.y}
          x2={line.x + line.length}
          y2={line.y}
          strokeWidth={1.6}
          className="ms-wake"
          style={animationDelay(line.delay)}
        />
      ))}
      <path d="M404 334 q 8 -2 14 -8 M408 338 q 9 -1 16 -6" strokeWidth={1.4} className="ms-spray" />
    </g>
  );
}

/** Rocks its content about the keel, so the ship and its night lights ride the swell as one. */
function OnTheSwell({ children }: { children: ReactNode }) {
  return (
    <g transform={`translate(${KEEL.x} ${KEEL.y})`}>
      <g className="ms-pivot ms-bob" style={animationDelay(-1)}>
        <g transform={`translate(${-KEEL.x} ${-KEEL.y})`}>{children}</g>
      </g>
    </g>
  );
}

/** The ship's position along the voyage: at its berth until the camera leaves the origin, docked once it arrives. */
const useVoyageX = (camera: MotionValue<number>) => useTransform(camera, [DEPART, ARRIVE], [0, VOYAGE.shipShift]);

type Props = {
  camera: MotionValue<number>;
};

/**
 * The cargo ship, loaded at the origin dock and docked at the destination quay. Between those
 * two chapters it sails east with the camera, so the pan reads as the voyage itself.
 */
export function VoyageShip({ camera }: Props) {
  const x = useVoyageX(camera);
  const wakeOpacity = useTransform(camera, WAKE_STOPS, [0, 1, 1, 0]);

  return (
    <motion.g style={{ x }}>
      <g transform={`translate(${BERTH_X} 0)`}>
        <motion.g style={{ opacity: wakeOpacity }}>
          <Wake />
        </motion.g>
        <OnTheSwell>
          <CargoShip />
        </OnTheSwell>
      </g>
    </motion.g>
  );
}

/** The lit bridge windows, their glow on the water, and a blinking bow light, in the ship's coordinates. */
function ShipLights() {
  return (
    <g>
      <circle cx={BRIDGE_GLOW.x} cy={BRIDGE_GLOW.y} r={BRIDGE_GLOW.r} className="fill-brass" opacity={0.22} />
      <g className="fill-beige-50">
        {SHIP_WINDOWS.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={SHIP_WINDOW.width} height={SHIP_WINDOW.height} />
        ))}
      </g>
      <g className="stroke-brass" strokeWidth={1.4} strokeLinecap="round" opacity={0.6}>
        <line x1={252} y1={350} x2={266} y2={350} className="ms-ripple" />
        <line x1={255} y1={356} x2={264} y2={356} className="ms-ripple" style={animationDelay(-1.4)} />
      </g>
      <circle cx={BOW_LIGHT.x} cy={BOW_LIGHT.y} r={5} className="fill-terracotta-light" opacity={0.3} />
      <circle cx={BOW_LIGHT.x} cy={BOW_LIGHT.y} r={1.8} className="ms-blink fill-terracotta-light" />
    </g>
  );
}

type LightsProps = Props & {
  /** How deep into the voyage's night the camera is: 0 = day, 1 = deep night. */
  darkness: MotionValue<number>;
};

/** The ship's lights, drawn above the night's shade so they glow; they come on at nightfall and go off by morning. */
export function VoyageShipLights({ camera, darkness }: LightsProps) {
  const x = useVoyageX(camera);
  const opacity = useTransform(darkness, [...NIGHT.lightsFade], [0, 1]);
  const visibility = useTransform(opacity, (value) => (value > 0 ? "visible" : "hidden"));

  return (
    <motion.g style={{ x, opacity, visibility }}>
      <g transform={`translate(${BERTH_X} 0)`}>
        <OnTheSwell>
          <ShipLights />
        </OnTheSwell>
      </g>
    </motion.g>
  );
}
