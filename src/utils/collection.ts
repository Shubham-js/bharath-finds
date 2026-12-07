/** Wraps any integer into [0, length): -1 → length - 1, length → 0. */
export function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

/** Clamps an index into [0, length - 1]. */
export function clampIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return Math.min(Math.max(index, 0), length - 1);
}

const NEXT_KEYS = new Set(["ArrowDown", "ArrowRight"]);
const PREVIOUS_KEYS = new Set(["ArrowUp", "ArrowLeft"]);

/**
 * Roving-focus keyboard model shared by tab lists (WAI-ARIA tabs pattern).
 * Returns the index to activate, or null when the key is not a navigation key.
 */
export function getRovingIndex(key: string, current: number, length: number): number | null {
  if (NEXT_KEYS.has(key)) return wrapIndex(current + 1, length);
  if (PREVIOUS_KEYS.has(key)) return wrapIndex(current - 1, length);
  if (key === "Home") return 0;
  if (key === "End") return Math.max(length - 1, 0);
  return null;
}

/** Groups items by a key, in the order each key is first seen: `[[key, items], …]`. */
export function groupBy<T, K>(items: readonly T[], keyOf: (item: T) => K): Array<[K, T[]]> {
  const groups = new Map<K, T[]>();
  for (const item of items) {
    const key = keyOf(item);
    const group = groups.get(key);
    if (group) group.push(item);
    else groups.set(key, [item]);
  }
  return [...groups];
}
