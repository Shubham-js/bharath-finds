import { clsx } from "clsx";
import Image from "next/image";

import type { ImageAsset } from "@/types/content";

type Props = {
  image: ImageAsset;
  /** `round` is a semicircular head; `ogee` is the pointed Mughal arch. */
  shape?: "round" | "ogee" | "none";
  sizes: string;
  className?: string;
  imageClassName?: string;
  /** CSS object-position for the crop */
  focus?: string;
  preload?: boolean;
};

/** A photograph framed in an arch. The frame sets the size; the image fills and crops to it. */
export function ArchImage({
  image,
  shape = "round",
  sizes,
  className,
  imageClassName,
  focus,
  preload = false,
}: Props) {
  return (
    <div
      className={clsx(
        "relative overflow-hidden bg-beige-300",
        shape === "round" && "arch-round",
        shape === "ogee" && "arch-ogee",
        className,
      )}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        placeholder="blur"
        preload={preload}
        loading={preload ? "eager" : "lazy"}
        className={clsx("object-cover", imageClassName)}
        style={focus ? { objectPosition: focus } : undefined}
      />
    </div>
  );
}
