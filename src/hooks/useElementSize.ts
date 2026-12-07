"use client";

import { useEffect, useState, type RefObject } from "react";

type Size = { width: number; height: number };

const UNMEASURED: Size = { width: 0, height: 0 };

/** An element's size, kept current by a ResizeObserver; zero until it has been measured. */
export function useElementSize(ref: RefObject<HTMLElement | null>): Size {
  const [size, setSize] = useState<Size>(UNMEASURED);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize((current) => (current.width === width && current.height === height ? current : { width, height }));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return size;
}
