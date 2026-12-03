"use client";

import Link from "next/link";
import { ArrowIn } from "@/components/shared/ArrowIn";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import { InkWords } from "@/components/shared/Motion/InkWords";
import { MEDIA } from "@/data/media";
import { useNow } from "@/hooks/useNow";
import { nextRoast } from "@/lib/roast";
import { FreshChart } from "./FreshChart";

export function Intro() {
  const now = useNow();
  return (
    <section className="hv-intro" aria-labelledby="intro-h">
      <div className="wrap">
        <div className="hv-intro-head">
          <div>
            <Eyebrow className="hx-up">Why Morrow</Eyebrow>
            <h2 id="intro-h" className="hv-state hx-up ink">
              <InkWords text="You should taste" /> <em><InkWords text="the farm," from={3} /></em>
              <br />
              <span className="mute">
                <InkWords text="not the warehouse." from={5} />
              </span>
            </h2>
          </div>
          <div className="hv-intro-side hx-up">
            <p>Most bagged coffee is roasted months before you open it. We roast a few kilos at a time in Portland and ship the same week.</p>
            <Link className="btn btn-line btn-ar" href="/story">
              Our story <ArrowIn />
            </Link>
          </div>
        </div>
        <ul className="hv-proof hx-stag">
          <li className="pf-roast">
            <div className="pf-ph hx-pz">
              <img src={MEDIA["roaster-scoop"]} alt="Freshly roasted beans pouring out of a drum roaster while a hand scoops a sample" loading="lazy" />
            </div>
            <span className="pf-chip">
              <i className="live" aria-hidden="true" />
              {now ? `Next roast in ${nextRoast(now)}` : "Next roast on Tuesday"}
            </span>
            <div className="pf-cap">
              <b>
                Roasted every <em>Tuesday.</em>
              </b>
              <span>Small batches, roasted to order. The roast date is printed on every bag.</span>
            </div>
          </li>
          <li className="pf-fresh">
            <div className="pf-top">
              <b>
                Days from roast <span className="mute">to your cup</span>
              </b>
              <span className="pf-key">
                <i aria-hidden="true" />
                Peak flavor, days 4 to 30
              </span>
            </div>
            <FreshChart />
            <p className="pf-foot">Your bag arrives inside the window when coffee tastes its best. Typical shelf age is an estimate for this concept.</p>
          </li>
          <li className="pf-farm">
            <div className="pf-ph hx-pz">
              <img src={MEDIA["coffee-cherries"]} alt="Ripe red coffee cherries on the branch" loading="lazy" />
            </div>
            <div className="pf-cap">
              <b className="pf-num">14</b>
              <span>
                <strong>Farms we know by name,</strong> in 5 countries. Paid well above the Fair Trade price, year after year.
              </span>
            </div>
          </li>
          <li className="pf-promise">
            <span className="pf-ico" aria-hidden="true">
              <Icon name="shield" />
            </span>
            <b>
              Love your first bag,
              <br />
              <em>or it&apos;s on us.</em>
            </b>
            <span>Not for you? We&apos;ll send a different coffee or refund you. No need to send anything back.</span>
            <Link className="btn btn-white btn-ar" href="/shop">
              Shop coffee <ArrowIn />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
