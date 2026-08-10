// POST-CREATE: make the one-time "Pro" product in the Dodo dashboard,
// then paste its product ID below.
export const PRO_PRODUCT_ID = "pdt_FILL_IN_PRO"; // replace

export const FREE_PLAN = {
  name: "Free",
  price: "$0",
  description: "The full registry of free primitives — no card required.",
  features: [
    "Every free primitive in the registry",
    "Full source, no black-box runtime deps",
    "Community support",
  ],
} as const;

export const PRO_PLAN = {
  name: "Pro",
  price: "$49",
  description:
    "Unlock every premium primitive, forever — including ones we ship later.",
  features: [
    "All current premium primitives",
    "All future premium primitives, no extra charge",
    "Priority support",
  ],
} as const;
