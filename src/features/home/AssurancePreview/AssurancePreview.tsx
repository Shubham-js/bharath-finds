import { ButtonLink } from "@/components/ui/Button/Button";
import { credentialIcons } from "@/components/ui/icons/icons";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro/SectionIntro";
import { CREDENTIALS } from "@/content/credentials";
import { HOME_ASSURANCE } from "@/content/home";

export function AssurancePreview() {
  return (
    <section className="surface-light bg-beige-200">
      <div className="shell grid gap-14 py-[clamp(6rem,11vw,9rem)] lg:grid-cols-12 lg:gap-10">
        <SectionIntro
          // 4 while the journey section (normally 04) is hidden on the home page; 5 when it returns.
          index={4}
          eyebrow={HOME_ASSURANCE.eyebrow}
          title={HOME_ASSURANCE.title}
          body={HOME_ASSURANCE.body}
          size="md"
          className="lg:col-span-5"
        >
          <ButtonLink href={HOME_ASSURANCE.cta.href} className="mt-2 self-start">
            {HOME_ASSURANCE.cta.label}
          </ButtonLink>
        </SectionIntro>

        <Reveal className="lg:col-span-7" delay={0.1}>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.75rem] border border-(--line) bg-(--line) sm:grid-cols-3">
            {CREDENTIALS.map((credential) => (
              <li
                key={credential.abbr}
                className="group flex min-h-48 flex-col justify-between gap-8 bg-beige-200 p-5 transition-colors duration-500 hover:bg-beige-50 sm:p-7"
              >
                <span className="grid size-12 place-items-center rounded-full border border-maroon-700/20 text-maroon-500 transition-[rotate,background-color,color] duration-700 ease-out-expo group-hover:rotate-[20deg] group-hover:bg-maroon-700 group-hover:text-beige-100 [&_svg]:size-5">
                  {credentialIcons[credential.icon]}
                </span>
                <div>
                  <p className="font-serif text-[clamp(1.3rem,2vw,1.75rem)] leading-tight">{credential.abbr}</p>
                  <p className="mt-1.5 line-clamp-2 text-sm text-(--muted)">{credential.fullName}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
