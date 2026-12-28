import type { ReactNode } from "react";
import { ecosystem, getHome, type Locale } from "@/content";
import { curve, route, trace, weave, type Over, type Point } from "@/lib/lines";
import { Lines, Stop, type Line } from "./Lines";
import { ribbons, type RibbonId } from "@/lib/ring";
import { Person } from "./Person";
import { RingMark } from "./RingMark";

/** Each page takes one colour from the ring. */
export const pageTones = {
  solutions: "blue",
  technology: "navy",
  industries: "orange",
  about: "yellow",
  partners: "magenta",
  resources: "red",
  products: "pale",
  contact: "pale",
} as const;
export type ArtPage = keyof typeof pageTones;
export const hasArt = (slug: string): slug is ArtPage => slug in pageTones;

/** Far enough to leave the widest screen; the page hero trims it. */
const out = 1700;

/* Solutions: a tangle that straightens into three clear steps. */
const knot = curve([
  [660, 70],
  [600, 70],
  [536, 74],
  [470, 92],
  [400, 146],
  [332, 200],
  [258, 204],
  [226, 146],
  [262, 84],
  [334, 78],
  [396, 122],
  [446, 184],
  [420, 232],
  [360, 214],
  [326, 146],
  [292, 66],
  [226, 28],
  [146, 38],
  [90, 84],
  [70, 150],
  [70, 230],
  [70, 310],
  [70, 390],
  [70, 470],
]);
const tangle = [[out, 70] as const, ...knot, [70, 900] as const];

/* Partners: two lines from two places, woven into one direction. */
const strand = (start: number) =>
  curve([
    [60, 230 + start * 160],
    [172, 230 + start * 142],
    [250, 230],
    [330, 230 - start * 74],
    [410, 230],
    [490, 230 + start * 74],
    [570, 230],
    [650, 230 - start * 74],
    [730, 230],
    [810, 230 + start * 74],
    [890, 230],
    [970, 230 - start * 74],
    [1050, 230],
    [1130, 230 + start * 74],
    [1210, 230],
    [1290, 230 - start * 74],
    [1370, 230],
  ]);
const strands = [strand(-1), strand(1)];
const crossings = [250, 410, 570, 730, 890, 1050, 1210];
const overs = (side: number) =>
  crossings
    .filter((_, index) => index % 2 === side)
    .map((x): Over => {
      const near = (limit: number) =>
        trace(strands[side].filter(([px]) => Math.abs(px - x) < limit));
      return [near(34), near(42)];
    });

const question: Point[] = [
  [140, 196],
  [140, 50, 130],
  [400, 50, 130],
  [400, 270, 90],
  [262, 270, 48],
  [262, 340],
];
const snake: Point[] = [
  [out, 46],
  [46, 46],
  [46, 232],
  [514, 232],
  [514, 418],
  [60, 418],
];

const lines: Record<ArtPage, Line[]> = {
  solutions: [
    { d: trace(tangle), color: "yellow", over: weave(tangle), pace: 14 },
  ],
  technology: [
    [60, 95, "yellow"],
    [173, 173, "orange"],
    [287, 251, "sky"],
    [400, 329, "magenta"],
  ].map(([from, , color], index) => {
    const to = 185 + index * 30;
    const bend = 190 + Math.abs(index - 1.5) * 34;
    const line: Point[] = [
      [60, from as number],
      [bend, from as number, 50],
      [bend + 50, to, 50],
      [out, to],
    ];
    // The middle lines move over gently; the outer ones take a full bend.
    return {
      d: route(line),
      color: color as Line["color"],
      pace: 11 + index,
    };
  }),
  industries: (["ink", "white", "yellow", "magenta"] as const).map(
    (color, index) => ({
      d: route(
        [
          [70 + index * 132, 384],
          [70 + index * 132, 48 + index * 72],
          [out, 48 + index * 72],
        ],
        0,
        96,
      ),
      color,
      pace: 10 + index * 1.5,
      back: index % 2 === 0,
    }),
  ),
  about: [
    {
      d: route([
        [96, 350],
        [96, 126],
        [out, 126],
      ]),
      color: "magenta",
    },
    {
      d: route(
        [
          [280, 126],
          [280, 238],
          [464, 238],
          [464, 350],
        ],
        0,
        56,
      ),
      color: "blue",
      back: true,
    },
    {
      d: route([
        [96, 350],
        [out, 350],
      ]),
      color: "ink",
      pace: 12,
    },
  ],
  partners: [
    { d: trace(strands[0]), color: "yellow", over: overs(0), pace: 12 },
    { d: trace(strands[1]), color: "sky", over: overs(1), pace: 12 },
  ],
  resources: (["yellow", "white", "ink"] as const).map((color, index) => ({
    d: route(question, (index - 1) * 36),
    color,
    pace: 5 + index,
  })),
  products: (
    [
      ["yellow", 290, 58, 416],
      ["magenta", 70, 158, 206],
      ["blue", 70, 302, 206],
      ["orange", 290, 402, 416],
    ] as const
  ).map(([color, x, y, bend], index) => ({
    d: route(
      [
        [x, y],
        [bend, y],
        [bend, 185 + index * 30],
        [out, 185 + index * 30],
      ],
      0,
      index % 3 ? 28 : 56,
    ),
    color,
    pace: 9 + index,
    back: true,
  })),
  contact: (["magenta", "yellow", "blue"] as const).map((color, index) => ({
    d: route(snake, (index - 1) * 18, 62),
    color,
    pace: 13 + index,
  })),
};

