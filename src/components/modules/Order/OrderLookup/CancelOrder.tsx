"use client";

import { useState, useTransition } from "react";
import { cancelOrder } from "@/app/orders/_action";
import type { Order } from "@/types/order.types";

/** Two-step cancel: the first press asks, the second cancels. Only shown before roasting starts. */
export function CancelOrder({ order, onCancelled }: { order: Order; onCancelled: (o: Order) => void }) {
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  if (!order.canCancel) return null;

  const cancel = () =>
    startTransition(async () => {
      const res = await cancelOrder({ number: order.number, email: order.email });
      if (res.success) onCancelled(res.data);
      else setError(res.message);
    });

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {asking ? (
        <>
          <span className="text-[15px] font-semibold">Cancel this order?</span>
          <button className="btn btn-ink btn-sm" onClick={cancel} disabled={pending}>
            {pending ? "Cancelling" : "Yes, cancel it"}
          </button>
          <button className="btn btn-line btn-sm" onClick={() => setAsking(false)} disabled={pending}>
            Keep it
          </button>
        </>
      ) : (
        <button className="btn btn-line btn-sm" onClick={() => setAsking(true)}>
          Cancel order
        </button>
      )}
      {error && (
        <p className="form-err w-full" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
