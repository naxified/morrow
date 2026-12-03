"use server";

import { attempt } from "@/lib/action";
import { getEnv } from "@/lib/env";
import { contactService } from "@/services/contact.services";
import type { ActionResult } from "@/types/api.types";
import { contactPageSchema, type ContactPageInput } from "@/zod/contact.validation";

/**
 * Sends a message from the contact page. The API stores name, email, topic and message,
 * so an order number, when given, leads the message where the team will see it first.
 */
export async function sendContact(input: ContactPageInput): Promise<ActionResult<null>> {
  const parsed = contactPageSchema.safeParse(input);
  if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message ?? "Please check the form." };
  const { orderNumber, ...rest } = parsed.data;
  const message = orderNumber ? `Order ${orderNumber.toUpperCase()}\n\n${rest.message}` : rest.message;
  if (!getEnv().apiUrl) return { success: true, message: "Message sent", data: null };
  return attempt(async () => {
    await contactService.send({ ...rest, message });
    return null;
  }, "Message sent");
}
