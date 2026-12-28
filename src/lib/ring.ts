/** The six ribbons of the Aryvart logo. Angles run anticlockwise from the right. */
export const ribbons = [
  { id: "yellow", from: 11, to: 83, color: "#ffc915", fold: "#f39a12" },
  { id: "orange", from: 83, to: 142, color: "#f47b1f", fold: "#dc3f1f" },
  { id: "red", from: 142, to: 192, color: "#e3172b", fold: "#a90f22" },
  { id: "blue", from: 192, to: 264, color: "#2b9be0", fold: "#135fae" },
  { id: "navy", from: 264, to: 322, color: "#1f2275", fold: "#0c0d45" },
  { id: "magenta", from: 322, to: 371, color: "#c9126c", fold: "#8a0c50" },
] as const;
export type RibbonId = (typeof ribbons)[number]["id"];

const round = (value: number) => Math.round(value * 100) / 100;
export function ringPoint(angle: number, radius: number) {
  const radians = (angle * Math.PI) / 180;
  return [
    round(100 + Math.cos(radians) * radius),
    round(100 - Math.sin(radians) * radius),
  ] as const;
}
/** One ribbon in a 200 × 200 box, with the logo's slanted ends. */
export function ribbonPath(from: number, to: number, outer = 96, inner = 66) {
  const slant = 11;
  const [ax, ay] = ringPoint(from, outer);
  const [bx, by] = ringPoint(to, outer);
  const [cx, cy] = ringPoint(to + slant, inner);
  const [dx, dy] = ringPoint(from + slant, inner);
  return `M${ax} ${ay}A${outer} ${outer} 0 0 0 ${bx} ${by}L${cx} ${cy}A${inner} ${inner} 0 0 1 ${dx} ${dy}Z`;
}
