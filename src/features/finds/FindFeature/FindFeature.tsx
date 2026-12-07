import { clsx } from "clsx";

import { ButtonLink } from "@/components/ui/Button/Button";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { ROUTES } from "@/constants/routes";
import type { Find } from "@/content/finds";
import { ImageCarousel } from "@/features/finds/ImageCarousel/ImageCarousel";
import { formatIndex } from "@/utils/text";
import { enquireAboutProduct } from "@/utils/url";

import { FIND_FEATURE_COPY, FIND_FEATURE_TEST_IDS } from "./constant";

type Props = {
  find: Find;
  index: number;
};

/** A find presented as an editorial spread: photographs on one side, the specification on the other. */
export function FindFeature({ find, index }: Props) {
  const isReversed = index % 2 === 1;

  return (
    <article
      id={find.slug}
      data-test={FIND_FEATURE_TEST_IDS.root}
      className="grid scroll-mt-[calc(var(--header-h)+2rem)] gap-10 lg:grid-cols-12 lg:gap-12"
    >
      <Reveal className={clsx("lg:col-span-5", isReversed && "lg:order-last lg:col-start-8")}>
        <ImageCarousel
          name={find.name}
          images={find.images}
          sizes="(min-width: 1024px) 38vw, 100vw"
          className="arch-round aspect-[4/5]"
        />
      </Reveal>

      <Reveal delay={0.1} className={clsx("flex flex-col lg:col-span-6", isReversed ? "lg:col-start-1" : "lg:col-start-7")}>
        <p className="eyebrow flex items-center gap-3 text-(--muted)">
          <span className="text-(--em) tabular-nums">{formatIndex(index + 1)}</span>
          <span aria-hidden className="h-px w-8 bg-current opacity-40" />
          {find.category}
        </p>

        <h2 className="mt-6 font-serif text-display-xl">
          {find.name}
          {find.localName ? (
            <span className="mt-3 block text-display-sm">
              <em>{find.localName}</em>
            </span>
          ) : null}
        </h2>

        <p className="mt-5 text-sm font-semibold text-(--em)">
          {find.region} · {find.availability}
        </p>
        <p className="mt-6 max-w-[48ch] text-lead text-(--muted)">{find.description}</p>

        <dl className="mt-10 grid border-t border-(--line) sm:grid-cols-2 sm:gap-x-10">
          {find.specs.map((spec) => (
            <div key={spec.label} className="flex items-baseline justify-between gap-6 border-b border-(--line) py-4">
              <dt className="eyebrow text-(--muted)">{spec.label}</dt>
              <dd className="text-right font-medium">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <ul aria-label={FIND_FEATURE_COPY.tagsLabel} className="mt-8 flex flex-wrap gap-2">
          {find.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-(--line) px-4 py-1.5 text-sm">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={enquireAboutProduct(find.name)} data-test={FIND_FEATURE_TEST_IDS.enquire}>
            {FIND_FEATURE_COPY.enquire}
          </ButtonLink>
          <ButtonLink href={ROUTES.origins} variant="ghost">
            {FIND_FEATURE_COPY.origin}
          </ButtonLink>
        </div>
      </Reveal>
    </article>
  );
}
