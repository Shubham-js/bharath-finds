export const CAROUSEL_TEST_IDS = {
  root: "image-carousel",
  track: "image-carousel-track",
  slide: "image-carousel-slide",
  previous: "image-carousel-previous",
  next: "image-carousel-next",
  dot: "image-carousel-dot",
  counter: "image-carousel-counter",
} as const;

export const CAROUSEL_COPY = {
  roleDescription: "carousel",
  slideRoleDescription: "slide",
  previous: "Previous photograph",
  next: "Next photograph",
  regionLabel: (name: string) => `${name} photographs`,
  slideLabel: (position: number, total: number) => `${position} of ${total}`,
  dotLabel: (position: number, caption: string) => `Show photograph ${position}: ${caption}`,
} as const;
