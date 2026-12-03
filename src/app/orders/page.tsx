import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderLookup } from "@/components/modules/Order/OrderLookup/OrderLookup";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { RiseTitle } from "@/components/shared/Motion/RiseTitle";

export const metadata: Metadata = {
  title: "Track your order · Morrow Coffee Roasters",
  description: "Find your Morrow order with its number and email to see when it roasts and when it arrives.",
};

/** Reads ?n= so the link on the thank-you screen fills in the order number. */
async function LookupFromLink({ searchParams }: { searchParams: PageProps<"/orders">["searchParams"] }) {
  const { n } = await searchParams;
  const number = typeof n === "string" && /^MR-[A-Z0-9]{6}$/i.test(n) ? n.toUpperCase() : "";
  return <OrderLookup key={number} initialNumber={number} />;
}

export default function OrdersPage({ searchParams }: PageProps<"/orders">) {
  return (
    <section className="pg">
      <div className="wrap">
        <div className="pg-head mo-seq">
          <Eyebrow>Orders</Eyebrow>
          <RiseTitle className="h2" text="Track your" accent="order." />
          <p>Enter the order number from your receipt and the email you used. You can cancel any order until it starts roasting on Tuesday.</p>
        </div>
        <div className="mo-rise">
          <Suspense fallback={<OrderLookup />}>
            <LookupFromLink searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
