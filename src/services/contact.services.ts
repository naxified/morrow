import { httpClient } from "@/lib/httpClient";
import type { ContactInput } from "@/zod/contact.validation";

export const contactService = {
  /** The API takes the same topic labels the form shows. */
  send: (input: ContactInput) => httpClient.post<{ id: string }>("/contact", input),
};
