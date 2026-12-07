import { LogoMark } from "@/components/brand/Logo/Logo";
import { ButtonLink } from "@/components/ui/Button/Button";
import { Emphasis } from "@/components/ui/Emphasis/Emphasis";
import { Eyebrow } from "@/components/ui/Eyebrow/Eyebrow";
import { Plus } from "@/components/ui/icons/icons";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { FINDS_PAGE } from "@/content/pages";

/** An empty arch waiting for the next find: the invitation to source on request. */
export function RequestFind() {
  const { request } = FINDS_PAGE;

  return (
    <Reveal className="grid items-center gap-10 rounded-[2rem] border border-(--line) bg-beige-200 p-6 sm:p-10 md:grid-cols-12 lg:p-14">
      <div className="md:col-span-4">
        <div className="arch-round relative mx-auto grid aspect-[4/5] max-w-[16rem] place-items-center border-2 border-dashed border-maroon-700/25 text-maroon-700/40">
          <Plus className="size-10" />
          <LogoMark className="absolute bottom-6 size-8 opacity-60" />
        </div>
      </div>
      <div className="md:col-span-7 md:col-start-6">
        <Eyebrow>{request.eyebrow}</Eyebrow>
        <h2 className="mt-6 font-serif text-display-lg">
          <Emphasis text={request.title} />
        </h2>
        <p className="mt-6 max-w-[46ch] text-lead text-(--muted)">{request.body}</p>
        <ButtonLink href={request.cta.href} className="mt-10">
          {request.cta.label}
        </ButtonLink>
      </div>
    </Reveal>
  );
}
