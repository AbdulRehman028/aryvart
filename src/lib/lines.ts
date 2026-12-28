/** Geometry for the flat "metro lines" that illustrate each page. */
export type Point = readonly [x: number, y: number, radius?: number];

const round = (value: number) => Math.round(value * 10) / 10;
const place = (x: number, y: number) => `${round(x)} ${round(y)}`;

/**
 * A line through `points` with rounded corners. `offset` moves the whole line
 * to its right-hand side, so a bundle keeps an even gap through every bend.
 */
export function route(points: readonly Point[], offset = 0, radius = 70) {
  const heading = points.slice(1).map(([x, y], index) => {
    const [px, py] = points[index];
    const length = Math.hypot(x - px, y - py);
    return [(x - px) / length, (y - py) / length] as const;
  });
  let path = "";
  points.forEach(([x, y, bend = radius], index) => {
    const from = heading[index - 1];
    const to = heading[index];
    if (!from || !to) {
      const [dx, dy] = (to ?? from)!;
      path += `${index ? "L" : "M"}${place(x - dy * offset, y + dx * offset)}`;
      return;
    }
    const cos = from[0] * to[0] + from[1] * to[1];
    const turn = Math.sign(from[0] * to[1] - from[1] * to[0]);
    const cx = x + ((-from[1] - to[1]) * offset) / (1 + cos);
    const cy = y + ((from[0] + to[0]) * offset) / (1 + cos);
    const r = Math.max(1, bend - turn * offset);
    const cut = r * Math.sqrt((1 - cos) / (1 + cos));
    path += `L${place(cx - from[0] * cut, cy - from[1] * cut)}`;
    path += `A${round(r)} ${round(r)} 0 0 ${turn > 0 ? 1 : 0} ${place(cx + to[0] * cut, cy + to[1] * cut)}`;
  });
  return path;
}

type Spot = readonly [number, number];
/** A smooth curve through every point, sampled finely enough to draw. */
export function curve(points: readonly Spot[], steps = 24): Spot[] {
  const result: Spot[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p = [points[i - 1] ?? points[i], points[i], points[i + 1]];
    p.push(points[i + 2] ?? points[i + 1]);
    for (let step = 0; step < steps; step++) {
      const t = step / steps;
      const mix = (axis: 0 | 1) =>
        0.5 *
        (2 * p[1][axis] +
          (p[2][axis] - p[0][axis]) * t +
          (2 * p[0][axis] - 5 * p[1][axis] + 4 * p[2][axis] - p[3][axis]) *
            t *
            t +
          (3 * p[1][axis] - p[0][axis] - 3 * p[2][axis] + p[3][axis]) *
            t *
            t *
            t);
      result.push([mix(0), mix(1)]);
    }
  }
  result.push(points[points.length - 1]);
  return result;
}
export const trace = (spots: readonly Spot[]) =>
  "M" + spots.map(([x, y]) => place(x, y)).join("L");

/** A gap in the line below, and a slightly longer piece that hides its ends. */
export type Over = readonly [gap: string, piece: string];
/** Pieces to draw again on top, so a line passes over and under itself. */
export function weave(spots: readonly Spot[], reach = 34) {
  const hits: number[] = [];
  for (let i = 0; i < spots.length - 1; i++)
    for (let j = 0; j < spots.length - 1; j++) {
      if (Math.abs(i - j) < 3) continue;
      const [[ax, ay], [bx, by]] = [spots[i], spots[i + 1]];
      const [[cx, cy], [dx, dy]] = [spots[j], spots[j + 1]];
      const base = (bx - ax) * (dy - cy) - (by - ay) * (dx - cx);
      const t = ((cx - ax) * (dy - cy) - (cy - ay) * (dx - cx)) / base;
      const u = ((cx - ax) * (by - ay) - (cy - ay) * (bx - ax)) / base;
      if (t >= 0 && t < 1 && u >= 0 && u < 1) hits.push(i);
    }
  return hits
    .filter((_, order) => order % 2 === 0)
    .map((hit): Over => {
      const [x, y] = spots[hit];
      const around = (limit: number) => {
        const near = ([px, py]: Spot) => Math.hypot(px - x, py - y) < limit;
        let from = hit;
        let to = hit;
        while (from > 0 && near(spots[from])) from--;
        while (to < spots.length - 1 && near(spots[to])) to++;
        return trace(spots.slice(from, to + 1));
      };
      return [around(reach), around(reach + 8)];
    });
}
