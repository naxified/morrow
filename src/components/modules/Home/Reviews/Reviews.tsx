"use client";

import { useEffect, useState } from "react";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import { Stars } from "@/components/shared/Stars";
import { HOME_REVIEWS } from "@/data/reviews";

const N = HOME_REVIEWS.length;

export function Reviews() {
  const [i, setI] = useState(0);
  // Bumped on every manual pick so the auto-rotate timer starts over.
  const [k, setK] = useState(0);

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
        <p className="sample-note">Sample reviews written for this design concept. A live store would show verified customer reviews only.</p>
      </div>
    </section>
  );
}
