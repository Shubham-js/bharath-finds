export type EmphasisSegment = {
  text: string;
  emphasis: boolean;
};

const EMPHASIS_PATTERN = /\*([^*]+)\*/g;

/**
 * Splits copy written as "Every find has an *origin.*" into plain and emphasised runs.
 * Content stays plain strings; components decide how emphasis is rendered.
 */
export function parseEmphasis(source: string): EmphasisSegment[] {
  const segments: EmphasisSegment[] = [];
  let cursor = 0;

  for (const match of source.matchAll(EMPHASIS_PATTERN)) {
    const start = match.index;
    if (start > cursor) {
      segments.push({ text: source.slice(cursor, start), emphasis: false });
    }
    segments.push({ text: match[1], emphasis: true });
    cursor = start + match[0].length;
  }

  if (cursor < source.length) {
    segments.push({ text: source.slice(cursor), emphasis: false });
  }

  return segments;
}

/** The same copy with emphasis markers removed, for metadata, aria labels and emails. */
export function stripEmphasis(source: string): string {
  return source.replace(EMPHASIS_PATTERN, "$1");
}

/** Zero-pads a 1-based position for editorial numbering: 1 → "01". */
export function formatIndex(position: number, width = 2): string {
  return String(position).padStart(width, "0");
}

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/** Escapes user-supplied text before it is interpolated into HTML (e.g. enquiry emails). */
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}

/** Fills `{key}` placeholders in content templates: fillTemplate("{name}, from {region}", {...}). */
export function fillTemplate(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (placeholder, key: string) => values[key] ?? placeholder);
}
