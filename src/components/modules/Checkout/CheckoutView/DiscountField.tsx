"use client";

import { useState, useTransition } from "react";
import { checkDiscount } from "@/app/checkout/_action";

interface Props {
  applied: string | null;
  onApply: (code: string | null) => void;
}

/** Lets a newsletter subscriber apply their welcome code before paying. */
export function DiscountField({ applied, onApply }: Props) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  const apply = () => {
    setError("");
    startTransition(async () => {
      const res = await checkDiscount(code);
      if (!res.success) return setError(res.message);
      if (!res.data.valid) return setError("That code is not valid or was already used.");
      onApply(res.data.code);
    });
  };

  if (applied) {
    return (
      <div className="co-card">
        <h3>Welcome code</h3>
        <p className="code-ok" role="status">
          {applied} is on. You save 15% on one-off bags.
        </p>
        <button type="button" className="link mt-2 text-sm font-semibold underline" onClick={() => onApply(null)}>
          Remove code
        </button>
      </div>
    );
  }

  return (
    <div className="co-card">
      <h3>Welcome code</h3>
      <div className="code-row">
        <label className="sr" htmlFor="co-code">
          Welcome code
        </label>
        <input id="co-code" placeholder="MORNING-XXXX" value={code} onChange={(e) => setCode(e.target.value)} aria-invalid={!!error} />
        <button type="button" className="btn btn-line" onClick={apply} disabled={pending || code.trim().length < 4}>
          {pending ? "Checking" : "Apply"}
        </button>
      </div>
      {error && (
        <p className="form-err mt-2" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
