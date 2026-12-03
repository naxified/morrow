import type { MediaKey } from "./media";

// Copy for the product page: brew guides, FAQs, tasting profiles and sample reviews.
// Reviews are sample content written for this design concept.

export type ContentKind = "coffee" | "flavored" | "pods" | "tea";

/** Two lifestyle photos per style: [photo, photo, alt, alt] */
export const LIFE: Record<string, [MediaKey, MediaKey, string, string]> = {
  blends: ["latte-wood", "pourover-chemex", "Latte in a ceramic cup on a wooden table", "Pour-over coffee brewing in a glass carafe"],
  dark: ["cold-brew-jar", "beans-dark-full", "Cold brew coffee in a glass jar", "Freshly roasted dark coffee beans"],
  single: ["pourover-chemex", "coffee-cherries", "Pour-over coffee brewing in a glass carafe", "Ripe red coffee cherries"],
  flavored: ["iced-latte", "latte-art-hand", "Iced latte with milk swirling into coffee", "Hand holding a latte with latte art"],
  pods: ["espresso-tools", "lattes-aerial", "Espresso being brewed into a small cup", "Lattes on a table seen from above"],
  tea: ["tea-glass-pots", "pourover-kettle", "Tea brewing in glass teapots", "Hot water poured from a gooseneck kettle"],
};

/** Tasting profile bars, 0 to 100: body, sweetness, acidity, roast (tea: strength, sweetness, spice, floral) */
export const PROFILE: Record<string, [number, number, number, number]> = {
  daybreak: [65, 70, 45, 55],
  "night-shift": [92, 50, 20, 95],
  guji: [40, 75, 88, 25],
  huila: [60, 72, 58, 55],
  decaf: [60, 62, 35, 55],
  "salted-caramel": [62, 85, 35, 55],
  hazelnut: [70, 78, 30, 60],
  vanilla: [52, 82, 38, 40],
  "maple-pecan": [64, 88, 32, 55],
  "daybreak-pods": [62, 68, 45, 55],
  "night-shift-pods": [90, 48, 20, 95],
  "earl-grey": [70, 55, 10, 70],
  chamomile: [30, 70, 5, 85],
  chai: [80, 60, 90, 20],
};

export const RELATED: Record<string, string[]> = {
  daybreak: ["night-shift", "daybreak-pods", "salted-caramel", "huila"],
  "night-shift": ["daybreak", "night-shift-pods", "hazelnut", "decaf"],
  guji: ["huila", "daybreak", "decaf", "earl-grey"],
  huila: ["guji", "daybreak", "decaf", "salted-caramel"],
  decaf: ["daybreak", "huila", "chamomile", "vanilla"],
  "salted-caramel": ["hazelnut", "vanilla", "maple-pecan", "daybreak"],
  hazelnut: ["salted-caramel", "vanilla", "maple-pecan", "night-shift"],
  vanilla: ["salted-caramel", "hazelnut", "maple-pecan", "decaf"],
  "maple-pecan": ["salted-caramel", "hazelnut", "vanilla", "chai"],
  "daybreak-pods": ["night-shift-pods", "daybreak", "salted-caramel", "chai"],
  "night-shift-pods": ["daybreak-pods", "night-shift", "hazelnut", "earl-grey"],
  "earl-grey": ["chai", "chamomile", "vanilla", "daybreak"],
  chamomile: ["earl-grey", "chai", "decaf", "vanilla"],
  chai: ["earl-grey", "chamomile", "maple-pecan", "salted-caramel"],
};

export const INGREDIENTS: Record<string, string> = {
  "earl-grey": "Assam black tea, bergamot oil, vanilla, cornflower petals",
  chamomile: "Chamomile flowers, lemon balm, honeybush, natural honey flavor",
  chai: "Assam black tea, cardamom, cinnamon, ginger, clove, black pepper",
};

