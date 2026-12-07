import "@testing-library/jest-dom/vitest";

import { cleanup, configure } from "@testing-library/react";
import { MotionGlobalConfig } from "motion/react";
import type { AnchorHTMLAttributes, ImgHTMLAttributes, ReactNode, Ref } from "react";
import { afterEach, vi } from "vitest";

// Components expose `data-test` attributes; page objects query by them.
configure({ testIdAttribute: "data-test" });

// Animations resolve instantly so tests assert end states, not frames.
MotionGlobalConfig.skipAnimations = true;

afterEach(() => {
  cleanup();
});

/* ---- jsdom gaps ---------------------------------------------------------- */

class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

/**
 * jsdom has no layout, so nothing is ever "in view". This observer reports every observed
 * element as fully visible straight away, so in-view gated behaviour (autoplay, reveals) runs.
 * The callback fires synchronously inside `observe()`, i.e. within the effect that subscribed,
 * which keeps the resulting state updates inside React's `act()`.
 */
class InViewObserver implements IntersectionObserver {
  readonly root = null;
  readonly rootMargin = "0px";
  readonly thresholds: readonly number[] = [0];
  readonly #callback: IntersectionObserverCallback;

  constructor(callback: IntersectionObserverCallback) {
    this.#callback = callback;
  }

  observe(target: Element) {
    const bounds = target.getBoundingClientRect();
    const entry: IntersectionObserverEntry = {
      target,
      isIntersecting: true,
      intersectionRatio: 1,
      boundingClientRect: bounds,
      intersectionRect: bounds,
      rootBounds: null,
      time: performance.now(),
    };
    this.#callback([entry], this);
  }
  unobserve() {}
  disconnect() {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

vi.stubGlobal("IntersectionObserver", InViewObserver);
vi.stubGlobal("ResizeObserver", NoopObserver);
vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) =>
  window.setTimeout(() => callback(performance.now()), 0),
);
vi.stubGlobal("cancelAnimationFrame", (handle: number) => window.clearTimeout(handle));

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string): MediaQueryList => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    addListener: () => undefined,
    removeListener: () => undefined,
    dispatchEvent: () => false,
  }),
});

window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
Element.prototype.scrollTo = function scrollTo(this: Element, options?: ScrollToOptions | number) {
  if (typeof options === "object" && options.left !== undefined) this.scrollLeft = options.left;
};

/* ---- Next.js primitives as plain elements --------------------------------- */

type ImageMockProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string | { src: string };
  fill?: boolean;
  preload?: boolean;
  placeholder?: string;
};

vi.mock("next/image", () => ({
  default: ({ src, alt, fill: _fill, preload: _preload, placeholder: _placeholder, ...rest }: ImageMockProps) => (
    // eslint-disable-next-line @next/next/no-img-element -- test double for next/image
    <img src={typeof src === "string" ? src : src.src} alt={alt} {...rest} />
  ),
}));

type LinkMockProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string | URL;
  children?: ReactNode;
  prefetch?: boolean;
  transitionTypes?: string[];
  ref?: Ref<HTMLAnchorElement>;
};

vi.mock("next/link", () => ({
  // Like the real Link, client-side navigation replaces the browser's own (unsupported in jsdom).
  default: ({ href, children, prefetch: _prefetch, transitionTypes: _transitionTypes, onClick, ...rest }: LinkMockProps) => (
    <a
      href={String(href)}
      onClick={(event) => {
        onClick?.(event);
        event.preventDefault();
      }}
      {...rest}
    >
      {children}
    </a>
  ),
}));
