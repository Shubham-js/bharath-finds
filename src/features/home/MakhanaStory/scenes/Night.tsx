import { motion, useMotionValueEvent, useTransform, type MotionValue } from "motion/react";
import { useCallback, useEffect, useRef } from "react";

import { NIGHT } from "../constant";
import { setCulled } from "../Cull";
import { scatterPoints, type ViewBox } from "../helper";
import { animationDelay } from "./primitives";

const STARS = scatterPoints(NIGHT.stars.count, NIGHT.stars.box, NIGHT.stars.seed);
/** Star sizes cycle so the field reads as a few bright stars among many faint ones. */
const STAR_RADII = [0.8, 1.1, 0.7, 1.6, 0.9, 1.2];

/** Takes a group out of the render (its loops stopped) whenever its opacity is zero, so the night costs nothing by day. */
function useCulledWhileClear(opacity: MotionValue<number>) {
  const ref = useRef<SVGGElement>(null);
  const cull = useCallback((value: number) => ref.current && setCulled(ref.current, value <= 0), []);
  useMotionValueEvent(opacity, "change", cull);
  useEffect(() => {
    cull(opacity.get());
  }, [cull, opacity]);
  return ref;
}

type NightProps = {
  /** How deep into the voyage's night the camera is: 0 = day, 1 = deep night. */
  darkness: MotionValue<number>;
};

/** Twinkling stars and a crescent moon that come out over the open sea and arc across the night. */
export function NightSky({ camera, darkness }: NightProps & { camera: MotionValue<number> }) {
  const opacity = useTransform(darkness, [...NIGHT.starFade], [0, 1]);
  const ref = useCulledWhileClear(opacity);
  const moonX = useTransform(camera, [...NIGHT.moon.stops], [...NIGHT.moon.x]);
  const moonY = useTransform(camera, [...NIGHT.moon.stops], [...NIGHT.moon.y]);

  return (
    <motion.g ref={ref} style={{ opacity }}>
      <g className="fill-beige-50">
        {STARS.map((star, index) => (
          <circle
            key={index}
            cx={star.x}
            cy={star.y}
            r={STAR_RADII[index % STAR_RADII.length]}
            className="ms-twinkle"
            style={animationDelay(-((index * 0.37) % 3.4))}
          />
        ))}
      </g>
      <motion.g style={{ x: moonX, y: moonY }}>
        <circle r={26} className="fill-beige-50" opacity={0.08} />
        <circle r={19} className="fill-beige-50" opacity={0.1} />
        <path d="M1.1 -13.96 A14 14 0 1 0 11.83 7.49 A12 12 0 1 1 1.1 -13.96 Z" className="fill-beige-50" />
      </motion.g>
    </motion.g>
  );
}

/** The night's shade over land, sea and ship: strongest at the waterline, thinning up the sky so the stars still show. */
export function NightShade({ darkness, viewBox }: NightProps & { viewBox: ViewBox }) {
  const opacity = useTransform(darkness, [0, 1], [0, NIGHT.veil.opacity]);
  const ref = useCulledWhileClear(opacity);

  return (
    <motion.g ref={ref} style={{ opacity }} pointerEvents="none">
      <defs>
        <linearGradient id="ms-night-shade" gradientUnits="userSpaceOnUse" x1={0} y1={NIGHT.veil.top} x2={0} y2={NIGHT.veil.foot}>
          <stop offset={0} stopColor={NIGHT.shade} stopOpacity={NIGHT.veil.topOpacity} />
          <stop offset={1} stopColor={NIGHT.shade} />
        </linearGradient>
      </defs>
      <rect x={viewBox.x - 1} y={viewBox.y - 1} width={viewBox.width + 2} height={viewBox.height + 2} fill="url(#ms-night-shade)" />
    </motion.g>
  );
}