export const MORE_ABOUT: Record<ContentKind, string> = {
  coffee:
    "We roast in small batches every Tuesday and ship within 48 hours, so it arrives at its best. Rest the bag for a day or two after it lands for the sweetest cup.",
  flavored: "We add natural flavor oils right after roasting, so it smells amazing the moment you open the bag. No sugar, no syrups, nothing artificial.",
  pods: "Each pod holds 10 g of freshly ground coffee, sealed the day it is roasted. The pods are certified compostable, and the box is recyclable.",
  tea: "Whole leaves and real spices, packed fresh in a resealable tin-tie bag. Steep it twice: the second cup is often the best one.",
};

export const BREW_STEPS: Record<"coffee" | "pods" | "tea", string[]> = {
  coffee: [
    "Use 2 tablespoons (10 g) of coffee for every 6 oz of water.",
    "Heat water to about 200°F, just off the boil.",
    "Brew for 4 minutes in a French press, or follow your drip machine.",
    "Taste, then go stronger or lighter next time.",
  ],
  pods: [
    "Fill your brewer with fresh, cold water.",
    "Pop in a pod and choose the 8 oz cup size for best flavor.",
    "For iced coffee, brew 6 oz straight over a full glass of ice.",
    "Drop the used pod in your compost bin.",
  ],
  tea: [
    "Use 1 teaspoon of leaves for every 8 oz of water.",
    "Heat water to 205°F for black tea or a full boil for herbal.",
    "Steep for 3 to 5 minutes, then strain.",
    "Add milk or honey if you like. Steep the leaves again for a second cup.",
  ],
};

export const FAQ: Record<"coffee" | "pods" | "tea", string[]> = {
  coffee: [
    "Should I buy whole bean or ground? Whole bean stays fresh longer. If you do not own a grinder, pick your brewer and we grind it on roast day.",
    "How long does it stay fresh? Best within 4 weeks of the roast date on the bag. Keep it sealed, away from heat and light.",
  ],
  pods: [
    "Will these fit my brewer? They fit most single-serve brewers that use standard pods.",
    "Are the pods really compostable? Yes. They are certified for industrial composting. Check your local program first.",
  ],
  tea: [
    "How much caffeine is in it? Black tea has about half the caffeine of coffee. Herbal tea has none.",
    "How long does it keep? About 12 months sealed. Store it away from heat, light and strong smells.",
  ],
};

export interface BrewBand {
  img: MediaKey;
  alt: string;
  title: string;
  text: string;
  s: [string, string][];
}

export const BAND: Record<ContentKind, BrewBand> = {
  coffee: {
    img: "pourover-kettle",
    alt: "Hot water poured slowly from a gooseneck kettle over coffee",
    title: "Brewed slow, tastes sweeter",
    text: "Pour-over brings out the sweetness and fruit. A French press gives a fuller, rounder cup. Both are easy to get right.",
    s: [
      ["1:16", "Coffee to water"],
      ["200°F", "Water temperature"],
      ["4 min", "Total brew time"],
    ],
  },
  flavored: {
    img: "iced-latte",
    alt: "Iced latte with milk swirling into coffee",
    title: "Even better over ice",
    text: "Brew it double strength, pour it over a full glass of ice and add a splash of oat milk. Dessert, without the sugar.",
    s: [
      ["0 g", "Added sugar"],
      ["0", "Calories per cup"],
      ["100%", "Natural flavors"],
    ],
  },
  pods: {
    img: "espresso-tools",
    alt: "Espresso brewing into a small cup",
    title: "Fresh coffee, one button",
    text: "Every pod is filled and sealed on roast day, so you get real fresh-roasted flavor at the push of a button.",
    s: [
      ["10 g", "Coffee per pod"],
      ["8 oz", "Best cup size"],
      ["100%", "Compostable"],
    ],
  },
  tea: {
    img: "tea-glass-pots",
    alt: "Tea steeping in glass teapots",
    title: "Steep it twice",
    text: "Whole leaves open up slowly. Your second steep is often softer and sweeter than the first.",
    s: [
      ["1 tsp", "Per 8 oz cup"],
      ["4 min", "Steep time"],
      ["2x", "Steeps per serving"],
    ],
  },
};

export interface PoolReview {
  /** stars */
  r: number;
  /** days ago */
  d: number;
  /** helpful votes */
  h: number;
  n: string;
  l: string;
  sub?: number;
  /** "own" uses the product photo, otherwise a media key */
  ph?: "own" | MediaKey;
  t: string;
  /** {n} product name, {note} and {note2} its first two notes */
  x: string;
}

