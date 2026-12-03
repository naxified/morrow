"use client";

import { useEffect, useRef } from "react";

/*
 * Soft steam over the hero cup. Each wisp is drawn once, roughened by a turbulence filter and blurred,
 * so the browser can keep it as a cached layer; the motion itself only changes transform and opacity.
 * The wisps pause while the hero is off screen.
 */
const WISPS = [
  "M30 160 C18 135 42 118 30 92 S16 52 32 28 S38 8 30 0",
  "M30 160 C42 138 20 116 34 90 S46 54 28 30 S22 10 32 0",
  "M30 160 C22 140 38 124 26 98 S20 60 36 36 S30 12 26 0",
  "M30 160 C38 136 24 112 32 88 S40 50 26 26 S34 6 30 0",
];

export function CupSteam() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("off", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span ref={ref} className="cup-steam" aria-hidden="true">
      {WISPS.map((d, i) => (
        <svg key={i} className="wisp" viewBox="0 0 60 160" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`wg${i}`} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset=".22" stopColor="#fff" stopOpacity=".7" />
              <stop offset=".6" stopColor="#fff" stopOpacity=".3" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <filter id={`wf${i}`} x="-80%" y="-10%" width="260%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency=".035 .09" numOctaves="2" seed={i * 7 + 3} />
              <feDisplacementMap in="SourceGraphic" scale="18" />
              <feGaussianBlur stdDeviation="4.2" />
            </filter>
          </defs>
          <path d={d} stroke={`url(#wg${i})`} filter={`url(#wf${i})`} />
        </svg>
      ))}
    </span>
  );
}
