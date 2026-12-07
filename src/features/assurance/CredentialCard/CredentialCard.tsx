import { credentialIcons } from "@/components/ui/icons/icons";
import type { Credential } from "@/content/credentials";
import { ASSURANCE_PAGE } from "@/content/pages";

type Props = {
  credential: Credential;
};

/** A credential styled like a certificate: inset double rule, a seal, and its reference line. */
export function CredentialCard({ credential }: Props) {
  return (
    <article className="group relative flex h-full flex-col rounded-[1.5rem] bg-beige-50 p-2 shadow-[0_1px_0_rgb(74_30_43/0.08)] transition-[translate,box-shadow] duration-700 ease-out-expo hover:-translate-y-1 hover:shadow-[0_30px_60px_-35px_rgb(40_14_23/0.45)]">
      <div className="flex h-full flex-col gap-8 rounded-[1.1rem] border border-(--line) p-6 sm:p-8">
        <div className="flex items-start justify-between gap-6">
          <div>
            <h3 className="font-serif text-[clamp(1.75rem,2.6vw,2.4rem)] leading-none">{credential.abbr}</h3>
            <p className="mt-3 max-w-[28ch] text-sm leading-snug text-(--muted)">{credential.fullName}</p>
          </div>
          <span className="relative grid size-16 flex-none place-items-center rounded-full text-maroon-500 [&_svg]:size-6">
            <span
              aria-hidden
              className="absolute inset-0 rounded-full border border-dashed border-maroon-500/40 transition-transform duration-[1.4s] ease-out-expo group-hover:rotate-90"
            />
            <span aria-hidden className="absolute inset-1.5 rounded-full bg-maroon-700/[0.06]" />
            <span className="relative">{credentialIcons[credential.icon]}</span>
          </span>
        </div>

        <p className="flex-1 text-(--muted)">{credential.description}</p>

        {credential.reference ? (
          <div className="border-t border-(--line) pt-4">
            <p className="eyebrow text-(--muted)">{ASSURANCE_PAGE.referenceLabel}</p>
            <p className="mt-1 font-medium text-maroon-500">{credential.reference}</p>
          </div>
        ) : null}
      </div>
    </article>
  );
}
