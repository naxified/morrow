"use client";

import Link from "next/link";
import { useState } from "react";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { useStoreUI } from "@/components/modules/Store/StoreUI";
import { PRODUCT_BY_ID } from "@/data/products";
import { money } from "@/lib/money";
import { tint } from "@/lib/tint";
import { matchScore, pickCoffee, QUESTIONS, whyLine, type Answers } from "./finderQuiz";

export function Finder() {
  const { add } = useStoreUI();
  const [a, setA] = useState<Answers>({ brew: "drip", milk: "milk", str: "medium" });
  const [k, setK] = useState(0);
  const id = pickCoffee(a);
  const r = PRODUCT_BY_ID[id];

  const pick = (key: keyof Answers, value: string) => {
    if (a[key] === value) return;
    setA({ ...a, [key]: value });
    setK((n) => n + 1);
  };

  return (
    <section className="hv-sec hx-finder" id="finder" aria-labelledby="qz-h">
      <div className="wrap hx-qz">
        <div className="hx-qz-q">
          <Eyebrow className="hx-up">Coffee finder</Eyebrow>
          <h2 id="qz-h" className="hv-h2 hx-up">
            Not sure where <em>to start?</em>
          </h2>
          <p className="hv-lead hx-up">Three questions, one coffee. Change an answer and the match updates.</p>
          {QUESTIONS.map((q, i) => (
            <div className="hx-qz-row" key={q.key}>
              <span className="n">0{i + 1}</span>
              <div>
                <span className="l">{q.label}</span>
                <div className="hx-opts" role="radiogroup" aria-label={q.label}>
                  {q.opts.map(([value, label]) => {
                    const on = a[q.key] === value;
                    return (
                      <button key={value} className={on ? "on" : ""} role="radio" aria-checked={on} onClick={() => pick(q.key, value)}>
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="hx-qz-res" aria-live="polite">
          <div className="hx-qz-img jx-qz-img" key={`i${k}`} style={{ backgroundColor: tint(r.bg, 0.8) }}>
            <img src={r.images.cut} alt={`Morrow ${r.name} bag`} />
          </div>
          <div className="hx-qz-txt" key={`q${k}`}>
            <p className="k">Your match · {matchScore(a)}%</p>
            <h3>{r.name}</h3>
            <p className="hx-why">{whyLine(a)}</p>
            <p className="hx-notes">{r.notes.join(" · ")}</p>
          </div>
          <div className="hx-qz-foot">
            <span className="pr">
              {money(r.price)}
              {r.unit === "pods" ? " · 12 pods" : " · 12 oz"}
            </span>
            <div className="row">
              <Link className="link" href={`/product/${id}`}>
                Details
              </Link>
              <button className="btn btn-ink btn-sm" onClick={() => add(id)}>
                Add to cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