export const REVIEWS_COFFEE: PoolReview[] = [
  {
    r: 5,
    d: 3,
    h: 24,
    n: "Jordan M.",
    l: "Austin, TX",
    sub: 1,
    t: "My new everyday coffee",
    x: "Smooth, sweet and never bitter. I taste the {note} right away. I have stopped buying coffee anywhere else.",
  },
  {
    r: 5,
    d: 9,
    h: 18,
    n: "Priya S.",
    l: "Denver, CO",
    ph: "own",
    t: "Smells amazing when you open it",
    x: "The {note2} comes through even with milk. It arrived two days after it was roasted.",
  },
  {
    r: 4,
    d: 16,
    h: 9,
    n: "Chris L.",
    l: "Columbus, OH",
    t: "Really good, a bit strong for me",
    x: "Great flavor. I use a little less coffee than the bag says and it is perfect now.",
  },
  {
    r: 5,
    d: 22,
    h: 14,
    n: "Dana R.",
    l: "Portland, OR",
    sub: 1,
    ph: "latte-wood",
    t: "Subscribing was easy",
    x: "I get {n} every three weeks. Skipping a delivery took ten seconds when I went on vacation.",
  },
  {
    r: 5,
    d: 35,
    h: 11,
    n: "Marcus T.",
    l: "Chicago, IL",
    t: "Fresh, and you can tell",
    x: "The roast date is right on the bag and it is always from that week. Big difference from the grocery store.",
  },
  {
    r: 3,
    d: 48,
    h: 4,
    n: "Alex K.",
    l: "Raleigh, NC",
    t: "Good, not my favorite",
    x: "Nicely made and well packed. I just prefer something darker. Support helped me pick a different one.",
  },
  {
    r: 5,
    d: 61,
    h: 7,
    n: "Sam W.",
    l: "Phoenix, AZ",
    sub: 1,
    t: "Great in my drip machine",
    x: "No fancy gear needed. It tastes great from a basic drip machine, which is all I have.",
  },
  {
    r: 4,
    d: 75,
    h: 5,
    n: "Taylor B.",
    l: "Nashville, TN",
    ph: "pour-into-mug",
    t: "Lovely cup",
    x: "Sweet and balanced. Would love a bigger bag size, so I will try the 2 lb next time.",
  },
];

export const REVIEWS_TEA: PoolReview[] = [
  {
    r: 5,
    d: 4,
    h: 16,
    n: "Hannah P.",
    l: "Seattle, WA",
    ph: "tea-glass-pots",
    t: "So much flavor",
    x: "You can see the whole leaves and spices. The {note} is real, not perfume-y at all.",
  },
  {
    r: 5,
    d: 12,
    h: 12,
    n: "Omar F.",
    l: "Atlanta, GA",
    sub: 1,
    t: "My afternoon ritual",
    x: "{n} with a splash of milk at 3 p.m. has replaced my second coffee. No crash.",
  },
  {
    r: 4,
    d: 20,
    h: 6,
    n: "Grace L.",
    l: "Boston, MA",
    t: "Lovely, steep it longer",
    x: "At 3 minutes it was light. At 5 minutes it is perfect, with a lot of {note2}.",
  },
  {
    r: 5,
    d: 33,
    h: 9,
    n: "Mia D.",
    l: "San Diego, CA",
    ph: "own",
    t: "Second steep is the best",
    x: "I get two good cups from every spoon. Great value for loose leaf this good.",
  },
  {
    r: 3,
    d: 52,
    h: 3,
    n: "Ben C.",
    l: "Minneapolis, MN",
    t: "Nice, but I wanted it stronger",
    x: "Good quality. I like a very strong tea, so I use two spoons now.",
  },
  {
    r: 5,
    d: 70,
    h: 4,
    n: "Ivy N.",
    l: "Tampa, FL",
    sub: 1,
    t: "Arrives fast and fresh",
    x: "Packed well and smells great. The subscription makes sure I never run out.",
  },
];
