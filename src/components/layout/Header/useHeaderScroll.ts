"use client";

import { useEffect, useState } from "react";

import { HEADER_SCROLL } from "./constant";
import { getNextHiddenState } from "./helper";

type HeaderScrollState = {
  isAtTop: boolean;
  isHidden: boolean;
};

const INITIAL_STATE: HeaderScrollState = { isAtTop: true, isHidden: false };

/** Tracks whether the page is at the top and whether the header should tuck away. rAF-throttled. */
export function useHeaderScroll(isLocked: boolean): HeaderScrollState {
  const [state, setState] = useState<HeaderScrollState>(INITIAL_STATE);

  useEffect(() => {
    let previousY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const currentY = window.scrollY;
      // Capture before queueing: React may run the updater later, after previousY has moved on.
      const lastY = previousY;
      previousY = currentY;
      setState((prev) => {
        const next = {
          isAtTop: currentY <= HEADER_SCROLL.topThreshold,
          isHidden: getNextHiddenState({ currentY, previousY: lastY, wasHidden: prev.isHidden, isLocked }),
        };
        return next.isAtTop === prev.isAtTop && next.isHidden === prev.isHidden ? prev : next;
      });
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    frame = window.requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [isLocked]);

  return state;
}
