"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/shared/Icon";
import { FAQS, type FaqTopic } from "@/data/faq";

export function Faq() {
  const [topic, setTopic] = useState<FaqTopic["id"]>("orders");
  // The first answer of a topic starts open
  const [open, setOpen] = useState<Set<number>>(new Set([0]));
  const items = FAQS.find((t) => t.id === topic)?.items ?? [];

  const toggle = (i: number) =>
    setOpen((o) => {
      const next = new Set(o);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section aria-labelledby="faq-h" id="faq" className="scroll-mt-24">
      <div className="wrap">
        <div className="faq-wrap">
          <div>
            <p className="eyebrow">Help center</p>
            <h2 id="faq-h" className="h2 mt-3">
              Questions,
              <br />
              <em>answered.</em>
            </h2>
            <p className="lead mt-4">Cannot find what you need? Our team replies within one business day.</p>
            <div className="contact-card">
              <b className="text-lg">Still need a hand?</b>
              <p>Write to the team about an order, a subscription or wholesale. We reply within one business day.</p>
              <Link className="btn btn-ink btn-sm btn-ar mt-4" href="/contact">
                Contact us <Icon name="arrowRight" small />
              </Link>
            </div>
          </div>
          <div>
            <div className="freq-row mt-0 mb-2" role="tablist" aria-label="FAQ topics">
              {FAQS.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  className={t.id === topic ? "chip on" : "chip"}
                  aria-selected={t.id === topic}
                  onClick={() => {
                    setTopic(t.id);
                    setOpen(new Set([0]));
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="acc mt-3">
              {items.map(([q, a], i) => {
                const on = open.has(i);
                return (
                  <div key={topic + i} className={on ? "acc-item open" : "acc-item"}>
                    <button className="acc-btn" aria-expanded={on} onClick={() => toggle(i)}>
                      {q}
                      <span className="pm">
                        <Icon name="plus" />
                      </span>
                    </button>
                    {/* always rendered so it can open with a height morph; inert keeps a closed answer out of reach */}
                    <div className="acc-wrap" inert={!on}>
                      <div className="acc-body">
                        <p>{a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
