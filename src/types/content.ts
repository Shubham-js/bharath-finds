import type { StaticImageData } from "next/image";

export type NavItem = {
  href: string;
  label: string;
};

export type ImageAsset = {
  src: StaticImageData;
  alt: string;
};

export type CaptionedImage = ImageAsset & {
  caption: string;
};

export type LabelledValue = {
  label: string;
  value: string;
};

export type CallToAction = {
  href: string;
  label: string;
};
