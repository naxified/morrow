import { httpClient } from "@/lib/httpClient";
import type { Subscription, SubscriptionAction } from "@/types/subscription.types";

const q = (email: string) => `?email=${encodeURIComponent(email)}`;

export const subscriptionService = {
  list: (email: string) => httpClient.get<Subscription[]>(`/subscriptions${q(email)}`),
  act: (id: string, email: string, action: SubscriptionAction) => httpClient.post<Subscription>(`/subscriptions/${id}/${action}${q(email)}`),
};
