// Sample reviews written for this design concept. A live store would show verified reviews only.
export interface SampleReview {
  product: string;
  text: string;
  name: string;
  meta: string;
}

export const HOME_REVIEWS: SampleReview[] = [
  {
    product: "daybreak",
    text: "Smooth and chocolatey with no bitterness at all. I drink it black now, which I never did before.",
    name: "Jordan M.",
    meta: "Austin, TX · Daybreak",
  },
  {
    product: "salted-caramel",
    text: "Tastes like a treat without a syrup. The bag smells amazing when you open it in the morning.",
    name: "Priya S.",
    meta: "Denver, CO · Salted Caramel",
  },
  {
    product: "night-shift",
    text: "Skipping a delivery took ten seconds. The roast date on every bag is always from that week.",
    name: "Marcus T.",
    meta: "Chicago, IL · Night Shift subscriber",
  },
  {
    product: "guji",
    text: "Blueberry in a coffee sounded like marketing until I tried it. Now it is my weekend pour-over.",
    name: "Elena R.",
    meta: "Seattle, WA · Ethiopia Guji",
  },
];
