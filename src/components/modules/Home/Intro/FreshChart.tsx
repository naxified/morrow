"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
 * A split timeline: the first 30 days get most of the width so the peak window is readable,
 * then the axis breaks and months one to nine are squeezed into the rest.
 */
const DAY_SPAN = 58; // % of the track for days 0 to 30
const MONTH_FROM = 62; // % where month 1 starts, after the break

const atDay = (d: number) => (d / 30) * DAY_SPAN;
const atMonth = (m: number) => MONTH_FROM + ((m - 1) / 8) * (100 - MONTH_FROM);
const pct = (n: number) => `${n.toFixed(2)}%`;

const PEAK = { from: atDay(4), to: atDay(30) };
const SHELF = { from: atMonth(6), to: atMonth(9) };

const TICKS = [
  { at: 0, label: "Roast" },
  { at: atDay(7), label: "7d", wide: true },
  { at: atDay(14), label: "14d" },
  { at: atDay(30), label: "30d" },
  { at: atMonth(3), label: "3 mo" },
  { at: atMonth(6), label: "6 mo", wide: true },
  { at: atMonth(9), label: "9 mo" },
];

function Band({ className }: { className: string }) {
  return <span className={className} style={{ left: pct(PEAK.from), width: pct(PEAK.to - PEAK.from) }} aria-hidden="true" />;
}

function Track({ row, children }: { row: string; children: ReactNode }) {
  return (
    <div className={`fc-track ${row}`}>
      <span className="fc-seg" style={{ left: 0, width: pct(DAY_SPAN) }} />
      <span className="fc-break" style={{ left: pct(DAY_SPAN), width: pct(MONTH_FROM - DAY_SPAN) }} />
      <span className="fc-seg" style={{ left: pct(MONTH_FROM), right: 0 }} />
      <Band className="fc-band-sm" />
      {children}
    </div>
  );
}

export function FreshChart() {
  const ref = useRef<HTMLDivElement>(null);

  // Play the build-up once, when the chart is mostly in view. The class is set on the node directly
  // so the chart never re-renders for an animation flag.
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

  const morrowEnd = atDay(3);

  return (
    <div
      ref={ref}
      className="fc"
      role="img"
      aria-label="Morrow coffee arrives 3 days after roasting, just before its peak flavor window of days 4 to 30. A typical supermarket bag is 6 to 9 months past roasting."
    >
      <div className="fc-plot" aria-hidden="true">
        <Band className="fc-band" />
        <span className="fc-band-lab" style={{ left: pct(PEAK.from) }}>
          Peak flavor
        </span>
      </div>

      <span className="fc-lab us r1">Morrow</span>
      <Track row="r1">
        <span className="fc-bar us" style={{ width: pct(morrowEnd) }} />
        <span className="fc-dot" style={{ left: pct(morrowEnd) }} />
        <span className="fc-note" style={{ left: pct(morrowEnd) }}>
          Arrives day 3, peaks days 4 to 30
        </span>
      </Track>
      <b className="fc-val us r1">3 days</b>

      <span className="fc-lab r2">Typical supermarket bag</span>
      <Track row="r2">
        <span className="fc-bar shelf" style={{ left: pct(SHELF.from), width: pct(SHELF.to - SHELF.from) }} />
        <span className="fc-past">
          Past peak
        </span>
      </Track>
      <b className="fc-val r2">6 to 9 months</b>

      <div className="fc-axis" aria-hidden="true">
        {TICKS.map((t, i) => (
          <span key={t.label} className={[i === 0 && "first", i === TICKS.length - 1 && "last", "wide" in t && "wide"].filter(Boolean).join(" ")} style={{ left: pct(t.at) }}>
            {t.label}
          </span>
        ))}
        <i className="fc-zig" style={{ left: pct((DAY_SPAN + MONTH_FROM) / 2) }} />
      </div>
    </div>
  );
}
