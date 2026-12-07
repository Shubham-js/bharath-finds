import { clsx } from "clsx";
import type { ComponentProps, ReactNode } from "react";

import { ArrowRight } from "@/components/ui/icons/icons";
import { TransitionLink } from "@/components/ui/TransitionLink/TransitionLink";

type Variant = "primary" | "light" | "ghost";

const variantClass: Record<Variant, string | undefined> = {
  primary: undefined,
  light: "btn-light",
  ghost: "btn-ghost",
};

type CommonProps = {
  variant?: Variant;
  /** Show the circular arrow chip. On by default for primary and light. */
  icon?: boolean | ReactNode;
  children: ReactNode;
  className?: string;
};

function Inner({ icon, variant, children }: Pick<CommonProps, "icon" | "variant" | "children">) {
  const showIcon = icon ?? variant !== "ghost";
  return (
    <>
      <span>{children}</span>
      {showIcon ? (
        <span className="btn-icon">{icon === true || icon === undefined ? <ArrowRight /> : icon}</span>
      ) : null}
    </>
  );
}

export function ButtonLink({
  variant = "primary",
  icon,
  children,
  className,
  ...props
}: CommonProps & Omit<ComponentProps<typeof TransitionLink>, "children" | "className">) {
  return (
    <TransitionLink className={clsx("btn", variantClass[variant], className)} {...props}>
      <Inner icon={icon} variant={variant}>
        {children}
      </Inner>
    </TransitionLink>
  );
}

export function Button({
  variant = "primary",
  icon,
  children,
  className,
  ...props
}: CommonProps & Omit<ComponentProps<"button">, "children" | "className">) {
  return (
    <button className={clsx("btn", variantClass[variant], className)} {...props}>
      <Inner icon={icon} variant={variant}>
        {children}
      </Inner>
    </button>
  );
}
