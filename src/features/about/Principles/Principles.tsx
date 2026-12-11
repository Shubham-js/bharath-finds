import { Reveal } from "@/components/ui/Reveal/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro/SectionIntro";
import { ABOUT_PRINCIPLES } from "@/content/about";
import { formatIndex } from "@/utils/text";

export function Principles() {
  return (
    <section className="surface-dark bg-maroon-800">
      <div className="shell py-section">
        <SectionIntro eyebrow={ABOUT_PRINCIPLES.eyebrow} title={ABOUT_PRINCIPLES.title} />

        <ol className="mt-stack border-t border-(--line)">
          {ABOUT_PRINCIPLES.items.map((principle, index) => (
            <li key={principle.title} className="border-b border-(--line)">
              <Reveal
                delay={index * 0.05}
                className="group grid gap-3 py-8 transition-colors duration-700 hover:bg-beige-100/[0.03] md:grid-cols-12 md:gap-8"
              >
                <span className="eyebrow pt-2 text-brass tabular-nums md:col-span-1">{formatIndex(index + 1)}</span>
                <div className="transition-transform duration-700 ease-out-expo group-hover:translate-x-2 md:col-span-11">
                  <h3 className="text-h4">{principle.title}</h3>
                  <p className="mt-3 max-w-[52ch] text-(--muted)">{principle.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
