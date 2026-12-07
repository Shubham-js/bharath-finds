import { Emphasis } from "@/components/ui/Emphasis/Emphasis";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { ORIGINS_PAGE } from "@/content/pages";

/** Why we show the journey, closing on the line the page is built around. */
export function Narrative() {
  return (
    <section className="surface-dark bg-maroon-800">
      <div className="shell py-[clamp(4rem,8vw,6rem)]">
        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          {ORIGINS_PAGE.narrative.map((paragraph, index) => (
            <Reveal key={paragraph} delay={index * 0.1}>
              <p className="text-lead text-(--muted)">{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-[clamp(5rem,10vw,8rem)] max-w-4xl text-center">
          <span aria-hidden className="block font-serif text-[6rem] leading-[0.5] text-brass/60">
            “
          </span>
          <blockquote className="mt-4 font-serif text-display-lg font-light">
            <Emphasis text={ORIGINS_PAGE.quote} />
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
