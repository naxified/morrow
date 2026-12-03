import { describe, expect, it } from "vitest";
import { checkoutSchema, orderLookupSchema } from "./checkout.validation";

const valid = { email: " Sam@Example.com ", fullName: "Sam Rivera", address1: "1 Main St", city: "Portland", state: "or", postalCode: "97214" };

describe("checkoutSchema", () => {
  it("tidies the email and state", () => {
    const out = checkoutSchema.parse(valid);
    expect(out.email).toBe("sam@example.com");
    expect(out.state).toBe("OR");
  });

  it("rejects a state we do not ship to", () => {
    expect(checkoutSchema.safeParse({ ...valid, state: "ZZ" }).success).toBe(false);
  });

  it("accepts ZIP+4", () => {
    expect(checkoutSchema.safeParse({ ...valid, postalCode: "97214-1234" }).success).toBe(true);
  });

  it("names the first problem in plain words", () => {
    const r = checkoutSchema.safeParse({ ...valid, postalCode: "9721" });
    expect(r.success ? "" : r.error.issues[0]?.message).toBe("Use a US ZIP code, like 97214.");
  });
});

describe("orderLookupSchema", () => {
  it("upper-cases the order number", () => {
    expect(orderLookupSchema.parse({ number: "mr-7kq2x9", email: "sam@example.com" }).number).toBe("MR-7KQ2X9");
  });

  it("rejects numbers in the wrong shape", () => {
    expect(orderLookupSchema.safeParse({ number: "12345", email: "sam@example.com" }).success).toBe(false);
  });
});
