import { motion, useTransform, type MotionValue } from "motion/react";
import type { PointerEvent } from "react";

import { CHAPTER_FOCUS, FOREGROUND, PARALLAX, SCENE_SLOTS, SHORE, STAGE, STORY_TEST_IDS, VOYAGE, VOYAGE_NIGHT, WORLD } from "./constant";
import { Cull, CullLayer, CullProvider, useStageCulling } from "./Cull";
import { getForegroundKind, mergeKeyframes, toStagePoint, type Point, type ViewBox } from "./helper";
import { ArriveScene } from "./scenes/ArriveScene";
import { BloomScene } from "./scenes/BloomScene";
import { DryScene } from "./scenes/DryScene";
import { FarLayer } from "./scenes/FarLayer";
import { GatherScene } from "./scenes/GatherScene";
import { NightShade } from "./scenes/Night";
import { OpenSeaScene } from "./scenes/OpenSeaScene";
import { PopScene } from "./scenes/PopScene";
import { Burst, Pearl, Reeds, Swell } from "./scenes/primitives";
import { PrologueScene } from "./scenes/PrologueScene";
import { ReceiveScene } from "./scenes/ReceiveScene";
import { ShipScene } from "./scenes/ShipScene";
import { Sky } from "./scenes/Sky";
import { VoyageShip, VoyageShipLights } from "./scenes/VoyageShip";
import { WorldBase } from "./scenes/WorldBase";

import "./story.css";

export type UserPop = Point & { id: number };

type Props = {
  camera: MotionValue<number>;
  viewBox: ViewBox;
  pops: readonly UserPop[];
  onPop: (point: Point) => void;
  /** Freezes ambient loops (off-screen, hidden tab, reduced motion). */
  isPaused: boolean;
};

/** One scene per chapter, in story order: those of the origin are drawn beneath the sailing ship, the destination's above it. */
const SCENES = [BloomScene, GatherScene, DryScene, PopScene, ShipScene, ArriveScene, ReceiveScene].map((Scene, index) => ({
  Scene,
  x: SCENE_SLOTS[index] * STAGE.width,
}));
const ORIGIN_SCENES = SCENES.slice(0, VOYAGE.to);
const DESTINATION_SCENES = SCENES.slice(VOYAGE.to);

/** Foreground clumps race past during pans: reeds by the pond, grass on land, swells over the open sea. */
const NEAR_CLUMPS = FOREGROUND.map(([x, flip]) => ({ x, flip, kind: getForegroundKind(x) }));

/** Half the width of the widest near-layer clump (a swell), for culling. */
const CLUMP_REACH = 80;

/** The night falls only over the voyage: no darkness at any chapter's rest. */
const DARKNESS = mergeKeyframes(
  { stops: CHAPTER_FOCUS, values: CHAPTER_FOCUS.map(() => 0) },
  { stops: VOYAGE_NIGHT.stops, values: VOYAGE_NIGHT.darkness },
);

/** One near-layer clump, grown to suit what it passes in front of. */
function NearClump({ x, flip, kind }: (typeof NEAR_CLUMPS)[number]) {
  const y = STAGE.surfaceY + 12;
  return kind === "swell" ? <Swell x={x} y={y} flip={flip} /> : <Reeds x={x} y={y} variant={kind} flip={flip} />;
}

/**
 * The illustrated world behind the home page's opening story. One continuous landscape: a
 * prologue, the five origin chapters, a voyage across open sea through one night, then the
 * destination port and the buyer's door. The camera pans across it
 * while far and near layers move at different speeds. Fills its box for any aspect ratio.
 */
export function StoryStage({ camera, viewBox, pops, onPop, isPaused }: Props) {
  const midX = useTransform(camera, (value) => -value * STAGE.width);
  const farX = useTransform(camera, (value) => -value * STAGE.width * PARALLAX.far);
  const foreX = useTransform(camera, (value) => -value * STAGE.width * PARALLAX.fore);
  const darkness = useTransform(camera, DARKNESS.stops, DARKNESS.values);
  const registerCull = useStageCulling(camera, viewBox);

  const popAt = (event: PointerEvent<SVGSVGElement>) => {
    onPop(toStagePoint(event.clientX, event.clientY, event.currentTarget.getBoundingClientRect(), viewBox));
  };

  return (
    <svg
      viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      data-test={STORY_TEST_IDS.stage}
      data-paused={isPaused}
      // A mouse pops on press; touch waits for the lift, since a press may start a scroll.
      onPointerDown={(event) => event.pointerType === "mouse" && popAt(event)}
      onPointerUp={(event) => event.pointerType !== "mouse" && popAt(event)}
      className="ms-stage absolute inset-0 size-full cursor-pointer touch-manipulation select-none"
    >
      <defs>
        <linearGradient id="ms-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--color-maroon-600)" }} />
          <stop offset="1" style={{ stopColor: "var(--color-maroon-900)" }} />
        </linearGradient>
        <linearGradient id="ms-sky-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--color-beige-300)", stopOpacity: 0.55 }} />
          <stop offset="1" style={{ stopColor: "var(--color-beige-300)", stopOpacity: 0 }} />
        </linearGradient>
        <radialGradient id="ms-sun-shade" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" style={{ stopColor: "#ffffff", stopOpacity: 0.35 }} />
          <stop offset="1" style={{ stopColor: "#ffffff", stopOpacity: 0 }} />
        </radialGradient>
      </defs>

      <CullProvider register={registerCull}>
        <Sky camera={camera} darkness={darkness} viewBox={viewBox} />
        <motion.g style={{ x: farX }}>
          <CullLayer parallax={PARALLAX.far}>
            <FarLayer darkness={darkness} />
          </CullLayer>
        </motion.g>
        <motion.g style={{ x: midX }}>
          <WorldBase />
          <Cull from={WORLD.start} to={0}>
            <PrologueScene />
          </Cull>
          {ORIGIN_SCENES.map(({ Scene, x }) => (
            <Cull key={x} from={x} to={x + STAGE.width}>
              <g transform={`translate(${x} 0)`}>
                <Scene />
              </g>
            </Cull>
          ))}
          <Cull from={SHORE.harbour} to={SHORE.quay}>
            <OpenSeaScene />
          </Cull>
          <VoyageShip camera={camera} />
          {DESTINATION_SCENES.map(({ Scene, x }) => (
            <Cull key={x} from={x} to={x + STAGE.width}>
              <g transform={`translate(${x} 0)`}>
                <Scene />
              </g>
            </Cull>
          ))}
        </motion.g>
        <motion.g style={{ x: foreX }}>
          <CullLayer parallax={PARALLAX.fore}>
            {NEAR_CLUMPS.map((clump) => (
              <Cull key={clump.x} from={clump.x - CLUMP_REACH} to={clump.x + CLUMP_REACH}>
                <NearClump {...clump} />
              </Cull>
            ))}
          </CullLayer>
        </motion.g>
      </CullProvider>
      <NightShade darkness={darkness} viewBox={viewBox} />
      <motion.g style={{ x: midX }}>
        <VoyageShipLights camera={camera} darkness={darkness} />
      </motion.g>

      {pops.map((pop) => (
        <g key={pop.id} transform={`translate(${pop.x} ${pop.y})`} data-test={STORY_TEST_IDS.pop}>
          <g className="ms-pivot ms-user-burst">
            <Burst r={9} length={7} />
          </g>
          <g className="ms-pivot ms-user-pop">
            <Pearl r={8} />
          </g>
        </g>
      ))}
    </svg>
  );
}
