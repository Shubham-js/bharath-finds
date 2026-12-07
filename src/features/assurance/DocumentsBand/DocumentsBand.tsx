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
      <Reveal className="shell grid gap-10 py-[clamp(5rem,10vw,8rem)] lg:grid-cols-12 lg:items-end">
        <h2 className="font-serif text-display-lg lg:col-span-7">
          <Emphasis text={documents.title} />
        </h2>
        <div className="flex flex-col items-start gap-8 lg:col-span-4 lg:col-start-9">
          <p className="text-lead text-(--muted)">{documents.body}</p>
          <ButtonLink href={enquireAboutTopic(ENQUIRE_TOPICS.documents)} variant="light">
            {documents.ctaLabel}
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
