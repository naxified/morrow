import type { CSSProperties } from "react";
import { MEDIA } from "@/data/media";

/*
 * The Daybreak bag, ready to be torn open as the section scrolls (styles in motion.css, "Meet Daybreak tear").
 * The photo is drawn twice and split along a ragged line just above the label: the strip above it peels
 * back, a dark opening with a foil rim shows behind it, and beans pour out in an arc.
 * Without scroll-driven animation support, or with reduced motion, the two halves simply meet and the
 * bag looks untouched.
 */

/** Height of the tear, as a share of the bag from its top edge. */
const CUT = 15;

/** A ragged line across the bag: small irregular teeth, the same on every render. */
const TEETH = [0, 0.7, -0.4, 0.9, -0.2, 0.5, -0.8, 0.3, 0.8, -0.5, 0.2, -0.9, 0.6, -0.3, 0.7, -0.6, 0.4, -0.2, 0.9, -0.7, 0.1, 0.5, -0.4, 0.3, 0];
const CUT_LINE = TEETH.map((d, i) => [(i / (TEETH.length - 1)) * 100, CUT + d] as const);
const pts = (list: readonly (readonly [number, number])[]) => list.map(([x, y]) => `${x.toFixed(1)}% ${y.toFixed(2)}%`).join(", ");

// The strip overlaps the body by half a percent so no hairline shows between them while the bag is closed.
const BODY_CLIP = `polygon(${pts(CUT_LINE)}, 100% 100%, 0% 100%)`;
const TOP_CLIP = `polygon(0% 0%, 100% 0%, ${pts([...CUT_LINE].reverse().map(([x, y]) => [x, y + 0.5] as const))})`;
const SVG_LINE = CUT_LINE.map(([x, y]) => `${x.toFixed(1)},${((y - CUT + 1) * 10).toFixed(1)}`).join(" ");

/** Where each poured bean lands, relative to the bag box (% of width, % of height), and how it travels. */
const POUR = [
  { sx: 14, x: -38, y: 99, r: 220, w: 15, b: 1 },
  { sx: 22, x: -14, y: 103, r: -160, w: 13, b: 0 },
  { sx: 18, x: -50, y: 96, r: 300, w: 14, b: 0 },
  { sx: 28, x: 2, y: 104, r: 140, w: 12, b: 1 },
  { sx: 12, x: -26, y: 104, r: -260, w: 16, b: 0 },
  { sx: 24, x: -46, y: 102, r: 190, w: 13, b: 1 },
  { sx: 16, x: -6, y: 98, r: -120, w: 12, b: 0 },
  { sx: 30, x: 10, y: 106, r: 250, w: 14, b: 0 },
  { sx: 20, x: -54, y: 100, r: -210, w: 12, b: 1 },
  { sx: 26, x: -20, y: 98, r: 170, w: 15, b: 0 },
  { sx: 14, x: -34, y: 106, r: -280, w: 13, b: 0 },
  { sx: 22, x: -42, y: 104, r: 230, w: 12, b: 1 },
  { sx: 18, x: -10, y: 101, r: -150, w: 14, b: 0 },
  { sx: 28, x: -58, y: 98, r: 320, w: 13, b: 0 },
  { sx: 16, x: -2, y: 100, r: -240, w: 12, b: 1 },
  { sx: 24, x: -30, y: 101, r: 200, w: 13, b: 0 },
  { sx: 20, x: -48, y: 95, r: -180, w: 11, b: 0 },
  { sx: 26, x: -18, y: 105, r: 260, w: 12, b: 0 },
];

export function TornBag({ src, alt }: { src: string; alt: string }) {
  return (
    <>
      <div className="tb-set" style={{ "--cut": `${CUT}%` } as CSSProperties}>
        <img className="tb-img tb-body" src={src} alt={alt} loading="lazy" style={{ clipPath: BODY_CLIP }} />
        <span className="tb-mouth" aria-hidden="true" />
        <img className="tb-img tb-top" src={src} alt="" aria-hidden="true" loading="lazy" style={{ clipPath: TOP_CLIP }} />
        <span className="tb-cut" aria-hidden="true">
          <svg viewBox="0 0 100 20" preserveAspectRatio="none">
            <polyline points={SVG_LINE} />
          </svg>
        </span>
        <span className="tb-spark" aria-hidden="true" />
      </div>
      <div className="tb-pour" aria-hidden="true">
        {POUR.map((b, i) => (
          <span
            key={i}
            className={b.b ? "tb-bn bounce" : "tb-bn"}
            style={
              {
                "--k": i,
                "--sx": `${b.sx}%`,
                "--w": `${b.w}%`,
                "--dx": `${b.x - b.sx}cqw`,
                "--dy": `${b.y - 17}cqh`,
                "--r": `${b.r}deg`,
              } as CSSProperties
            }
          >
            <img src={MEDIA[`bean-${(i % 12) + 1}` as keyof typeof MEDIA]} alt="" loading="lazy" />
          </span>
        ))}
      </div>
    </>
  );
}
