import { ArchImage } from "@/components/ui/ArchImage/ArchImage";
import { ButtonLink } from "@/components/ui/Button/Button";
import { Emphasis } from "@/components/ui/Emphasis/Emphasis";
import { Eyebrow } from "@/components/ui/Eyebrow/Eyebrow";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import type { Find } from "@/content/finds";
import { ORIGINS_PAGE } from "@/content/pages";
import { fillTemplate } from "@/utils/text";

type Props = {
  find: Find;
};

/** Where the current find comes from, linking back to it. */
export function CurrentOrigin({ find }: Props) {
  const { current } = ORIGINS_PAGE;
  const title = fillTemplate(current.titleTemplate, { name: find.name, region: find.region });

  return (
    <section className="surface-light bg-beige-100">
      <Reveal className="shell grid items-center gap-12 py-[clamp(5rem,10vw,8rem)] md:grid-cols-12">
        <ArchImage
          image={find.images[1] ?? find.images[0]}
          shape="ogee"
          sizes="(min-width: 768px) 30vw, 80vw"
          className="mx-auto aspect-[4/5.2] w-full max-w-[20rem] md:col-span-4"
        />
        <div className="md:col-span-7 md:col-start-6">
          <Eyebrow>{current.eyebrow}</Eyebrow>
          <h2 className="mt-6 font-serif text-display-lg">
            <Emphasis text={title} />
          </h2>
          <p className="mt-6 max-w-[46ch] text-lead text-(--muted)">{find.availability}.</p>
          <ButtonLink href={current.cta.href} className="mt-10">
            {current.cta.label}
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
