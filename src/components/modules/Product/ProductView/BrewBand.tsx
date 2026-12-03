import { MEDIA } from "@/data/media";
import { BAND } from "@/data/productContent";
import { tint } from "@/lib/tint";
import type { Product } from "@/types/product.types";
import { contentKind } from "./productHelpers";

/** "How we like it": a brew photo and three numbers on the bag's own soft colour. */
export function BrewBand({ p }: { p: Product }) {
  const band = BAND[contentKind(p)];
  return (
    <section className="sec" aria-labelledby="pair-h">
      <div className="wrap">
        <div className="brew-band" style={{ "--bb": tint(p.bg, 0.84) } as React.CSSProperties}>
          <div className="band-media">
            <img src={MEDIA[band.img]} alt={band.alt} loading="lazy" />
          </div>
          <div className="band-copy">
            <p className="eyebrow">How we like it</p>
            <h2 id="pair-h" className="h2 mt-3">
              {band.title}
            </h2>
            <p className="lead">{band.text}</p>
            <div className="band-stats">
              {band.s.map(([v, k]) => (
                <div key={k}>
                  <b>{v}</b>
                  <span>{k}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
