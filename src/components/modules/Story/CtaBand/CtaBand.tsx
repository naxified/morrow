import Link from "next/link";
import { PRODUCT_BY_ID } from "@/data/products";

export function CtaBand() {
  return (
    <section className="sec" aria-label="Shop">
      <div className="wrap">
        <div className="news cta-band">
          <div className="sunbig" aria-hidden="true" />
          <div>
            <h2 className="dx">
              Taste the
              <br />
              <em>difference.</em>
            </h2>
            <p>Start with Daybreak, our best seller. Free shipping on orders over $40.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link className="btn btn-white" href="/product/daybreak">
                Shop Daybreak
              </Link>
              <Link className="btn btn-line-light" href="/shop">
                Shop all coffee
              </Link>
            </div>
          </div>
          <div className="cta-pack" aria-hidden="true">
            <img src={PRODUCT_BY_ID.daybreak.images.cut} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
