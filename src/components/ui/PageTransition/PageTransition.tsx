import { ViewTransition, type ReactNode } from "react";

/** Transition type set by <TransitionLink>; CSS for the classes lives in globals.css. */
export const PAGE_TRANSITION_TYPE = "page";

const ENTER = { [PAGE_TRANSITION_TYPE]: "page-in", default: "none" };
const EXIT = { [PAGE_TRANSITION_TYPE]: "page-out", default: "none" };

/**
 * Wraps a route's content so in-app navigations cross-fade with a gentle rise.
 * Must sit in each page (not the layout): layouts persist, so enter/exit never fire there.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={ENTER} exit={EXIT} default="none">
      {children}
    </ViewTransition>
  );
}