/** Decorative scene beside each page title. */
export function PageArt({ slug, locale }: { slug: ArtPage; locale: Locale }) {
  const home = getHome(locale);
  const stops: Record<ArtPage, ReactNode> = {
    solutions: (["phone", "spark", "person"] as const).map((icon, index) => (
      <Stop key={icon} icon={icon} x={70} y={246 + index * 82} className="tile">
        <b className="stop-label">{home.flow[index]}</b>
      </Stop>
    )),
    technology: (
      <>
        {(["people", "calendar", "mail", "cart"] as const).map(
          (icon, index) => (
            <Stop
              key={icon}
              icon={icon}
              x={60}
              y={60 + index * 113.3}
              className="tile"
            />
          ),
        )}
        <Stop x={400} y={230} className="interchange">
          <i />
          <i />
          <i />
          <i />
        </Stop>
      </>
    ),
    industries: (["people", "briefcase", "phone", "chart"] as const).map(
      (icon, index) => (
        <Stop
          key={icon}
          icon={icon}
          x={70 + index * 132}
          y={384}
          className="tile tile-large"
        />
      ),
    ),
    about: ecosystem.map((item, index) => (
      <Stop
        key={item.id}
        x={[280, 96, 464][index]}
        y={[126, 350, 350][index]}
        className={`dot place place-${item.id}`}
      >
        <span className="stop-card">
          <b>{item.name}</b>
          {home.countries[index]}
        </span>
      </Stop>
    )),
    partners: (["person", "layers"] as const).map((icon, index) => (
      <Stop
        key={icon}
        icon={icon}
        x={60}
        y={70 + index * 320}
        className={`tile tile-large label-${index ? "above" : "below"}`}
      >
        <b className="stop-label">{home.partners[index]}</b>
      </Stop>
    )),
    resources: <Stop x={262} y={408} className="dot dot-large" />,
    products: (
      <>
        <Stop x={70} y={158} className="tile tile-large tile-face">
          <Person tone="b" />
        </Stop>
        {(["mail", "phone", "calendar"] as const).map((icon, index) => (
          <Stop
            key={icon}
            icon={icon}
            x={[290, 290, 70][index]}
            y={[58, 402, 302][index]}
            className="tile tile-large"
          />
        ))}
      </>
    ),
    contact: (
      <>
        <Stop x={60} y={418} className="dot dot-large" />
        <Stop x={290} y={139} className="say">
          <Person />
          <b>{home.chat[0]}</b>
        </Stop>
        <Stop x={262} y={325} className="say say-reply">
          <b>{home.chat[1]}</b>
          <Person tone="c" />
        </Stop>
      </>
    ),
  };
  return (
    <div className={`line-art line-art-${slug}`} aria-hidden="true">
      <Lines
        lines={lines[slug]}
        width={slug === "resources" ? 32 : slug === "contact" ? 14 : 26}
      />
      {stops[slug]}
    </div>
  );
}

/** Each line leaves the ribbon of its own colour. The ring's centre is 280, 250. */
const next: Record<RibbonId, Point[]> = {
  orange: [
    [out, 24],
    [215, 24],
    [215, 150],
  ],
  yellow: [
    [out, 74],
    [333, 74],
    [333, 150],
  ],
  magenta: [
    [out, 250],
    [395, 250],
  ],
  navy: [
    [out, 418],
    [352, 418],
    [352, 340],
  ],
  blue: [
    [212, 1000],
    [212, 340],
  ],
  red: [
    [72, 1000],
    [72, 250],
    [165, 250],
  ],
};
/** Closing section: every line leads into the ring, round the visitor's idea. */
export function NextStop({ locale }: { locale: Locale }) {
  return (
    <div className="line-art line-art-next" aria-hidden="true">
      <Lines
        width={30}
        lines={ribbons.map(({ id, color }, index) => ({
          color,
          d: route(next[id], 0, 38),
          pace: 8 + (index % 3) * 1.5,
        }))}
      />
      <Stop x={280} y={250} className="hub">
        <RingMark />
        <b>{getHome(locale).cta.piece}</b>
      </Stop>
    </div>
  );
}
