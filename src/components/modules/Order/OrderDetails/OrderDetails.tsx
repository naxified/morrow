import type { ReactNode } from "react";
import { dayRange, shortDay } from "@/lib/dates";
import type { Order } from "@/types/order.types";
import { OrderLines } from "./OrderLines";
import { OrderTimeline } from "./OrderTimeline";

const STATUS_LABEL: Record<Order["status"], string> = {
  pending: "Waiting for roast day",
  paid: "Waiting for roast day",
  roasting: "Roasting",
  shipped: "On its way",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

/** One order: number, status, timeline, where it ships and what is in it. `actions` sits under the lines. */
export function OrderDetails({ order, actions }: { order: Order; actions?: ReactNode }) {
  const a = order.shipTo;
  return (
    <article className="ord" aria-label={`Order ${order.number}`}>
      <div className="ord-top">
        <b>Order {order.number}</b>
        <span className={`ord-pill ${order.status}`}>{STATUS_LABEL[order.status]}</span>
      </div>
      <OrderTimeline steps={order.timeline} />
      <div className="ord-meta">
        <div>
          <span>Roasted on</span>
          <p>{shortDay(order.roastDate)}</p>
        </div>
        <div>
          <span>{order.arrives ? "Expected" : "Status"}</span>
          <p>{order.arrives ? dayRange(order.arrives.from, order.arrives.to) : STATUS_LABEL[order.status]}</p>
        </div>
        <div>
          <span>Ships to</span>
          <p>
            {order.fullName}
            <br />
            {a.address1}
            {a.address2 ? `, ${a.address2}` : ""}
            <br />
            {a.city}, {a.state} {a.postalCode}
          </p>
        </div>
      </div>
      <OrderLines order={order} />
      {actions}
    </article>
  );
}
