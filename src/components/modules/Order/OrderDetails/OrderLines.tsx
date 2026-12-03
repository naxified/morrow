import { money2 } from "@/lib/money";
import type { Order } from "@/types/order.types";

/** What was ordered, with the totals the API charged. */
export function OrderLines({ order }: { order: Order }) {
  return (
    <>
      {order.lines.map((l, i) => {
        const opt = [l.sizeLabel, l.grind, l.everyWeeks ? `Every ${l.everyWeeks} weeks` : ""].filter(Boolean).join(" · ");
        return (
          <div className="line" key={i}>
            <div>
              <b>
                {l.everyWeeks ? "Subscription: " : ""}
                {l.productName}
                {l.quantity > 1 ? ` × ${l.quantity}` : ""}
              </b>
              <div className="opt">{opt}</div>
            </div>
            <span className="pr">{money2(l.lineTotal)}</span>
          </div>
        );
      })}
      <div className="co-tot">
        <div>
          <span>Subtotal</span>
          <span>{money2(order.subtotal)}</span>
        </div>
        <div>
          <span>Shipping</span>
          <span>{order.shipping ? money2(order.shipping) : "Free"}</span>
        </div>
        {order.discount > 0 && (
          <div className="save">
            <span>Welcome code {order.discountCode}</span>
            <span>−{money2(order.discount)}</span>
          </div>
        )}
        <div className="grand">
          <span>Total</span>
          <span>{money2(order.total)}</span>
        </div>
      </div>
    </>
  );
}
