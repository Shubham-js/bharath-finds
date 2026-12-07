import grown from "@/assets/images/origin-grown.webp";
import harvested from "@/assets/images/origin-harvested.webp";
import packed from "@/assets/images/origin-packed.webp";
import shipped from "@/assets/images/origin-shipped.webp";
import sorted from "@/assets/images/origin-sorted.webp";
import type { ImageAsset } from "@/types/content";

export type JourneyStop = {
  title: string;
  description: string;
  image: ImageAsset;
};

/** Five stops, the same for every find. */
export const JOURNEY: readonly JourneyStop[] = [
  {
    title: "Grown",
    description: "On farms and in ponds across the regions we source from.",
    image: { src: grown, alt: "A pond where fox nuts grow" },
  },
  {
    title: "Harvested",
    description: "Picked by the growers themselves, at the right point in the season.",
    image: { src: harvested, alt: "Growers at harvest" },
  },
  {
    title: "Sorted and dried",
    description: "Cleaned, dried and graded before anything is approved.",
    image: { src: sorted, alt: "Fox nuts being sorted and dried" },
  },
  {
    title: "Packed",
    description: "Food-safe materials, labelled cartons, sealed against damp.",
    image: { src: packed, alt: "Labelled cartons being packed" },
  },
  {
    title: "Shipped",
    description: "Out of port, with the papers your market asks for.",
    image: { src: shipped, alt: "An export crate being checked before shipment" },
  },
];
