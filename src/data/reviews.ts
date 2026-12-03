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

/** Short sample notes for the moving review wall on the home page. Written for this design concept. */
export const REVIEW_WALL: { text: string; name: string; rating: number }[] = [
  { text: "The roast date is from this week. Every single time.", name: "Sam K., Portland", rating: 5 },
  { text: "Daybreak in a moka pot is my whole personality now.", name: "Ana L., Miami", rating: 5 },
  { text: "Finally a decaf that tastes like coffee.", name: "Chris P., Boston", rating: 5 },
  { text: "Opened the bag and the kitchen smelled like a café.", name: "Noor A., Houston", rating: 5 },
  { text: "Pausing my subscription for a trip took one tap.", name: "Leo D., Brooklyn", rating: 4 },
  { text: "Guji as a pour-over is honestly like blueberry tea.", name: "Mei W., San Jose", rating: 5 },
  { text: "Night Shift with oat milk. No sugar needed.", name: "Tom R., Columbus", rating: 5 },
  { text: "The grind was right for my French press out of the box.", name: "Ivy H., Raleigh", rating: 4 },
  { text: "Salted Caramel smells like dessert, tastes like coffee.", name: "Dev S., Phoenix", rating: 5 },
  { text: "Arrived two days after the roast. Noticeably fresher.", name: "Ruth B., Madison", rating: 5 },
];
