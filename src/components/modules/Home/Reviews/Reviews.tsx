"use client";

import { useEffect, useState } from "react";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import { Stars } from "@/components/shared/Stars";
import { HOME_REVIEWS, REVIEW_WALL } from "@/data/reviews";

const HALF = Math.ceil(REVIEW_WALL.length / 2);
const ROWS = [REVIEW_WALL.slice(0, HALF), REVIEW_WALL.slice(HALF)];

function WallCard({ r }: { r: (typeof REVIEW_WALL)[number] }) {
  return (
    <li className="rw-card">
      <span aria-label={`Rated ${r.rating} out of 5`}>
        <Stars rating={r.rating} />
      </span>
      <p>{r.text}</p>
      <span className="rw-who">{r.name}</span>
    </li>
  );
}

const N = HOME_REVIEWS.length;

export function Reviews() {
  const [i, setI] = useState(0);
  // Bumped on every manual pick so the auto-rotate timer starts over.
  const [k, setK] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % N), 7000);
    return () => clearInterval(t);
  }, [k]);

  const go = (d: number) => {
    setI((n) => (n + d + N) % N);
    setK((n) => n + 1);
  };
  const r = HOME_REVIEWS[i];

  return (
    <section className="hv-sec hx-rev" aria-labelledby="rev-h">
      <div className="wrap">
        <h2 id="rev-h" className="sr">
          What customers say
        </h2>
        <div className="hx-rev-top hx-up">
          <Eyebrow className="m-0">Reviews</Eyebrow>
          <span className="hx-score">
            <Stars rating={4.8} />
            4.8 average from 1,240 sample reviews
          </span>
        </div>
        <figure className="hx-quote" aria-live="polite">
          <blockquote key={`r${i}`}>{r.text}</blockquote>
          <figcaption key={`c${i}`}>
            <b>{r.name}</b>
            <span>{r.meta}</span>
          </figcaption>
        </figure>
        <div className="hx-rev-ctl">
          <span className="n">
            0{i + 1} / 0{N}
          </span>
          <button className="round" aria-label="Previous review" onClick={() => go(-1)}>
            <Icon name="arrowLeft" />
          </button>
          <button className="round" aria-label="Next review" onClick={() => go(1)}>
            <Icon name="arrowRight" />
          </button>
        </div>
      </div>
      <div className={paused ? "rw paused" : "rw"}>
        {ROWS.map((row, n) => (
          <div className={n ? "rw-row back" : "rw-row"} key={n}>
            <ul className="rw-track" aria-label={n ? undefined : "More sample reviews"}>
              {row.map((r) => (
                <WallCard key={r.name} r={r} />
              ))}
            </ul>
            {/* the same cards again, so the loop has no seam */}
            <ul className="rw-track" aria-hidden="true">
              {row.map((r) => (
                <WallCard key={r.name} r={r} />
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="wrap">
        <button className="rw-toggle" aria-pressed={paused} onClick={() => setPaused((v) => !v)}>
          {paused ? "Play moving reviews" : "Pause moving reviews"}
        </button>
        <p className="sample-note">Sample reviews written for this design concept. A live store would show verified customer reviews only.</p>
      </div>
    </section>
  );
}
