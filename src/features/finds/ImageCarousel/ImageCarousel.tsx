"use client";

import { clsx } from "clsx";
import Image from "next/image";
import { useCallback, useRef, useState, type KeyboardEvent } from "react";

import { ChevronLeft, ChevronRight } from "@/components/ui/icons/icons";
import type { CaptionedImage } from "@/types/content";

import { CAROUSEL_COPY, CAROUSEL_TEST_IDS } from "./constant";
import { getCarouselKeyAction, getScrollOffsetForSlide, getSlideIndexFromScroll } from "./helper";

type Props = {
  name: string;
  images: readonly CaptionedImage[];
  sizes: string;
  className?: string;
};

/**
 * Scroll-snap carousel: native swipe on touch, arrows and dots on desktop, ←/→ on the focused track.
 * The scroll position is the source of truth; buttons just scroll the track.
 */
export function ImageCarousel({ name, images, sizes, className }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);
  const [active, setActive] = useState(0);
  const count = images.length;

  const syncActiveFromScroll = useCallback(() => {
    frameRef.current = 0;
    const track = trackRef.current;
    if (track) setActive(getSlideIndexFromScroll(track.scrollLeft, track.clientWidth, count));
  }, [count]);

  const onScroll = () => {
    if (!frameRef.current) frameRef.current = window.requestAnimationFrame(syncActiveFromScroll);
  };

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: getScrollOffsetForSlide(index, track.clientWidth, count), behavior: "smooth" });
    setActive(Math.min(Math.max(index, 0), count - 1));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const action = getCarouselKeyAction(event.key);
    if (!action) return;
    event.preventDefault();
    goTo(action === "next" ? active + 1 : active - 1);
  };

  const arrowClass =
    "grid size-[2.6rem] place-items-center rounded-full bg-beige-100/92 text-maroon-700 shadow-[0_6px_18px_-8px_rgb(74_30_43/0.55)] transition-[background-color,color,opacity] duration-300 hover:bg-terracotta hover:text-beige-100 disabled:pointer-events-none disabled:opacity-0 [&_svg]:size-[1.05rem] [&_svg]:stroke-2";

  return (
    <div
      role="region"
      aria-roledescription={CAROUSEL_COPY.roleDescription}
      aria-label={CAROUSEL_COPY.regionLabel(name)}
      data-test={CAROUSEL_TEST_IDS.root}
      className={clsx("relative overflow-hidden bg-beige-200", className)}
    >
      <div
        ref={trackRef}
        tabIndex={0}
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        data-test={CAROUSEL_TEST_IDS.track}
        className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth focus-visible:outline-offset-[-4px]"
      >
        {images.map((image, index) => (
          <figure
            key={image.caption}
            role="group"
            aria-roledescription={CAROUSEL_COPY.slideRoleDescription}
            aria-label={CAROUSEL_COPY.slideLabel(index + 1, count)}
            data-test={CAROUSEL_TEST_IDS.slide}
            className="relative m-0 h-full w-full flex-none snap-start"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={sizes}
              placeholder="blur"
              loading={index === 0 ? "eager" : "lazy"}
              className="object-cover"
            />
            <figcaption className="absolute bottom-[2.6rem] left-[0.9rem] rounded-full bg-beige-100/92 px-3 py-[0.3rem] text-[0.8rem] font-medium text-maroon-700">
              {image.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-[0.7rem] [&>*]:pointer-events-auto">
        <button
          type="button"
          onClick={() => goTo(active - 1)}
          disabled={active === 0}
          aria-label={CAROUSEL_COPY.previous}
          data-test={CAROUSEL_TEST_IDS.previous}
          className={arrowClass}
        >
          <ChevronLeft />
        </button>
        <button
          type="button"
          onClick={() => goTo(active + 1)}
          disabled={active === count - 1}
          aria-label={CAROUSEL_COPY.next}
          data-test={CAROUSEL_TEST_IDS.next}
          className={arrowClass}
        >
          <ChevronRight />
        </button>
      </div>

      <div className="absolute inset-x-0 bottom-2 flex justify-center gap-[0.45rem]">
        {images.map((image, index) => (
          <button
            key={image.caption}
            type="button"
            onClick={() => goTo(index)}
            aria-label={CAROUSEL_COPY.dotLabel(index + 1, image.caption)}
            aria-current={index === active}
            data-test={CAROUSEL_TEST_IDS.dot}
            className="group grid h-6 place-items-center"
          >
            <span
              className={clsx(
                "block h-2 rounded-full transition-[width,background-color,box-shadow] duration-500 ease-out-expo",
                index === active
                  ? "w-[1.4rem] bg-terracotta"
                  : "w-2 bg-beige-100/75 shadow-[0_0_0_1px_rgb(74_30_43/0.25)] group-hover:bg-beige-100",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
