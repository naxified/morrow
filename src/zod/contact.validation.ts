import z from "@/lib/zod";

export const CONTACT_TOPICS = ["Order question", "Subscription help", "Wholesale", "Something else"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please add your name."),
  email: z.string().trim().email("Please enter a valid email, like name@example.com."),
  topic: z.enum(CONTACT_TOPICS),
  message: z.string().trim().min(10, "Please add a few more words so we can help."),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** The contact page also takes an optional order number, sent to the team inside the message. */
export const contactPageSchema = contactSchema.extend({
  orderNumber: z
    .string()
    .trim()
    .max(20, "That order number looks too long. It looks like MR-AB12CD.")
    .optional()
    .or(z.literal("")),
});

export type ContactPageInput = z.infer<typeof contactPageSchema>;
