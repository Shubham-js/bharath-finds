import { Emphasis } from "@/components/ui/Emphasis/Emphasis";
import { Eyebrow } from "@/components/ui/Eyebrow/Eyebrow";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { ABOUT_WHY } from "@/content/about";
import { GapDiagram } from "@/features/about/GapDiagram/GapDiagram";

export function WhyWeExist() {
  return (
    <section className="surface-light bg-beige-100">
      <div className="shell grid gap-12 border-t border-(--line) py-section lg:grid-cols-12 lg:items-center lg:gap-10">
        <Reveal className="lg:col-span-5">
          <Eyebrow>{ABOUT_WHY.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-h2">
            <Emphasis text={ABOUT_WHY.title} />
          </h2>
          <p className="mt-6 max-w-[46ch] text-lead text-(--muted)">{ABOUT_WHY.intro}</p>
          <p className="mt-8 max-w-[34ch] text-h4 font-normal">{ABOUT_WHY.resolution}</p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <GapDiagram />
        </Reveal>
      </div>
    </section>
  );
}
