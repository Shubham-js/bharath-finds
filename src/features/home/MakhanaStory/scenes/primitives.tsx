import { clsx } from "clsx";
import type { CSSProperties } from "react";

import { pointsOnEllipse } from "../helper";

const delay = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` });

/* ---- Pond ---------------------------------------------------------------- */

type EllipseProps = { cx: number; cy: number; rx: number; ry: number };

/** A giant floating leaf of the prickly water lily, seen low across the water. */
export function LilyPad({ cx, cy, rx, ry }: EllipseProps) {
  const veins = pointsOnEllipse(12, rx * 0.92, ry * 0.92, 0.2);
  return (
    <g>
      <ellipse cx={cx} cy={cy + ry * 0.45} rx={rx * 1.03} ry={ry} className="fill-maroon-950" opacity={0.25} />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} className="fill-maroon-500" />
      <g className="stroke-maroon-400" strokeWidth={0.8}>
        {veins.map((point, index) => (
          <line key={index} x1={cx} y1={cy} x2={cx + point.x} y2={cy + point.y} />
        ))}
      </g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" className="stroke-maroon-600" strokeWidth={2.2} />
      <path
        d={`M${cx - rx * 0.82} ${cy - ry * 0.42} Q ${cx} ${cy - ry * 1.3} ${cx + rx * 0.82} ${cy - ry * 0.42}`}
        fill="none"
        className="stroke-beige-100"
        strokeOpacity={0.3}
        strokeWidth={1.1}
      />
    </g>
  );
}

/** The spiny fruit that ripens underwater and sheds its seeds to the pond floor. */
export function SeedPod({ x, y, r, stem }: { x: number; y: number; r: number; stem: [number, number] }) {
  const spikes = pointsOnEllipse(16, 1, 1);
  return (
    <g>
      <line x1={stem[0]} y1={stem[1]} x2={x} y2={y} className="stroke-maroon-400" strokeWidth={1.6} opacity={0.6} />
      <g transform={`translate(${x} ${y})`}>
        <g className="ms-pivot ms-sway-slow">
          <g className="stroke-maroon-400" strokeWidth={1.1} strokeLinecap="round">
            {spikes.map((p, index) => (
              <line key={index} x1={p.x * r} y1={p.y * r} x2={p.x * (r + 4)} y2={p.y * (r + 4)} />
            ))}
          </g>
          <circle r={r} className="fill-maroon-500 stroke-maroon-400" strokeWidth={1} />
          <path d={`M${-r * 0.5} ${-r * 0.25} Q 0 ${-r * 0.75} ${r * 0.5} ${-r * 0.25}`} fill="none" className="stroke-beige-100" strokeOpacity={0.3} />
        </g>
      </g>
    </g>
  );
}

/** A raw, dark makhana seed. */
export function Seed({ x, y, light = false }: { x: number; y: number; light?: boolean }) {
  return (
    <ellipse
      cx={x}
      cy={y}
      rx={2.8}
      ry={2.1}
      className={light ? "fill-beige-500 stroke-maroon-900" : "fill-maroon-900"}
      strokeWidth={0.5}
    />
  );
}

/** A popped makhana: a white pearl with its tell-tale dark specks. */
export function Pearl({ r = 5 }: { r?: number }) {
  return (
    <g>
      <circle r={r} className="fill-beige-50 stroke-beige-400" strokeWidth={0.8} />
      <circle cx={-r * 0.32} cy={-r * 0.2} r={r * 0.17} className="fill-maroon-700" opacity={0.7} />
      <circle cx={r * 0.36} cy={r * 0.26} r={r * 0.13} className="fill-maroon-700" opacity={0.55} />
      <path d={`M${-r * 0.6} ${-r * 0.5} Q ${-r * 0.2} ${-r * 0.85} ${r * 0.3} ${-r * 0.7}`} fill="none" className="stroke-beige-50" strokeWidth={0.8} />
    </g>
  );
}

/** Radiating lines around a pop. */
export function Burst({ r = 7, length = 5 }: { r?: number; length?: number }) {
  const rays = pointsOnEllipse(8, 1, 1, Math.PI / 8);
  return (
    <g className="stroke-brass" strokeWidth={1.3} strokeLinecap="round">
      {rays.map((p, index) => (
        <line key={index} x1={p.x * r} y1={p.y * r} x2={p.x * (r + length)} y2={p.y * (r + length)} />
      ))}
    </g>
  );
}

type BubbleSpec = { x: number; y: number; r: number; delay: number };

export function Bubbles({ items }: { items: readonly BubbleSpec[] }) {
  return (
    <g fill="none" className="stroke-beige-100" strokeWidth={0.9}>
      {items.map((bubble, index) => (
        <circle
          key={index}
          cx={bubble.x}
          cy={bubble.y}
          r={bubble.r}
          className="ms-bubble"
          style={delay(bubble.delay)}
        />
      ))}
    </g>
  );
}

/* ---- Land and sky -------------------------------------------------------- */

const REED_BLADES = [
  "M0 0 C -2 -30 -8 -60 -14 -88",
  "M3 0 C 4 -34 2 -70 6 -104",
  "M6 0 C 10 -26 18 -52 26 -70",
  "M-3 0 C -10 -20 -20 -36 -30 -46",
  "M9 0 C 14 -22 16 -42 14 -60",
];

const GRASS_BLADES = [
  "M0 0 C -2 -14 -6 -26 -12 -34",
  "M2 0 C 3 -16 2 -30 4 -44",
  "M5 0 C 8 -12 14 -22 22 -28",
  "M-2 0 C -8 -8 -14 -14 -22 -16",
  "M7 0 C 10 -10 12 -18 11 -26",
];

/** Foreground reeds (by water) or grass (on land), gently swaying. */
export function Reeds({ x, y, variant = "reed", flip = false }: { x: number; y: number; variant?: "reed" | "grass"; flip?: boolean }) {
  const blades = variant === "reed" ? REED_BLADES : GRASS_BLADES;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <g className="ms-pivot ms-sway" style={delay(x % 3)}>
        <g fill="none" className="stroke-maroon-800" strokeWidth={2.2} strokeLinecap="round">
          {blades.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        {variant === "reed" ? (
          <g className="fill-maroon-900">
            <ellipse cx={5.6} cy={-96} rx={2.8} ry={9} />
            <ellipse cx={-12.6} cy={-80} rx={2.5} ry={8} transform="rotate(-10 -12.6 -80)" />
          </g>
        ) : null}
      </g>
    </g>
  );
}

/** A rolling swell in the near water, for open sea where reeds would float: a deep crest with foam along its lip, heaving gently. */
export function Swell({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <g className="ms-pivot ms-swell" style={delay(-(Math.abs(x) % 4))}>
        <path d="M-6 9 C 8 3 22 -6 38 -6 C 52 -6 62 2 74 9 Z" className="fill-maroon-700" />
        <path
          d="M-74 9 C -52 7 -36 -4 -18 -14 C -4 -22 12 -25 25 -18 C 32 -14 34 -7 30 -3 C 27 -8 20 -10 15 -6 C 21 1 44 7 62 9 Q 0 15 -74 9 Z"
          className="fill-maroon-800"
        />
        <path
          d="M-34 -8 C -22 -15 -6 -22 9 -22 C 19 -22 27 -17 30 -10 C 25 -14 17 -16 10 -15 C -4 -14 -18 -10 -34 -8 Z"
          className="fill-beige-100"
        />
        <g className="fill-beige-100">
          <circle cx={34} cy={-12} r={1.3} />
          <circle cx={38} cy={-7} r={1} />
        </g>
        <g className="stroke-beige-100" strokeWidth={1.1} strokeLinecap="round" opacity={0.7}>
          <line x1={-54} y1={3} x2={-40} y2={3} className="ms-ripple" style={delay(-1.2)} />
          <line x1={18} y1={3} x2={36} y2={3} className="ms-ripple" style={delay(-2.8)} />
        </g>
      </g>
    </g>
  );
}

export function Cloud({ x, y, scale = 1, drift = 0 }: { x: number; y: number; scale?: number; drift?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="ms-cloud fill-beige-50" style={delay(drift)}>
        <rect x={0} y={-10} width={66} height={11} rx={5.5} />
        <circle cx={18} cy={-12} r={10} />
        <circle cx={34} cy={-18} r={14} />
        <circle cx={50} cy={-11} r={9} />
      </g>
    </g>
  );
}

export function Bird({ x, y, scale = 1, flap = 0 }: { x: number; y: number; scale?: number; flap?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M-7 0 Q -3.5 -4.5 0 0 Q 3.5 -4.5 7 0"
        fill="none"
        className="ms-flap stroke-maroon-700"
        strokeWidth={1.3}
        strokeLinecap="round"
        style={delay(flap)}
      />
    </g>
  );
}

/** Rounded canopy tree (mango) for the distant tree line. */
export function Tree({ x, base, size, className }: { x: number; base: number; size: number; className?: string }) {
  return (
    <g className={clsx("fill-beige-300", className)}>
      <rect x={x - size * 0.06} y={base - size * 0.9} width={size * 0.12} height={size * 0.9} />
      <circle cx={x} cy={base - size} r={size * 0.55} />
      <circle cx={x - size * 0.45} cy={base - size * 0.78} r={size * 0.38} />
      <circle cx={x + size * 0.45} cy={base - size * 0.8} r={size * 0.4} />
    </g>
  );
}

/** Palmyra palm: slim trunk, fan of fronds. */
export function Palm({ x, base, height, className }: { x: number; base: number; height: number; className?: string }) {
  const top = base - height;
  const fronds = [-150, -125, -100, -80, -55, -30];
  return (
    <g className={clsx("fill-none stroke-beige-300", className)} strokeLinecap="round">
      <path d={`M${x} ${base} C ${x + 3} ${base - height * 0.4} ${x - 3} ${base - height * 0.7} ${x + 1} ${top}`} strokeWidth={3} />
      <g strokeWidth={2.2}>
        {fronds.map((angle) => {
          const radians = (angle * Math.PI) / 180;
          const length = 16;
          return (
            <line
              key={angle}
              x1={x + 1}
              y1={top}
              x2={Math.round((x + 1 + Math.cos(radians) * length) * 10) / 10}
              y2={Math.round((top + Math.sin(radians) * length) * 10) / 10}
            />
          );
        })}
      </g>
    </g>
  );
}

/**
 * A flame, anchored at its base (0, 0). Scale and flicker sit on separate elements because
 * a CSS animated transform replaces an element's SVG transform attribute.
 */
export function Flame({ scale, className, flicker = 0 }: { scale: number; className: string; flicker?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <path
        d="M0 0 C -9 -5 -10 -17 0 -30 C 2 -21 9 -17 8 -8 C 7 -3 3 -1 0 0 Z"
        className={clsx("ms-flame", className)}
        style={delay(flicker)}
      />
    </g>
  );
}

export { delay as animationDelay };
