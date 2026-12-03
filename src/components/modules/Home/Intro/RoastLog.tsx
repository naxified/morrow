"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { MEDIA } from "@/data/media";

/*
 * "Roasted every Tuesday" as a page from the roast log: a taped print of the roaster on kraft paper,
 * a typed roast ticket with the batch's bean-temperature curve, and the Tuesday rubber stamp.
 * When the card comes into view the ticket types itself in, the curve draws and the stamp lands
 * (styles in morrow.css, "Roast log card"). With reduced motion it simply shows the finished card.
 */

const TICKET = [
  ["Roasted", "Tue, 01 Dec"],
  ["Origin", "Brazil / Colombia"],
  ["Drop temp", "212°C"],
  ["Roaster", "M. Alvarez"],
] as const;

/** Bean temperature over a 12 minute roast: the charge, the dip to the turning point, then the climb to the drop. */
const CURVE = "M6 13 C 9 27, 14 41, 24 43.5 C 33 45.5, 44 40, 60 34 C 80 26.5, 104 20.5, 128 15.5 C 146 12, 164 9.5, 190 7.5";

/** Reveals its text left to right, a few characters at a time, like a typewriter. */
function Typed({ text, i }: { text: string; i: number }) {
  return (
    <span className="rl-ty" style={{ "--i": i, "--n": text.length } as CSSProperties}>
      <span>{text}</span>
    </span>
  );
}

function StampArt() {
  return (
    <svg viewBox="0 0 120 120">
      <g filter="url(#rl-ink)">
        <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" strokeWidth="3.4" />
        <circle cx="60" cy="60" r="35" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text className="rl-ring">
          <textPath href="#rl-ring-path" textLength="262">
            ROASTED · TUESDAY · ROASTED · TUESDAY ·
          </textPath>
        </text>
        <path d="M47 63a13 13 0 0 1 26 0z" fill="currentColor" />
        <path d="M60 41.5v5M49 45l2.6 4.2M71 45l-2.6 4.2" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <text className="rl-tue" x="60" y="80" textAnchor="middle">
          TUE
        </text>
      </g>
    </svg>
  );
}

export function RoastLog() {
  const ref = useRef<HTMLDivElement>(null);

  // Play once, when most of the card is on screen; reduced motion gets the finished card straight away.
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
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="rl">
      {/* shared by the stamp: its ring of text and the worn-ink texture */}
      <svg className="rl-defs" aria-hidden="true">
        <defs>
          <path id="rl-ring-path" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
          <filter id="rl-ink" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="7" result="speck" />
            <feColorMatrix in="speck" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3.2 2.25" result="keep" />
            <feComposite in="SourceGraphic" in2="keep" operator="in" result="worn" />
            <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="3" result="wobble" />
            <feDisplacementMap in="worn" in2="wobble" scale="2.4" />
          </filter>
        </defs>
      </svg>

      <figure className="rl-print">
        <img src={MEDIA["roaster-scoop"]} alt="Freshly roasted beans pouring out of a drum roaster while a hand scoops a sample" loading="lazy" />
        <i className="rl-tape a" aria-hidden="true" />
        <i className="rl-tape b" aria-hidden="true" />
      </figure>

      <div className="rl-stamp" aria-hidden="true">
        <span className="rl-bleed">
          <StampArt />
        </span>
        <StampArt />
      </div>

      <div className="rl-ticket">
        <p className="rl-head">
          <Typed text="ROAST LOG · BATCH 0412" i={0} />
        </p>
        <dl>
          {TICKET.map(([k, v], i) => (
            <div key={k}>
              <dt>
                <Typed text={`${k}:`} i={i + 1} />
              </dt>
              <dd>
                <Typed text={v} i={i + 1.4} />
              </dd>
            </div>
          ))}
        </dl>
        <div className="rl-curve" aria-hidden="true">
          <span className="rl-draw">
            <svg viewBox="0 0 196 52" preserveAspectRatio="none">
              <path className="rl-grid" d="M4 48H192M4 48V3" />
              <path className="rl-line" d={CURVE} />
              <circle className="rl-mark" cx="146" cy="12" r="2.2" />
              <circle className="rl-mark" cx="190" cy="7.5" r="2.6" />
            </svg>
          </span>
          <span className="rl-ax">
            <span>0 min</span>
            <span>1st crack</span>
            <span>drop 12:10</span>
          </span>
        </div>
      </div>

      <div className="rl-cap">
        <b>
          Roasted every <em>Tuesday.</em>
        </b>
        <span>Small batches, roasted to order. The roast date is printed on every bag.</span>
      </div>
    </div>
  );
}
