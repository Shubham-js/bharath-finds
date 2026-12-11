import { clsx } from "clsx";

type Props = {
  children: string;
  className?: string;
};

/** The uppercase label that opens a section (`eyebrow-lg`); item labels use the smaller `.eyebrow`. */
export function Eyebrow({ children, className }: Props) {
  return <p className={clsx("eyebrow-lg text-(--muted)", className)}>{children}</p>;
}
