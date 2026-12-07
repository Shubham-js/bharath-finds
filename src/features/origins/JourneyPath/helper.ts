export type Point = {
  x: number;
  y: number;
};

/** Horizontal position of each stop as a fraction of the width: alternating left and right. */
export const STOP_COLUMNS = [0.24, 0.76] as const;

/** Centre point of every stop for a path area of the given size. */
export function getStopPoints(count: number, width: number, height: number): Point[] {
  if (count <= 0) return [];
  const rowHeight = height / count;
  return Array.from({ length: count }, (_, index) => ({
    x: width * STOP_COLUMNS[index % STOP_COLUMNS.length],
    y: rowHeight * (index + 0.5),
  }));
}

const round = (value: number) => Math.round(value * 10) / 10;

/**
 * A smooth S-curve that drops in above the first stop, passes through every stop and leaves
 * straight down from the last. Control points sit vertically above/below each point, so the
 * line always meets a stop travelling vertically and never cuts across a stop's text.
 */
export function buildWindingPath(points: readonly Point[], height: number): string {
  if (points.length === 0) return "";

  const first = points[0];
  const last = points[points.length - 1];
  const nodes: Point[] = [{ x: first.x, y: 0 }, ...points, { x: last.x, y: height }];
  const [start, ...rest] = nodes;
  let d = `M${round(start.x)} ${round(start.y)}`;

  rest.forEach((point, index) => {
    const previous = nodes[index];
    const bend = (point.y - previous.y) / 2;
    d += ` C${round(previous.x)} ${round(previous.y + bend)} ${round(point.x)} ${round(point.y - bend)} ${round(point.x)} ${round(point.y)}`;
  });

  return d;
}
