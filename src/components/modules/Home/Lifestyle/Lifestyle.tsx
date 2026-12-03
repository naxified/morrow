import Link from "next/link";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import { RotatingWords } from "@/components/shared/Motion/RotatingWords";
import { MEDIA } from "@/data/media";
import { PRODUCT_BY_ID } from "@/data/products";

const TILES = [
  { m: "ppl-window", p: "daybreak", c: "a", when: "First light, 6:40 a.m.", alt: "A woman holding a cup of coffee by a sunlit window" },
  { m: "ppl-red-mug", p: "salted-caramel", c: "b", when: "Second cup, 10:20 a.m.", alt: "A woman smiling over an orange mug of coffee" },
  { m: "ppl-bed", p: "decaf", c: "c", when: "Sunday, no plans", alt: "A hand raising a green mug of coffee from bed" },
] as const;

export function Lifestyle() {
  return (
    <section className="hv-sec hx-life" aria-labelledby="life-h">
      <div className="wrap">
        <div className="hv-head hx-up">
          <div>
            <Eyebrow>In the wild</Eyebrow>
            <h2 id="life-h" className="hv-h2">
              However you take it,{" "}
              <em>
                <RotatingWords words={["espresso.", "pour-over.", "cold brew.", "with milk."]} label="espresso, pour-over, cold brew or with milk." />
              </em>
            </h2>
          </div>
          <p className="hv-lead">A slow Sunday in bed, a flat white on the way out. Tap a photo to shop the coffee in it.</p>
        </div>
        <div className="hx-mosaic">
          {TILES.map((t) => (
            <Link key={t.m} className={`hx-tile ${t.c}`} href={`/product/${t.p}`}>
              <div className="ph hx-pz">
                <img src={MEDIA[t.m]} alt={t.alt} loading="lazy" />
              </div>
              <div className="cap">
                <span>{t.when}</span>
                <b>
                  {PRODUCT_BY_ID[t.p].name} <Icon name="arrowUpRight" small />
                </b>
              </div>
            </Link>
          ))}
        </div>
        <p className="sample-note">Photos from Unsplash, used as sample lifestyle imagery for this concept.</p>
      </div>
    </section>
  );
}
