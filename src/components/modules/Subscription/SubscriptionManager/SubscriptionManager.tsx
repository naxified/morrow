"use client";

import Link from "next/link";
import { useState, useTransition, type FormEvent } from "react";
import { listSubscriptions } from "@/app/subscriptions/_action";
import { Icon } from "@/components/shared/Icon";
import type { Subscription } from "@/types/subscription.types";
import { SubscriptionCard } from "./SubscriptionCard";

/** Email in, subscriptions out. Each card handles its own changes. */
export function SubscriptionManager() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subs, setSubs] = useState<Subscription[] | null>(null);
  const [pending, startTransition] = useTransition();

  const look = (e: FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await listSubscriptions(email);
      if (res.success) {
        setSubs(res.data);
        setError("");
      } else setError(res.message);
    });
  };

  const replace = (next: Subscription) => setSubs((all) => all?.map((s) => (s.id === next.id ? next : s)) ?? null);

  return (
    <>
      <form className="lookup form" onSubmit={look} noValidate>
        <label className="sr" htmlFor="sm-email">
          Email
        </label>
        <input
          id="sm-email"
          className="col-span-full"
          type="email"
          placeholder="Email you subscribed with"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          aria-invalid={!!error}
        />
        {error && (
          <p className="form-err" role="alert">
            {error}
          </p>
        )}
        <button className="btn btn-ink" type="submit" disabled={pending}>
          {pending ? "Looking" : "Show my subscriptions"} <Icon name="arrowRight" small />
        </button>
      </form>

      {subs && subs.length === 0 && (
        <div className="empty mt-10 max-w-[760px] rounded-[20px] bg-tile">
          <b>No subscriptions on that email</b>
          <p>Pick any coffee or pods and choose Subscribe and save 15%.</p>
          <Link className="btn btn-ink" href="/shop">
            Shop coffee
          </Link>
        </div>
      )}
      {subs && subs.length > 0 && (
        <div className="sub-list mt-10 max-w-[900px]">
          {subs.map((s) => (
            <SubscriptionCard key={s.id} sub={s} onChange={replace} />
          ))}
        </div>
      )}
    </>
  );
}
