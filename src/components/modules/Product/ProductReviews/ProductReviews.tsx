"use client";

import { forwardRef, useState } from "react";
import { CountUp } from "@/components/shared/Motion/CountUp";
import { Stars } from "@/components/shared/Stars";
import { useStoreUI } from "@/components/modules/Store/StoreUI";
import type { Product } from "@/types/product.types";
import { filterReviews, reviewsFor, starSpread, type ReviewSort, type ReviewTab } from "./reviewPool";

const TABS: [ReviewTab, string][] = [
  ["all", "All"],
  ["photos", "With photos"],
  ["subs", "Subscribers"],
];
const PAGE = 4;

export const ProductReviews = forwardRef<HTMLElement, { p: Product }>(function ProductReviews({ p }, ref) {
  const { say } = useStoreUI();
  const [star, setStar] = useState(0);
  const [tab, setTab] = useState<ReviewTab>("all");
  const [sort, setSort] = useState<ReviewSort>("recent");
  const [shown, setShown] = useState(PAGE);
  const [votes, setVotes] = useState<Set<number>>(new Set());

  const spread = starSpread(p.rating);
  const list = filterReviews(reviewsFor(p), star, tab, sort, votes);

  const vote = (i: number) =>
    setVotes((v) => {
      const next = new Set(v);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section className="sec" id="reviews" aria-labelledby="rv-h" ref={ref}>
      <div className="wrap">
        <div className="rv-wrap">
          <div className="rv-sum">
            <p className="eyebrow">Reviews</p>
            <h2 id="rv-h" className="h2 mt-3">
              What people say
            </h2>
            <div className="big">
              <CountUp to={p.rating} decimals={1} />
            </div>
            <div className="rating mt-2">
              <Stars rating={p.rating} />
              <span>Based on {p.reviews} sample reviews</span>
            </div>
            <div className="dist" aria-label="Filter by rating">
              {[5, 4, 3, 2, 1].map((n, i) => (
                <button
                  key={n}
                  className={star === n ? "on" : ""}
                  aria-pressed={star === n}
                  onClick={() => {
                    setStar(star === n ? 0 : n);
                    setShown(PAGE);
                  }}
                >
                  <span>{n} star</span>
                  <span className="track">
                    <i style={{ width: `${spread[i]}%` }} />
                  </span>
                  <span className="c">{Math.round((spread[i] * p.reviews) / 100)}</span>
                </button>
              ))}
            </div>
            <button className="btn btn-ink btn-block mt-6" onClick={() => say("Reviews are turned off in this design concept")}>
              Write a review
            </button>
            <p className="small mt-3.5">Sample reviews written for this design concept. A live store would show reviews from real customers only.</p>
          </div>
          <div>
            <div className="rv-tools">
              <div className="freq-row mt-0">
                {TABS.map(([id, label]) => (
                  <button
                    key={id}
                    className={tab === id ? "chip on" : "chip"}
                    aria-pressed={tab === id}
                    onClick={() => {
                      setTab(id);
                      setShown(PAGE);
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <label className="sort">
                Sort{" "}
                <select className="sel h-[42px] w-[190px]" value={sort} onChange={(e) => setSort(e.target.value as ReviewSort)}>
                  <option value="recent">Most recent</option>
                  <option value="helpful">Most helpful</option>
                  <option value="high">Highest rated</option>
                  <option value="low">Lowest rated</option>
                </select>
              </label>
            </div>
            {list.length === 0 && (
              <div className="empty rounded-[20px] bg-tile">
                <b>No reviews match</b>
                <p>Try a different star rating.</p>
                <button
                  className="btn btn-ink btn-sm"
                  onClick={() => {
                    setStar(0);
                    setTab("all");
                  }}
                >
                  Show all reviews
                </button>
              </div>
            )}
            {list.slice(0, shown).map((r) => {
              const voted = votes.has(r.i);
              return (
                <article className="rv-item" key={p.id + r.i}>
                  <div className="who">
                    <b>{r.n}</b>
                    <span>{r.l}</span>
                    <span>{r.when}</span>
                    <span className="tagx">{r.tag}</span>
                  </div>
                  <div>
                    <span aria-label={`Rated ${r.r} out of 5`}>
                      <Stars rating={r.r} />
                    </span>
                    <h4>{r.title}</h4>
                    <p>{r.text}</p>
                    {r.photo && (
                      <div className="rv-photos">
                        <img src={r.photo} alt="Photo shared with the review" loading="lazy" />
                      </div>
                    )}
                    <div className="helpful">
                      Helpful?
                      <button className={voted ? "on" : ""} aria-pressed={voted} onClick={() => vote(r.i)}>
                        <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M7 11v9H4v-9zM7 11l4-8a2 2 0 0 1 2 2v4h5.5a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.3 20H7" />
                        </svg>
                        <span>Yes ({r.h + (voted ? 1 : 0)})</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
            {list.length > shown && (
              <div className="border-t border-line pt-7">
                <button className="btn btn-line btn-sm" onClick={() => setShown((n) => n + PAGE)}>
                  Show more reviews
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
});
