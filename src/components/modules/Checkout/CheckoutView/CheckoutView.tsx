"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/modules/Store/useCart";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import { useHydrated } from "@/hooks/useHydrated";
import { money2 } from "@/lib/money";
import { AddressFields } from "./AddressFields";
import { checkoutTotals } from "./checkoutTotals";
import { CheckoutSummary } from "./CheckoutSummary";
import { DiscountField } from "./DiscountField";
import { OrderPlaced } from "./OrderPlaced";
import { useCheckout } from "./useCheckout";
import { RiseTitle } from "@/components/shared/Motion/RiseTitle";

export function CheckoutView() {
  const { cart, count } = useCart();
  const [code, setCode] = useState<string | null>(null);
  const co = useCheckout(cart, code);
  const totals = checkoutTotals(cart, !!code);
  const hydrated = useHydrated();

  if (co.placed) return <OrderPlaced order={co.placed} />;

  // The cart lives in the browser, so wait for it instead of flashing "empty"
  if (!hydrated) return <div className="min-h-[60vh]" aria-busy="true" />;

  if (count === 0) {
    return (
      <div className="empty mo-rise rounded-[20px] bg-tile py-24">
        <div className="ei">
          <Icon name="bag" />
        </div>
        <b>Your cart is empty</b>
        <p>Add a coffee, pods or tea to check out.</p>
        <Link className="btn btn-ink" href="/shop">
          Shop coffee
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="pg-head mo-seq">
        <Eyebrow>Checkout</Eyebrow>
        <RiseTitle className="h2" text="Almost" accent="there." />
        <p>Fresh from Tuesday&apos;s roast. Shipping is free over $40 and on every subscription.</p>
      </div>
      <div className="co mo-rise">
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            co.submit();
          }}
        >
          <AddressFields form={co.form} invalid={co.invalid} set={co.set} />
          <DiscountField applied={code} onApply={setCode} />
          {co.error && (
            <p className="form-err mt-4" role="alert">
              {co.error}
            </p>
          )}
          <button className="btn btn-ink btn-block btn-xl mt-5" type="submit" disabled={co.pending}>
            <Icon name="lock" small />
            <span>{co.pending ? "Placing your order" : `Place order · ${money2(totals.total)}`}</span>
          </button>
          <p className="co-note text-center">This is a demo store. No card is charged and your order is saved as pending.</p>
        </form>
        <CheckoutSummary cart={cart} totals={totals} code={code} />
      </div>
    </>
  );
}
