"use server";

import { attempt } from "@/lib/action";
import { getEnv } from "@/lib/env";
import { newsletterService } from "@/services/newsletter.services";
import type { ActionResult } from "@/types/api.types";
import type { NewsletterSignup } from "@/types/newsletter.types";
import { newsletterSchema } from "@/zod/newsletter.validation";

/** Signs the visitor up for the Tuesday letter and returns their welcome code. */
export async function joinNewsletter(email: string): Promise<ActionResult<NewsletterSignup>> {
  const parsed = newsletterSchema.safeParse({ email });
  if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message ?? "Please check your email" };
  // Without an API the store runs as a design concept and shows the sample code
  if (!getEnv().apiUrl)
    return { success: true, message: "You are in", data: { email: parsed.data.email, discountCode: "MORNING15", alreadySubscribed: false } };
  return attempt(() => newsletterService.subscribe(parsed.data.email), "You are in");
}
