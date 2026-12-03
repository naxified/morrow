import type { Metadata } from "next";
import { SubscriptionManager } from "@/components/modules/Subscription/SubscriptionManager/SubscriptionManager";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { RiseTitle } from "@/components/shared/Motion/RiseTitle";

export const metadata: Metadata = {
  title: "Manage your subscription · Morrow Coffee Roasters",
  description: "Skip, pause, resume or cancel your Morrow coffee subscription. No calls, no fees.",
};

export default function SubscriptionsPage() {
  return (
    <section className="pg">
      <div className="wrap">
        <div className="pg-head mo-seq">
          <Eyebrow>Subscriptions</Eyebrow>
          <RiseTitle className="h2" text="Your coffee," accent="on your schedule." />
          <p>Skip a delivery, pause for a while or cancel. Changes made before Monday night apply to Tuesday&apos;s roast.</p>
        </div>
        <div className="mo-rise">
          <SubscriptionManager />
        </div>
      </div>
    </section>
  );
}
