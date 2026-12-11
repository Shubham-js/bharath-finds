import { clsx } from "clsx";

type LogoMarkProps = {
  className?: string;
  /** Stroke colour of the arrow. Defaults to the surface's --logo-accent. */
  accent?: string;
  title?: string;
};

/**
 * The Bharath Finds mark: a near-complete circle whose stem rises into an arrow.
 * Geometry is taken directly from the brand mark; the viewBox is cropped to its bounds.
 */
export function LogoMark({ className, accent = "var(--logo-accent)", title }: LogoMarkProps) {
  return (
    <svg
      viewBox="200 260 1380 1390"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth={118}>
        <path d="M800 520 A530 530 0 1 0 1330 1050" stroke="currentColor" />
        <path d="M1330 1050V330" stroke={accent} />
        <path d="M1150 520 1330 330 1510 520" stroke={accent} />
      </g>
    </svg>
  );
}

type LogoProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
};

/** Mark + stacked wordmark, as used in the header and footer. The wordmark is the one place the brand serif remains. */
export function Logo({ className, size = "md" }: LogoProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-3 font-wordmark leading-none",
        size === "sm" && "text-base",
        size === "md" && "text-[1.15rem]",
        size === "lg" && "text-[1.5rem]",
        className,
      )}
    >
      <LogoMark className="h-[2.15em] w-[2.15em] flex-none" />
      <span className="block border-l border-current/35 pl-3 leading-[1.05] font-light tracking-[-0.01em]">
        <span className="block">Bharath</span>
        <span className="block text-(--logo-accent)">Finds</span>
      </span>
    </span>
  );
}
