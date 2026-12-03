import type { CSSProperties } from "react";
import { MEDIA } from "@/data/media";

/*
 * A few loose beans around the hero card: two by the cup, the rest just off the card's edges on the photo.
 * Positions are a share of the card box (left %, top %), width in px. They drop in and settle once the card
 * has faded in; phones show the first four.
 */
const BEANS = [
  { x: 3, y: 86, w: 22, r: 28 },
  { x: -7, y: 58, w: 26, r: -42 },
  { x: 90, y: -9, w: 24, r: 64 },
  { x: 30, y: 93, w: 18, r: 112 },
  { x: -13, y: 88, w: 20, r: 160 },
  { x: 79, y: -6, w: 18, r: -18 },
  { x: 99, y: 6, w: 20, r: 200 },
];

export function HeroBeans() {
  return (
    <span className="hv-beans" aria-hidden="true">
      {BEANS.map((b, i) => (
        <img
          key={i}
          src={MEDIA[`bean-${i + 3}` as keyof typeof MEDIA]}
          alt=""
          width={b.w}
          style={{ left: `${b.x}%`, top: `${b.y}%`, "--r": `${b.r}deg`, "--i": i } as CSSProperties}
        />
      ))}
    </span>
  );
}
