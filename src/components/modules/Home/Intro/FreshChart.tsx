"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/*
 * Days from roast to your cup, one dot per day: nine months laid out like a calendar, a row per month
 * (two rows per month on phones). Morrow's bag is in your cup by day 3; a typical supermarket bag
 * has been on the shelf from month 6 to month 9. On the way into view the dots ripple in, Morrow's
 * three days pop, then the shelf months fill in.
 */
const DAYS = 270;
const MORROW = 3;
const SHELF_FROM = 180;

function kind(day: number) {
  if (day < MORROW) return "us";
  if (day >= SHELF_FROM) return "shelf";
  return "";
}

export function FreshChart() {
  const ref = useRef<HTMLDivElement>(null);

  // Play once, when the chart is mostly in view; reduced motion shows it finished straight away.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => el.classList.add("on");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      show();
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        show();
        io.disconnect();
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="dg">
      <div className="dg-stats">
        <p className="dg-us">
          <b>
            <em>3 days</em>
          </b>
          <span>Morrow, in your cup</span>
        </p>
        <p className="dg-shelf">
          <b>6–9 months</b>
          <span>Supermarket shelf</span>
        </p>
      </div>

      <div className="dg-plot">
        <p className="dg-note" aria-hidden="true">
          <svg viewBox="0 0 34 22" className="dg-arrow">
            <path d="M31 3c-9 1-17 4-22 11" />
            <path d="M6 9.5 8.6 15l5.6-1.6" />
          </svg>
          Morrow · in your cup by day 3
        </p>
        <div className="dg-grid">
          <ol className="dg-rows" aria-hidden="true">
            {Array.from({ length: 9 }, (_, m) => (
              <li key={m}>Mo {m + 1}</li>
            ))}
          </ol>
          <div
          className="dg-dots"
          role="img"
          aria-label="Nine months of days, one dot each. Morrow coffee is in your cup by day 3; a typical supermarket bag is 6 to 9 months past roasting."
        >
          {Array.from({ length: DAYS }, (_, d) => (
            <i key={d} className={kind(d)} style={{ "--d": d } as CSSProperties} />
          ))}
          </div>
        </div>
      </div>
    </div>
  );
}
