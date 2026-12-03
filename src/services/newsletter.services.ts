import { httpClient } from "@/lib/httpClient";
import type { DiscountCheck, NewsletterSignup } from "@/types/newsletter.types";

export const newsletterService = {
  subscribe: (email: string) => httpClient.post<NewsletterSignup>("/newsletter", { email }),
  checkCode: (code: string) => httpClient.get<DiscountCheck>(`/newsletter/codes/${encodeURIComponent(code)}`),
};
