import { MEDIA } from "@/data/media";

export function Process() {
  return (
    <section aria-labelledby="proc-h" className="proc-scene">
      <div className="wrap proc-stick">
        <div className="sec-head">
          <div>
            <p className="eyebrow">From farm to cup</p>
            <h2 id="proc-h" className="h2 mt-3">
              How we <em>do it.</em>
            </h2>
          </div>
          <p className="max-w-[40ch]">Three steps, no shortcuts. Every bag is traceable to the farm region and roasted the week it ships.</p>
        </div>
        <div className="proc-line" aria-hidden="true">
          <i />
        </div>
        <div className="proc">
          <div className="rv">
            <figure>
              <img src={MEDIA["coffee-cherries"]} alt="Ripe red coffee cherries on the branch" loading="lazy" />
              <span className="n">01 · SOURCED</span>
            </figure>
            <h3 className="h3">Bought from people we know</h3>
            <p>We pay well above Fairtrade prices to farms and co-ops in Ethiopia, Colombia, Brazil, Peru and Sumatra.</p>
          </div>
          <div className="rv">
            <figure>
              <video src={MEDIA["v-roaster"]} poster={MEDIA["v-roaster-poster"]} autoPlay muted loop playsInline aria-hidden="true" />
              <span className="n">02 · ROASTED</span>
            </figure>
            <h3 className="h3">Roasted every Tuesday</h3>
            <p>Small batches on a 15 kg drum roaster. We taste every batch before it is packed.</p>
          </div>
          <div className="rv">
            <figure>
              <img src={MEDIA["pour-into-mug"]} alt="Fresh coffee poured into a white mug" loading="lazy" />
              <span className="n">03 · SHIPPED</span>
            </figure>
            <h3 className="h3">At your door in days</h3>
            <p>Packed in recyclable bags with the roast date on the front, and shipped within 48 hours.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
