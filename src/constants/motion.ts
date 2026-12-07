/** Shared easing curves, mirrored from the CSS tokens in globals.css. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT_QUART = [0.76, 0, 0.24, 1] as const;

/** Duration of in-view reveals, in seconds. */
export const REVEAL_DURATION = 1.1;

/** Viewport trigger used by in-view reveals: fire once, slightly before the element is fully on screen. */
export const REVEAL_VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

/** Matches the `lg` Tailwind breakpoint. Pinned/scroll-linked layouts switch on above it. */
export const DESKTOP_MEDIA_QUERY = "(min-width: 1024px)";
