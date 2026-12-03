import Link from "next/link";
import { Icon } from "@/components/shared/Icon";
import { PRODUCT_BY_ID } from "@/data/products";

/** Dark subscription tile that sits in the grid after the first five products. */
export function PromoTile() {
  return (
    <div className="promo-tile">
      <p className="eyebrow text-white/60">Subscribe and save</p>
      <h3 className="dx mt-3.5">
        15% off
        <br />
        every bag
      </h3>
      <p>Fresh coffee on your rhythm. Skip or cancel anytime.</p>
      <Link className="btn btn-accent btn-sm" href="/#subscribe">
        How it works <Icon name="arrowRight" small />
      </Link>
      <div className="disc" aria-hidden="true" />
      <img src={PRODUCT_BY_ID["salted-caramel"].images.cut} alt="" />
    </div>
  );
}
