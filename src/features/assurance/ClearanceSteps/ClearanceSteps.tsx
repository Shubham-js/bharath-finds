import { Reveal } from "@/components/ui/Reveal/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro/SectionIntro";
import { ASSURANCE_PAGE } from "@/content/pages";
import { formatIndex } from "@/utils/text";

/** How a consignment is cleared, as four connected steps. */
export function ClearanceSteps() {
  const { clearance } = ASSURANCE_PAGE;

  return (
    <section className="surface-light bg-beige-100">
      <div className="shell py-[clamp(6rem,11vw,9rem)]">
        <SectionIntro index={3} eyebrow={clearance.eyebrow} title={clearance.title} size="md" />

        <ol className="relative mt-[clamp(3rem,6vw,5rem)] grid gap-10 md:grid-cols-4 md:gap-6">
          <span aria-hidden className="absolute top-5 right-0 left-0 hidden h-px bg-(--line) md:block" />
          {clearance.steps.map((step, index) => (
            <li key={step.title} className="relative">
              <Reveal delay={index * 0.12} className="flex gap-5 md:flex-col">
                <span className="relative z-10 grid size-10 flex-none place-items-center rounded-full bg-maroon-700 text-xs font-semibold text-beige-100 tabular-nums ring-8 ring-beige-100">
                  {formatIndex(index + 1)}
                </span>
                <div>
                  <h3 className="font-serif text-display-sm font-light">{step.title}</h3>
                  <p className="mt-3 max-w-[30ch] text-(--muted)">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
