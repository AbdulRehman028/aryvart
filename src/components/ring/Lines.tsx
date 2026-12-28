import type { CSSProperties, ReactNode } from "react";
import type { Over } from "@/lib/lines";
import { Icon, type IconName } from "./Icon";

export const colors = {
  yellow: "#ffc915",
  orange: "#f68b2c",
  red: "#e3172b",
  magenta: "#c9126c",
  sky: "#4db1f0",
  blue: "#0f6cc4",
  ink: "#15164f",
  white: "#ffffff",
};
const paint = (color: Line["color"]) =>
  color in colors ? colors[color as keyof typeof colors] : color;
export interface Line {
  d: string;
  color: keyof typeof colors | `#${string}`;
  /** Drawn again on top with an edge in the background colour. */
  over?: Over[];
  /** Seconds the train takes from one end to the other. */
  pace?: number;
  back?: boolean;
}

/** Flat lines in a 560 x 460 box. They may run past it, to the page's edge. */
export function Lines({
  lines,
  width = 26,
}: {
  lines: Line[];
  width?: number;
}) {
  return (
    <svg className="lines" viewBox="0 0 560 460" aria-hidden="true">
      <g fill="none" strokeWidth={width}>
        {lines.map(({ d, color }, index) => (
          <path key={index} d={d} stroke={paint(color)} />
        ))}
        {lines.flatMap(({ color, over = [] }) =>
          over.map(([gap, piece]) => (
            <g key={piece}>
              <path className="line-gap" d={gap} strokeWidth={width + 12} />
              <path d={piece} stroke={paint(color)} />
            </g>
          )),
        )}
      </g>
      {lines.map(({ d, color, pace = 9, back }, index) => (
        <path
          key={index}
          className={`train ${back ? "is-back" : ""}`}
          d={d}
          pathLength={100}
          stroke={
            ["#ffffff", colors.yellow].includes(paint(color))
              ? colors.ink
              : "#fff"
          }
          strokeWidth={width * 0.34}
          style={{
            animationDuration: `${pace}s`,
            animationDelay: `${index * -2.3}s`,
          }}
        />
      ))}
    </svg>
  );
}

/** Something that sits on the lines, centred on a point of the same box. */
export function Stop({
  x,
  y,
  className = "",
  icon,
  children,
}: {
  x: number;
  y: number;
  className?: string;
  icon?: IconName;
  children?: ReactNode;
}) {
  const at = { "--x": x, "--y": y } as CSSProperties;
  return (
    <span className={`stop ${className}`} style={at}>
      {icon && <Icon name={icon} />}
      {children}
    </span>
  );
}
