import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact.validation";
import { newsletterSchema } from "./newsletter.validation";

describe("newsletterSchema", () => {
  it("trims the email", () => {
    expect(newsletterSchema.parse({ email: " sam@example.com " }).email).toBe("sam@example.com");
  });

  it("rejects an email without a domain", () => {
    expect(newsletterSchema.safeParse({ email: "sam@" }).success).toBe(false);
  });
});

describe("contactSchema", () => {
  const ok = { name: "Sam", email: "sam@example.com", topic: "Wholesale" as const, message: "Do you sell to cafes?" };

  it("accepts a full message", () => {
    expect(contactSchema.safeParse(ok).success).toBe(true);
  });

  it("asks for a few more words on very short messages", () => {
    const r = contactSchema.safeParse({ ...ok, message: "hi" });
    expect(r.success ? "" : r.error.issues[0]?.message).toBe("Please add a few more words so we can help.");
  });
});
