import { Emphasis } from "@/components/ui/Emphasis/Emphasis";
import { Eyebrow } from "@/components/ui/Eyebrow/Eyebrow";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { ABOUT_WHY } from "@/content/about";
import { GapDiagram } from "@/features/about/GapDiagram/GapDiagram";

export function WhyWeExist() {
  return (
    <section className="surface-light bg-beige-100">
      <div className="shell grid gap-12 border-t border-(--line) py-[clamp(5rem,10vw,8rem)] lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
            <Eyebrow index={1}>{ABOUT_WHY.eyebrow}</Eyebrow>
            <h2 className="mt-6 font-serif text-display-lg">
              <Emphasis text={ABOUT_WHY.title} />
            </h2>
          </Reveal>
        </div>

        <div className="flex flex-col gap-12 lg:col-span-7 lg:col-start-6">
          <Reveal>
            <p className="text-lead text-(--muted)">{ABOUT_WHY.intro}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <GapDiagram />
          </Reveal>
          <Reveal>
            <p className="font-serif text-display-sm font-light">{ABOUT_WHY.resolution}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
