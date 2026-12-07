import { clsx } from "clsx";
import Image from "next/image";

import { ButtonLink } from "@/components/ui/Button/Button";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro/SectionIntro";
import { ABOUT_GALLERY } from "@/content/about";
import { formatIndex } from "@/utils/text";

/** Staggered vertical offsets give the row an editorial rhythm on wide screens. */
const OFFSET_CLASS = ["", "md:mt-24", "md:mt-12"];

export function Gallery() {
  return (
    <section className="surface-light bg-beige-100">
      <div className="shell py-[clamp(6rem,12vw,10rem)]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionIntro index={3} eyebrow={ABOUT_GALLERY.eyebrow} title={ABOUT_GALLERY.title} size="md" />
          <ButtonLink href={ABOUT_GALLERY.cta.href} className="self-start md:self-auto">
            {ABOUT_GALLERY.cta.label}
          </ButtonLink>
        </div>

        <div className="mt-[clamp(3rem,6vw,5rem)] grid gap-10 md:grid-cols-3 md:gap-6">
          {ABOUT_GALLERY.images.map((image, index) => (
            <Reveal key={image.caption} delay={index * 0.12} className={clsx(OFFSET_CLASS[index])}>
              <figure className="group m-0">
                <div className="relative aspect-[786/406] overflow-hidden rounded-[1.25rem] bg-beige-300 md:aspect-[4/5]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    placeholder="blur"
                    className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="mt-5 flex items-baseline gap-3">
                  <span className="eyebrow text-(--em)">{formatIndex(index + 1)}</span>
                  <span className="font-serif text-display-sm font-light">{image.caption}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
