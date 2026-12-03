"use client";

import { useState, type FormEvent } from "react";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import { MEDIA } from "@/data/media";
import { newsletterSchema } from "@/zod/newsletter.validation";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [joined, setJoined] = useState(false);

  const join = (e: FormEvent) => {
    e.preventDefault();
    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your email");
      return;
    }
    setJoined(true);
  };

  return (
    <section className="hx-news hv-newsw" aria-labelledby="news-h">
      <div className="hv-box hv-news-box">
        <div className="hx-news-bg hx-pz">
          <img src={MEDIA["steam-mug"]} alt="" loading="lazy" />
        </div>
        <div className="wrap hx-news-in">
          <Eyebrow light className="hx-up">
            The Tuesday letter
          </Eyebrow>
          <h2 id="news-h" className="hv-h2 hx-up">
            15% off your <em>first bag.</em>
          </h2>
          <p className="hx-news-sub hx-up">New roasts, brew guides and first pick of seasonal coffees. One email a week, on roast day.</p>
          {joined ? (
            <div className="hx-ok" role="status">
              <b>You are in.</b>
              <span>
                Use code <em>MORNING15</em> at checkout for 15% off your first order.
              </span>
            </div>
          ) : (
            <>
              <form className="hx-form" onSubmit={join} noValidate>
                <label className="sr" htmlFor="nl-email">
                  Email address
                </label>
                <input
                  id="nl-email"
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  autoComplete="email"
                  aria-invalid={!!error}
                />
                <button type="submit">
                  Subscribe <Icon name="arrowRight" small />
                </button>
              </form>
              {error && (
                <p className="hx-err" role="alert">
                  {error}
                </p>
              )}
              <p className="hx-fine">No spam. Unsubscribe anytime.</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
