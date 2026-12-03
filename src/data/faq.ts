export interface FaqTopic {
  id: "orders" | "subs" | "coffee" | "returns";
  label: string;
  /** [question, answer] */
  items: [string, string][];
}

export const FAQS: FaqTopic[] = [
  {
    id: "orders",
    label: "Orders and shipping",
    items: [
      [
        "When will my order ship?",
        "We roast every Tuesday. Orders placed by Monday night ship with that roast, within 48 hours. Most US orders arrive in 2 to 4 business days.",
      ],
      ["Do you offer free shipping?", "Yes. Shipping is free on US orders over $40 and on every subscription delivery."],
      ["Can I track my order?", "Yes. You get a tracking link by email the moment your order ships."],
      ["Do you ship outside the US?", "Not yet. We ship to all 50 states, including Alaska and Hawaii."],
    ],
  },
  {
    id: "subs",
    label: "Subscriptions",
    items: [
      ["How does the subscription work?", "Pick your coffee and how often you want it: every 2, 3, 4 or 6 weeks. You save 15% and shipping is always free."],
      ["Can I skip, pause or cancel?", "Anytime, from your account, in a few clicks. No calls, no fees."],
      ["Can I change my coffee?", "Yes. Swap to any coffee, pod or tea before your next delivery date."],
    ],
  },
  {
    id: "coffee",
    label: "Coffee and tea",
    items: [
      ["Whole bean or ground?", "Whole bean stays fresh longest. If you do not have a grinder, choose your brewer and we grind it on roast day."],
      ["How long does coffee stay fresh?", "Best within 4 weeks of the roast date. Keep the bag sealed, away from heat and light."],
      ["Is the flavored coffee sweetened?", "No. We use natural flavors only. There is no sugar and no calories."],
      ["Do the pods fit my brewer?", "They fit most single-serve brewers that use standard pods, and they are compostable."],
    ],
  },
  {
    id: "returns",
    label: "Returns",
    items: [
      ["What if I do not like my coffee?", "Tell us within 30 days. We will send a different coffee or refund you. You do not need to send it back."],
      ["My order arrived damaged.", "Sorry about that. Send us a photo and we will ship a replacement the same week."],
    ],
  },
];
