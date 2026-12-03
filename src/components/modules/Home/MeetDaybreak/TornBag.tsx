"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { MEDIA } from "@/data/media";

/*
 * The Daybreak bag, ready to be torn open as the section scrolls (styles in motion.css, "Meet Daybreak tear").
 * The photo is drawn twice and split along a ragged line just above the label: the strip above it peels
 * back, a dark opening with a foil rim shows behind it, and beans pour out in an arc.
 * Browsers with scroll-driven animations run it all in CSS. Elsewhere a small scroll listener scrubs the
 * same keyframes (see useTearFallback). With reduced motion the two halves simply meet and the bag looks untouched.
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

/**
 * Where each poured bean comes to rest, relative to the bag box (% of width, % of height). Spots were drawn
 * from a seeded random spread and then kept fixed: denser near the base, sparser further out, never on the
 * bag front. Beans further back sit higher and smaller (s), ones in front lower and larger. f = lying on its
 * flat side, b = a small bounce, back = lands to the right and falls behind the bag on the way.
 * The first twelve are the ones phones show, so they cover every side.
 */
const POUR = [
  { sx: 28, x: -35, y: 105, r: -307, w: 11, s: 0.98 },
  { sx: 23, x: 38, y: 111, r: -281, w: 14, s: 1.07, b: 1 },
  { sx: 60, x: 126, y: 103, r: 197, w: 11, s: 0.95, back: 1 },
  { sx: 30, x: -26, y: 102.4, r: -336, w: 14, s: 0.94, f: 1 },
  { sx: 36, x: 52, y: 107.3, r: -264, w: 13, s: 1.01, b: 1 },
  { sx: 78, x: 153, y: 96.2, r: -137, w: 11, s: 0.85, back: 1 },
  { sx: 21, x: -57, y: 96.7, r: 245, w: 15, s: 0.86 },
  { sx: 19, x: 26, y: 110, r: 216, w: 13, s: 1.06 },
  { sx: 69, x: 125, y: 98.5, r: 261, w: 14, s: 0.88, f: 1, back: 1 },
  { sx: 14, x: -12, y: 104, r: -325, w: 12, s: 0.96, b: 1 },
  { sx: 25, x: 5, y: 108, r: 239, w: 13, s: 1.02 },
  { sx: 84, x: 133, y: 99, r: -305, w: 14, s: 0.89, back: 1 },
  { sx: 20, x: -9, y: 103, r: 157, w: 14, s: 0.94 },
  { sx: 32, x: 70, y: 109.8, r: 111, w: 12, s: 1.05, f: 1 },
  { sx: 9, x: -56, y: 102.9, r: -278, w: 14, s: 0.95 },
  { sx: 60, x: 152, y: 97.4, r: 277, w: 13, s: 0.87, b: 1, back: 1 },
  { sx: 33, x: 15, y: 108.6, r: 150, w: 13, s: 1.03, b: 1 },
  { sx: 40, x: 92, y: 105, r: 303, w: 13, s: 1, b: 1 },
  { sx: 18, x: -16, y: 96.5, r: 12, w: 19, s: 0.86 },
  { sx: 66, x: 114, y: 97.5, r: -24, w: 16, s: 0.88, back: 1 },
  { sx: 12, x: -42, y: 99, r: 424, w: 21, s: 0.9 },
  { sx: 74, x: 140, y: 100, r: -368, w: 19, s: 0.92, b: 1, back: 1 },
  { sx: 22, x: 12, y: 107.5, r: 276, w: 15, s: 1.04 },
  { sx: 16, x: -30, y: 93.5, r: -230, w: 14, s: 0.82, f: 1 },
];

/** Scene progress where each bean starts and lands; matches the CSS ranges. */
const beanSpan = (k: number) => [0.42 + k * 0.016, 0.6 + k * 0.012] as const;
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/**
 * For browsers without CSS scroll timelines: marks the stage with .tb-js so the keyframes run paused, then
 * sets each animation's time from how far the stage has scrolled through view, at most once per frame.
 * The scene plays from 14% to 44% of the stage's pass through the viewport, like the CSS version, so every bean
 * has landed before the bag reaches the middle of the window.
 */
function useTearFallback(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const set = ref.current;
    const stage = set?.closest<HTMLElement>(".hv-meet-stage");
    if (!set || !stage) return;
    if (CSS.supports("animation-timeline: view()") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    stage.classList.add("tb-js");
    const slot = set.parentElement!;
    const scrub = (el: Element, name: string, t: number) => {
      for (const a of el.getAnimations()) {
        if (a.timeline === document.timeline && (a as CSSAnimation).animationName === name) a.currentTime = t * 1000;
      }
    };
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = stage.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -200 || r.top > vh + 200) return;
      const q = clamp01(((vh - r.top) / (vh + r.height) - 0.14) / 0.3);
      for (const [el, name] of [[".tb-spark", "tbSpark"], [".tb-cut", "tbCut"], [".tb-top", "tbPeel"], [".tb-mouth", "tbMouth"]] as const) {
        const node = slot.querySelector(el);
        if (node) scrub(node, name, q);
      }
      scrub(set, "tbTilt", q);
      slot.querySelectorAll<HTMLElement>(".tb-bn").forEach((bn) => {
        const [a, b] = beanSpan(Number(bn.style.getPropertyValue("--k")));
        const t = clamp01((q - a) / (b - a));
        scrub(bn, "tbX", t);
        const img = bn.firstElementChild;
        if (img) scrub(img, bn.classList.contains("bounce") ? "tbYb" : "tbY", t);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      stage.classList.remove("tb-js");
    };
  }, [ref]);
}

export function TornBag({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useTearFallback(ref);
  return (
    <>
      <Pour back />
      <div ref={ref} className="tb-set" style={{ "--cut": `${CUT}%` } as CSSProperties}>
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
      <Pour />
    </>
  );
}

/** One layer of the pour: beans headed right sit behind the bag so they never cross its front. */
function Pour({ back = false }: { back?: boolean }) {
  return (
    <div className={back ? "tb-pour tb-back" : "tb-pour"} aria-hidden="true">
      {POUR.map((b, i) =>
        !b.back === back ? null : (
          <span
            key={i}
            className={["tb-bn", b.b && "bounce", i >= 12 && "tb-more"].filter(Boolean).join(" ")}
            style={
              {
                "--k": i,
                "--sx": `${b.sx}%`,
                "--w": `${b.w}%`,
                "--dx": `${b.x - b.sx}cqw`,
                "--dy": `${b.y - 17}cqh`,
                "--r": `${b.r}deg`,
                "--s": b.s,
                "--f": b.f ? 0.72 : 1,
              } as CSSProperties
            }
          >
            <img src={MEDIA[`bean-${(i % 12) + 1}` as keyof typeof MEDIA]} alt="" loading="lazy" />
          </span>
        ),
      )}
    </div>
  );
}
