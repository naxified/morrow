"use server";

import { attempt } from "@/lib/action";
import { getEnv } from "@/lib/env";
import { contactService } from "@/services/contact.services";
import type { ActionResult } from "@/types/api.types";
import { contactSchema, type ContactInput } from "@/zod/contact.validation";

/** Sends a message from the story page contact form. */
export async function sendMessage(input: ContactInput): Promise<ActionResult<null>> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message ?? "Please check the form." };
  if (!getEnv().apiUrl) return { success: true, message: "Message sent", data: null };
  return attempt(async () => {
    await contactService.send(parsed.data);
    return null;
  }, "Message sent");
}
