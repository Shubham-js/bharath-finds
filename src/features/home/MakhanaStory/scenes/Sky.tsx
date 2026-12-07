import { motion, useTransform, type MotionValue } from "motion/react";

import { CHAPTER_FOCUS, NIGHT, SKY_TINTS, STAGE, SUN_PATH, VOYAGE_NIGHT } from "../constant";
import { mergeKeyframes, pointsOnEllipse, type ViewBox } from "../helper";
import { NightSky } from "./Night";

const RAYS = pointsOnEllipse(16, 1, 1);

/** Each sky track: the chapters' own keyframes, with the voyage's night slotted in between chapters 5 and 6. */
const withNight = <T,>(chapters: readonly T[], night: readonly T[]) =>
  mergeKeyframes({ stops: CHAPTER_FOCUS, values: chapters }, { stops: VOYAGE_NIGHT.stops, values: night });

const TINT = withNight(SKY_TINTS, VOYAGE_NIGHT.skyTint);
const SUN_X = withNight(SUN_PATH.x, VOYAGE_NIGHT.sun.x);
const SUN_Y = withNight(SUN_PATH.y, VOYAGE_NIGHT.sun.y);
const SUN_SCALE = withNight(SUN_PATH.scale, VOYAGE_NIGHT.sun.scale);
const SUN_RAYS = withNight(SUN_PATH.rays, VOYAGE_NIGHT.sun.rays);
const SUN_FILL = withNight(SUN_PATH.fill, VOYAGE_NIGHT.sun.fill);

/** Depth of the haze that settles at the top of the view. */
const HAZE_HEIGHT = 200;

type Props = {
  camera: MotionValue<number>;
  /** How deep into the voyage's night the camera is: 0 = day, 1 = deep night. */
  darkness: MotionValue<number>;
  /** The visible region, so the sky always fills it. */
  viewBox: ViewBox;
};

/** The sky and a sun that travels from dawn to dusk at the origin, sets for a night at sea, then rises on a new day at the destination. */
export function Sky({ camera, darkness, viewBox }: Props) {
  const tint = useTransform(camera, TINT.stops, TINT.values);
  const x = useTransform(camera, SUN_X.stops, SUN_X.values);
  const y = useTransform(camera, SUN_Y.stops, SUN_Y.values);
  const scale = useTransform(camera, SUN_SCALE.stops, SUN_SCALE.values);
  const raysOpacity = useTransform(camera, SUN_RAYS.stops, SUN_RAYS.values);
  const sunFill = useTransform(camera, SUN_FILL.stops, SUN_FILL.values);
  const sunOpacity = useTransform(darkness, [...NIGHT.sunFade], [1, 0]);
  const hazeOpacity = useTransform(darkness, [0, 1], [1, 0]);

  return (
    <g>
      <motion.rect
        x={viewBox.x - 1}
        y={viewBox.y - 1}
        width={viewBox.width + 2}
        height={STAGE.surfaceY + 5 - viewBox.y}
        style={{ fill: tint }}
      />
      <motion.rect
        x={viewBox.x - 1}
        y={viewBox.y - 1}
        width={viewBox.width + 2}
        height={HAZE_HEIGHT}
        fill="url(#ms-sky-fade)"
        style={{ opacity: hazeOpacity }}
      />
      <NightSky camera={camera} darkness={darkness} />
      <motion.g style={{ x, y, scale, opacity: sunOpacity }}>
        <circle r={56} className="fill-brass" opacity={0.16} />
        <circle r={42} className="fill-brass" opacity={0.18} />
        <motion.g style={{ opacity: raysOpacity }}>
          <g className="ms-pivot ms-spin stroke-brass" strokeWidth={2} strokeLinecap="round">
            {RAYS.map((p, index) => (
              <line key={index} x1={p.x * 38} y1={p.y * 38} x2={p.x * 48} y2={p.y * 48} />
            ))}
          </g>
        </motion.g>
        <motion.circle r={30} style={{ fill: sunFill }} />
        <circle r={30} fill="url(#ms-sun-shade)" />
      </motion.g>
    </g>
  );
}
