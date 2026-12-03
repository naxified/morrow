export type Brew = "drip" | "espresso" | "press" | "pods";
export type Milk = "black" | "milk" | "sweet";
export type Strength = "light" | "medium" | "bold";

export interface Answers {
  brew: Brew;
  milk: Milk;
  str: Strength;
}

export const QUESTIONS = [
  {
    key: "brew",
    label: "How do you brew?",
    opts: [
      ["drip", "Drip"],
      ["espresso", "Espresso"],
      ["press", "French press"],
      ["pods", "Pod machine"],
    ],
  },
  {
    key: "milk",
    label: "How do you take it?",
    opts: [
      ["black", "Black"],
      ["milk", "With milk"],
      ["sweet", "A little sweet"],
    ],
  },
  {
    key: "str",
    label: "How strong?",
    opts: [
      ["light", "Bright"],
      ["medium", "Balanced"],
      ["bold", "Bold"],
    ],
  },
] as const satisfies readonly { key: keyof Answers; label: string; opts: readonly (readonly [string, string])[] }[];

/** The coffee that best fits how someone brews and drinks it. */
export function pickCoffee({ brew, milk, str }: Answers): string {
  if (brew === "pods") return str === "bold" ? "night-shift-pods" : "daybreak-pods";
  if (milk === "sweet") return str === "light" ? "vanilla" : str === "bold" ? "hazelnut" : "salted-caramel";
  if (str === "bold") return "night-shift";
  if (milk === "black") return str === "light" ? "guji" : "huila";
  return "daybreak";
}

/** One line on why the match fits: "Made for espresso, bold and great with milk." */
export function whyLine({ brew, milk, str }: Answers): string {
  const b = { drip: "a drip brewer", espresso: "espresso", press: "a French press", pods: "your pod machine" }[brew];
  const m = { black: "black", milk: "with milk", sweet: "a little sweet" }[milk];
  const t = { light: "bright", medium: "balanced", bold: "bold" }[str];
  return `Made for ${b}, ${t} and great ${m}.`;
}

/** A stable 91 to 98 percent match score so each answer set reads a little differently. */
export function matchScore(a: Answers): number {
  const idx = (k: keyof Answers, i: number) => QUESTIONS[i].opts.findIndex((o) => o[0] === a[k]);
  return 91 + ((idx("brew", 0) + idx("milk", 1) * 2 + idx("str", 2) * 3) % 8);
}
