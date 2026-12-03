"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { useStoreUI } from "@/components/modules/Store/StoreUI";
import { PRODUCT_BY_ID, PRODUCTS } from "@/data/products";
import { useNow } from "@/hooks/useNow";
import { money2, subPrice } from "@/lib/money";
import { nextRoast } from "@/lib/roast";
import { MEDIA } from "@/data/media";

const BAGS = [1, 2, 3];
const WEEKS = [2, 3, 4];
const OPTIONS = PRODUCTS.filter((p) => p.unit !== "tea");

function Choice({
  label,
  values,
  value,
  format,
  onPick,
}: {
  label: string;
  values: number[];
  value: number;
  format: (n: number) => string;
  onPick: (n: number) => void;
}) {
  return (
    <div className="hx-opts" role="radiogroup" aria-label={label}>
      {values.map((n) => (
        <button key={n} className={n === value ? "on" : ""} role="radio" aria-checked={n === value} onClick={() => onPick(n)}>
          {format(n)}
        </button>
      ))}
    </div>
  );
}

export function Subscription() {
  const ui = useStoreUI();
  const now = useNow();
  const [pid, setPid] = useState("daybreak");
  const [bags, setBags] = useState(1);
  const [freq, setFreq] = useState(2);
  const full = PRODUCT_BY_ID[pid].price * bags;
  const price = money2(subPrice(full));

  return (
    <section className="hx-sub hv-subw" id="subscribe" aria-labelledby="sub-h">
      <div className="hv-box hv-sub-box">
        <div className="hx-sub-box">
          <Eyebrow className="hx-up">Subscription</Eyebrow>
          <h2 id="sub-h" className="hv-h2 hx-up">
            Never run out.{" "}
            <span className="mute">
              Save <em>15%</em> on every bag.
            </span>
          </h2>
          <ul className="hx-perks hx-up">
            <li>Skip or cancel anytime</li>
            <li>Free shipping, always</li>
            <li>Swap coffees any month</li>
          </ul>
          <label className="hx-field" htmlFor="sub-coffee">
            Coffee
          </label>
          <select id="sub-coffee" className="sel" value={pid} onChange={(e) => setPid(e.target.value)}>
            {OPTIONS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.tag})
              </option>
            ))}
          </select>
          <div className="hx-two">
            <div>
              <span className="hx-field">Bags</span>
              <Choice label="Bags per delivery" values={BAGS} value={bags} format={String} onPick={setBags} />
            </div>
            <div>
              <span className="hx-field">Every</span>
              <Choice label="Delivery frequency" values={WEEKS} value={freq} format={(n) => `${n} weeks`} onPick={setFreq} />
            </div>
          </div>
          <div className="hx-calc" aria-live="polite">
            <span className="now" key={price}>
              {price}
            </span>
            <s>{money2(full)}</s>
            <span className="per">per delivery · next roast in {now ? nextRoast(now) : "a few days"}</span>
          </div>
          <button
            className="btn btn-ember btn-block"
            onClick={() => {
              ui.add(pid, { qty: bags, sub: freq });
              ui.say(`Subscription added: every ${freq} weeks`);
            }}
          >
            Start my subscription
          </button>
        </div>
        <div className="hx-sub-media hx-pz">
          <img src={MEDIA["m-open-hand"]} alt="A hand holding an open bag of fresh coffee beans" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
