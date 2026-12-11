import { Reveal } from "@/components/ui/Reveal/Reveal";
import { TransitionLink } from "@/components/ui/TransitionLink/TransitionLink";
import type { Find } from "@/content/finds";
import { ImageCarousel } from "@/features/finds/ImageCarousel/ImageCarousel";
import { enquireAboutProduct } from "@/utils/url";

import { FIND_CARD_COPY, FIND_CARD_IMAGE_SIZES, FIND_CARD_TEST_IDS } from "./constant";

type Props = {
  find: Find;
  /** Placement within the catalogue grid, such as the stagger of alternate columns */
  className?: string;
};

/** A find in the catalogue grid: its photographs, then name, origin, description, the forms it comes in and an enquiry link. */
export function FindCard({ find, className }: Props) {
  return (
    <Reveal className={className}>
      <article id={find.slug} data-test={FIND_CARD_TEST_IDS.root} className="scroll-mt-[calc(var(--header-h)+2rem)]">
        <ImageCarousel
          name={find.name}
          images={find.images}
          sizes={FIND_CARD_IMAGE_SIZES}
          className="aspect-[4/5] border-2 border-(--line)"
        />

        <h2 className="mt-[1.1rem] mb-[0.2rem] text-h4 leading-[1.1]">
          {find.name}
        </h2>
        <p className="mb-2 text-[0.9rem] font-medium text-terracotta">
          {find.region} · {find.availability}
        </p>
        <p className="mb-[1em] text-[0.95rem] text-(--muted)">{find.description}</p>

        <ul aria-label={FIND_CARD_COPY.tagsLabel} className="mb-4 flex flex-wrap gap-[0.4rem]">
          {find.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-maroon-700/25 px-[0.7rem] py-[0.15rem] text-[0.82rem]">
              {tag}
            </li>
          ))}
        </ul>

        <TransitionLink
          href={enquireAboutProduct(find.name)}
          data-test={FIND_CARD_TEST_IDS.enquire}
          className="inline-block border-b border-current pb-0.5 text-[0.95rem] font-semibold transition-colors duration-300 hover:text-terracotta"
        >
          {FIND_CARD_COPY.enquire}
        </TransitionLink>
      </article>
    </Reveal>
  );
}
