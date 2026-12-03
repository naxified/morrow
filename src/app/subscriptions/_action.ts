"use server";

import { attempt } from "@/lib/action";
import z from "@/lib/zod";
import { subscriptionService } from "@/services/subscription.services";
import type { ActionResult } from "@/types/api.types";
import type { Subscription, SubscriptionAction } from "@/types/subscription.types";

const email = z.string().trim().toLowerCase().email("Please enter the email you subscribed with.");
const ACTIONS = ["skip", "pause", "resume", "cancel"] as const;

const DONE: Record<SubscriptionAction, string> = {
  skip: "Next delivery skipped",
  pause: "Subscription paused",
  resume: "Subscription resumed",
  cancel: "Subscription cancelled",
};

/** Every subscription on an email, newest first. */
export async function listSubscriptions(input: string): Promise<ActionResult<Subscription[]>> {
  const parsed = email.safeParse(input);
  if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message ?? "Please check your email." };
  return attempt(() => subscriptionService.list(parsed.data), "Subscriptions found");
}

/** Skip, pause, resume or cancel one subscription. */
export async function changeSubscription(id: string, owner: string, action: SubscriptionAction): Promise<ActionResult<Subscription>> {
  const parsed = z.object({ id: z.uuid(), owner: email, action: z.enum(ACTIONS) }).safeParse({ id, owner, action });
  if (!parsed.success) return { success: false, message: "That change could not be made." };
  return attempt(() => subscriptionService.act(parsed.data.id, parsed.data.owner, parsed.data.action), DONE[parsed.data.action]);
}
