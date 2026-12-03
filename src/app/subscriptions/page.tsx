import type { Metadata } from "next";
import { SubscriptionManager } from "@/components/modules/Subscription/SubscriptionManager/SubscriptionManager";
import { Eyebrow } from "@/components/shared/Eyebrow";

export const metadata: Metadata = {
  title: "Manage your subscription · Morrow Coffee Roasters",
  description: "Skip, pause, resume or cancel your Morrow coffee subscription. No calls, no fees.",
};

export default function SubscriptionsPage() {
  return (
    <section className="pg">
      <div className="wrap">
        <div className="pg-head">
          <Eyebrow>Subscriptions</Eyebrow>
          <h1 className="h2">Your coffee, on your schedule.</h1>
          <p>Skip a delivery, pause for a while or cancel. Changes made before Monday night apply to Tuesday&apos;s roast.</p>
        </div>
        <SubscriptionManager />
      </div>
    </section>
  );
}
