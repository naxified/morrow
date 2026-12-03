"use server";

import { attempt } from "@/lib/action";
import { newsletterService } from "@/services/newsletter.services";
import type { ActionResult } from "@/types/api.types";
import type { NewsletterSignup } from "@/types/newsletter.types";
import { newsletterSchema } from "@/zod/newsletter.validation";

/** Signs the visitor up for the Tuesday letter and returns their welcome code. */
export async function joinNewsletter(email: string): Promise<ActionResult<NewsletterSignup>> {
  const parsed = newsletterSchema.safeParse({ email });
  if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message ?? "Please check your email" };
  return attempt(() => newsletterService.subscribe(parsed.data.email), "You are in");
}
