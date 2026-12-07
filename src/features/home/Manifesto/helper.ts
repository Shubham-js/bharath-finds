/** Splits the manifesto statement into words, each revealed in turn as the reader scrolls. */
export function splitIntoWords(text: string): string[] {
  return text.split(/\s+/).filter(Boolean);
}

/** The scroll-progress window in which word `index` of `total` fades in. Windows overlap for a soft wave. */
export function getTokenRange(index: number, total: number, overlap = 3): [number, number] {
  if (total <= 0) return [0, 1];
  const start = index / total;
  const end = Math.min(1, (index + overlap) / total);
  return [start, end];
}
