import Link from "next/link";
import type { ComponentProps } from "react";

import { PAGE_TRANSITION_TYPE } from "@/components/ui/PageTransition/PageTransition";

/** Internal link that tags its navigation so <PageTransition> animates the route change. */
export function TransitionLink(props: ComponentProps<typeof Link>) {
  return <Link transitionTypes={[PAGE_TRANSITION_TYPE]} {...props} />;
}
