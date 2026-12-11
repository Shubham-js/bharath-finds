import { clsx } from "clsx";

import { ButtonLink } from "@/components/ui/Button/Button";
import { credentialIcons } from "@/components/ui/icons/icons";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro/SectionIntro";
import { CREDENTIALS, SHOWN_CREDENTIAL_GROUPS } from "@/content/credentials";
import { HOME_ASSURANCE } from "@/content/home";

/** Only the groups the site shows, the same switch as the Assurance page. */
const SHOWN_CREDENTIALS = CREDENTIALS.filter((credential) => SHOWN_CREDENTIAL_GROUPS.includes(credential.group));

export function AssurancePreview() {
  return (
    <section className="surface-light bg-beige-200">
      <div className="shell grid gap-14 py-section lg:grid-cols-12 lg:gap-10">
        <SectionIntro
          eyebrow={HOME_ASSURANCE.eyebrow}
          title={HOME_ASSURANCE.title}
          body={HOME_ASSURANCE.body}
          className="lg:col-span-5"
        >
          <ButtonLink href={HOME_ASSURANCE.cta.href} className="mt-2 self-start">
            {HOME_ASSURANCE.cta.label}
          </ButtonLink>
        </SectionIntro>

        <Reveal className="lg:col-span-7" delay={0.1}>
          {/* Three across only when that fills every row: an empty cell would show the hairline background. */}
          <ul
            className={clsx(
              "grid grid-cols-2 gap-px overflow-hidden rounded-[1.75rem] border border-(--line) bg-(--line)",
              SHOWN_CREDENTIALS.length % 3 === 0 && "sm:grid-cols-3",
            )}
          >
            {SHOWN_CREDENTIALS.map((credential) => (
              <li
                key={credential.abbr}
                className="group flex min-h-48 flex-col justify-between gap-8 bg-beige-200 p-5 transition-colors duration-500 hover:bg-beige-50 sm:p-7"
              >
                <span className="grid size-12 place-items-center rounded-full border border-maroon-700/20 text-maroon-500 transition-[rotate,background-color,color] duration-700 ease-out-expo group-hover:rotate-[20deg] group-hover:bg-maroon-700 group-hover:text-beige-100 [&_svg]:size-5">
                  {credentialIcons[credential.icon]}
                </span>
                <div>
                  <p className="text-h4 leading-tight">{credential.abbr}</p>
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
