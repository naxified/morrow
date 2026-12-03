"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { MEDIA } from "@/data/media";
import { VideoModal } from "./VideoModal";

const DAYS = [
  { day: "Tue", title: "Roasted at 7 a.m.", note: "Profiled for each coffee" },
  { day: "Wed", title: "Rested and packed", note: "Sealed the same day" },
  { day: "Thu", title: "Shipped, tracked", note: "Out within 48 hours" },
  { day: "Fri", title: "In your cup", note: "At its peak for four weeks" },
];

export function Roastery() {
  const [video, setVideo] = useState(false);
  return (
    <section className="hv-roast" aria-labelledby="roast-h">
      <div className="hv-box hv-roast-box">
        <div className="hv-roast-media hx-pz">
          <img src={MEDIA["ppl-roaster"]} alt="A roaster pouring fresh beans into the cooling tray" loading="lazy" />
        </div>
        <div className="hv-roast-copy">
          <Eyebrow light className="hx-up">
            How we roast
          </Eyebrow>
          <h2 id="roast-h" className="hv-h2 hx-up">
            Roasted on Tuesday.{" "}
            <span className="mute">
              In your cup by <em>Friday.</em>
            </span>
          </h2>
          <p className="hv-lead hx-up">
            Fifteen kilos at a time on a gas drum roaster in Portland. We rest the beans for a day, pack them in valved bags and send them out.
          </p>
          <ol className="hx-days hx-stag">
            {DAYS.map((d) => (
              <li key={d.day}>
                <span>{d.day}</span>
                <b>{d.title}</b>
                <em>{d.note}</em>
              </li>
            ))}
          </ol>
          <button className="hx-play hx-up" onClick={() => setVideo(true)}>
            <span className="pb" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            </span>
            <span>
              Watch the roast <small>0:24</small>
            </span>
          </button>
        </div>
      </div>
      {video && <VideoModal src={MEDIA["v-roaster"]} poster={MEDIA["v-roaster-poster"]} label="Video: roasting at Morrow" onClose={() => setVideo(false)} />}
    </section>
  );
}
