import { ButtonLink } from "@/components/ui/Button/Button";
import { Emphasis } from "@/components/ui/Emphasis/Emphasis";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { ENQUIRE_TOPICS } from "@/constants/routes";
import { ASSURANCE_PAGE } from "@/content/pages";
import { enquireAboutTopic } from "@/utils/url";

/** The documents request, which prefills the enquiry form with the right message. */
export function DocumentsBand() {
  const { documents } = ASSURANCE_PAGE;

  return (
    <section className="surface-dark relative isolate overflow-hidden bg-maroon-800">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_80%_at_100%_0%,var(--color-maroon-600)_0%,transparent_70%)]"
      />
      <Reveal className="shell flex flex-col items-start gap-6 py-section">
        <h2 className="max-w-[26ch] text-h2">
          <Emphasis text={documents.title} />
        </h2>
        <p className="max-w-[46ch] text-lead text-(--muted)">{documents.body}</p>
        <ButtonLink href={enquireAboutTopic(ENQUIRE_TOPICS.documents)} variant="light" className="mt-2">
          {documents.ctaLabel}
        </ButtonLink>
      </Reveal>
    </section>
  );
}
