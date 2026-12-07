import { Fragment } from "react";

import { parseEmphasis } from "@/utils/text";

type Props = {
  /** Copy with `*emphasis*` markers, e.g. "Every find has an *origin.*" */
  text: string;
};

/** Renders content copy, turning `*marked*` runs into <em>. Segments are static, so index keys are stable. */
export function Emphasis({ text }: Props) {
  return (
    <>
      {parseEmphasis(text).map((segment, index) =>
        segment.emphasis ? (
          <em key={index}>{segment.text}</em>
        ) : (
          <Fragment key={index}>{segment.text}</Fragment>
        ),
      )}
    </>
  );
}
