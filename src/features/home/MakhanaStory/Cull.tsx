import { useMotionValueEvent, type MotionValue } from "motion/react";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";

import { STORY_TEST_IDS } from "./constant";
import { isRangeInView, type CullRange, type ViewBox } from "./helper";

type Register = (element: SVGGElement, range: CullRange) => () => void;

type CullContextValue = { register: Register; parallax: number };

const CullContext = createContext<CullContextValue | null>(null);

type Entry = CullRange & { isShown: boolean };

/** Marks a group as out of view: story.css takes it out of the render and stops its loops. */
export function setCulled(element: Element, isCulled: boolean) {
  element.toggleAttribute("data-culled", isCulled);
}

/**
 * Keeps what the camera can't see out of the stage's render. Each group registered through <Cull> is culled
 * while its stretch of the world is well off screen, which stops its ambient loops and leaves it out of every
 * repaint as the camera pans. The camera writes straight to the DOM, so panning never re-renders.
 */
export function useStageCulling(camera: MotionValue<number>, viewBox: ViewBox): Register {
  const entries = useRef(new Map<SVGGElement, Entry>());
  const view = useRef(viewBox);

  const cull = useCallback((element: SVGGElement, entry: Entry, position: number) => {
    const isShown = isRangeInView(entry, position, view.current);
    if (isShown === entry.isShown) return;
    entry.isShown = isShown;
    setCulled(element, !isShown);
  }, []);

  const cullAll = useCallback(
    (position: number) => entries.current.forEach((entry, element) => cull(element, entry, position)),
    [cull],
  );

  useMotionValueEvent(camera, "change", cullAll);

  // A new framing shows a different stretch of the world, even with the camera where it was.
  useEffect(() => {
    view.current = viewBox;
    cullAll(camera.get());
  }, [camera, viewBox, cullAll]);

  return useCallback(
    (element: SVGGElement, range: CullRange) => {
      const entry: Entry = { ...range, isShown: true };
      entries.current.set(element, entry);
      cull(element, entry, camera.get());
      return () => {
        entries.current.delete(element);
      };
    },
    [camera, cull],
  );
}

/** Provides the stage's culling to the layers beneath; the main world layer pans at parallax 1. */
export function CullProvider({ register, children }: { register: Register; children: ReactNode }) {
  const value = useMemo(() => ({ register, parallax: 1 }), [register]);
  return <CullContext value={value}>{children}</CullContext>;
}

/** Marks the groups inside as part of a layer that pans `parallax` times as fast as the world (the far and near layers). */
export function CullLayer({ parallax, children }: { parallax: number; children: ReactNode }) {
  const parent = useContext(CullContext);
  const value = useMemo(() => (parent ? { ...parent, parallax } : null), [parent, parallax]);
  return <CullContext value={value}>{children}</CullContext>;
}

type CullProps = {
  /** The stretch of the layer the group's drawing occupies, in the layer's x units. */
  from: number;
  to: number;
  children: ReactNode;
};

/** A group taken out of the render while its stretch of the layer is off screen. Outside a <CullProvider>, always drawn. */
export function Cull({ from, to, children }: CullProps) {
  const context = useContext(CullContext);
  const ref = useCallback(
    (element: SVGGElement | null) => {
      if (!element || !context) return;
      return context.register(element, { from, to, parallax: context.parallax });
    },
    [context, from, to],
  );
  return (
    <g ref={ref} data-test={STORY_TEST_IDS.cull}>
      {children}
    </g>
  );
}
