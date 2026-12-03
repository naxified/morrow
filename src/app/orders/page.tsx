import type { Metadata } from "next";
import { OrderLookup } from "@/components/modules/Order/OrderLookup/OrderLookup";
import { Eyebrow } from "@/components/shared/Eyebrow";

export const metadata: Metadata = {
  title: "Track your order · Morrow Coffee Roasters",
  description: "Find your Morrow order with its number and email to see when it roasts and when it arrives.",
};

export default function OrdersPage() {
  return (
    <section className="pg">
      <div className="wrap">
        <div className="pg-head">
          <Eyebrow>Orders</Eyebrow>
          <h1 className="h2">Track your order.</h1>
          <p>Enter the order number from your receipt and the email you used. You can cancel any order until it starts roasting on Tuesday.</p>
        </div>
        <OrderLookup />
      </div>
    </section>
  );
}
