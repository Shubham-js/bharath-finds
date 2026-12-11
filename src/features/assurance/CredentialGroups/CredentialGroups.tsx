import { clsx } from "clsx";

import { Emphasis } from "@/components/ui/Emphasis/Emphasis";
import { Eyebrow } from "@/components/ui/Eyebrow/Eyebrow";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { CREDENTIALS, SHOWN_CREDENTIAL_GROUPS } from "@/content/credentials";
import { ASSURANCE_PAGE } from "@/content/pages";
import { CredentialCard } from "@/features/assurance/CredentialCard/CredentialCard";

export function CredentialGroups() {
  return (
    <section className="surface-light bg-beige-200">
      <div className="shell flex flex-col gap-section py-section">
        {SHOWN_CREDENTIAL_GROUPS.map((group) => {
          const copy = ASSURANCE_PAGE.groups[group];
          const items = CREDENTIALS.filter((credential) => credential.group === group);

          return (
            <div key={group} className="grid gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-3">
                <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
                  <Eyebrow>{copy.eyebrow}</Eyebrow>
                  <h2 className="mt-5 text-h2">
                    <Emphasis text={copy.title} />
                  </h2>
                </div>
              </Reveal>
              <ul
                className={clsx(
                  "grid gap-4 sm:grid-cols-2 lg:col-span-9",
                  items.length > 2 && "xl:grid-cols-2",
                )}
              >
                {items.map((credential, index) => (
                  <li key={credential.abbr}>
                    <Reveal delay={(index % 2) * 0.1} className="h-full">
                      <CredentialCard credential={credential} />
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
