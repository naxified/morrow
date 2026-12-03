"use client";

import { useState, useTransition } from "react";
import { changeSubscription } from "@/app/subscriptions/_action";
import { useStoreUI } from "@/components/modules/Store/StoreUI";
import { shortDay } from "@/lib/dates";
import { money2 } from "@/lib/money";
import type { Subscription, SubscriptionAction } from "@/types/subscription.types";

const STATUS: Record<Subscription["status"], string> = { active: "Active", paused: "Paused", cancelled: "Cancelled" };

/** One subscription with its next dates and the changes that fit its status. */
export function SubscriptionCard({ sub, onChange }: { sub: Subscription; onChange: (s: Subscription) => void }) {
  const ui = useStoreUI();
  const [pending, startTransition] = useTransition();
  const [confirming, setConfirming] = useState(false);

  const act = (action: SubscriptionAction) =>
    startTransition(async () => {
      const res = await changeSubscription(sub.id, sub.email, action);
      ui.say(res.message);
      setConfirming(false);
      if (res.success) onChange(res.data);
    });

  const opt = [sub.sizeLabel, sub.grind, `${sub.bags} per delivery`, `Every ${sub.everyWeeks} weeks`].filter(Boolean).join(" · ");

  return (
    <article className="sub-card" aria-busy={pending}>
      <div className="th">
        <img src={sub.product.imageUrl} alt="" />
      </div>
      <div>
        <span className={`ord-pill ${sub.status === "cancelled" ? "cancelled" : ""}`}>{STATUS[sub.status]}</span>
        <b className="mt-2 block">{sub.product.name}</b>
        <div className="opt">{opt}</div>
        <div className="opt">
          {money2(sub.pricePerDelivery)} a delivery <s className="ml-1">{money2(sub.fullPrice)}</s>
        </div>
        {sub.upcoming.length > 0 && (
          <div className="sub-dates" aria-label="Next deliveries">
            {sub.upcoming.map((d) => (
              <span key={d}>{shortDay(d)}</span>
            ))}
          </div>
        )}
      </div>
      <div className="sub-acts">
        {sub.status === "active" && (
          <>
            <button className="btn btn-line btn-sm" onClick={() => act("skip")} disabled={pending}>
              Skip next
            </button>
            <button className="btn btn-line btn-sm" onClick={() => act("pause")} disabled={pending}>
              Pause
            </button>
          </>
        )}
        {sub.status === "paused" && (
          <button className="btn btn-ink btn-sm" onClick={() => act("resume")} disabled={pending}>
            Resume
          </button>
        )}
        {sub.status !== "cancelled" &&
          (confirming ? (
            <>
              <button className="btn btn-ink btn-sm" onClick={() => act("cancel")} disabled={pending}>
                Yes, cancel
              </button>
              <button className="btn btn-line btn-sm" onClick={() => setConfirming(false)} disabled={pending}>
                Keep it
              </button>
            </>
          ) : (
            <button className="btn btn-line btn-sm" onClick={() => setConfirming(true)} disabled={pending}>
              Cancel
            </button>
          ))}
      </div>
    </article>
  );
}
