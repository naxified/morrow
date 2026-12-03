import { COLLECTION_INFO, inCollection } from "@/data/collections";
import { tint } from "@/lib/tint";
import type { Collection } from "@/types/product.types";

/** Collection title and intro beside a fanned stack of three bags from it. */
export function CollectionHero({ coll }: { coll: Collection }) {
  const info = COLLECTION_INFO[coll];
  const stack = inCollection(coll).slice(0, 3);
  return (
    <section className="coll-hero" aria-labelledby="coll-h">
      <div>
        <p className="eyebrow">{info.eyebrow}</p>
        <h1 id="coll-h" className="h1 mt-3" key={`h${coll}`}>
          {info.title}
        </h1>
        <p className="lead">{info.lead}</p>
      </div>
      <div className="coll-stack" aria-hidden="true" key={`s${coll}`} style={{ background: tint(info.bg, 0.8) }}>
        {stack.map((p, i) => (
          <img key={p.id} className={`k${i}`} src={p.images.cut} alt="" />
        ))}
      </div>
    </section>
  );
}
