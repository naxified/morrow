import z from "@/lib/zod";

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email, like name@example.com"),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
