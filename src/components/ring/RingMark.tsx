import { useId } from "react";
import { ribbonPath, ribbons, ringPoint } from "@/lib/ring";

/** The logo's ring, drawn flat. `shown` limits it to the first ribbons. */
export function RingMark({
  className = "",
  shown = ribbons.length,
}: {
  className?: string;
  shown?: number;
}) {
  const id = useId().replace(/[^\w-]/g, "");
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        {ribbons.map((item) => {
          const [x1, y1] = ringPoint(item.from, 82);
          const [x2, y2] = ringPoint(item.to, 82);
          return (
            <linearGradient
              key={item.id}
              id={`${id}-${item.id}`}
              gradientUnits="userSpaceOnUse"
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
            >
              <stop offset="0" stopColor={item.fold} />
              <stop offset="0.55" stopColor={item.color} />
              <stop offset="1" stopColor={item.color} />
            </linearGradient>
          );
        })}
      </defs>
      {ribbons.map((item, index) =>
        index < shown ? (
          <path
            key={item.id}
            d={ribbonPath(item.from, item.to)}
            fill={`url(#${id}-${item.id})`}
          />
        ) : (
          <path
            key={item.id}
            className="ribbon-empty"
            d={ribbonPath(item.from + 2, item.to - 2, 95, 67)}
          />
        ),
      )}
    </svg>
  );
}
export function Brand() {
  return (
    <>
      <RingMark className="brand-mark" />
      <span className="brand-name">Aryvart</span>
    </>
  );
}
