export const PRO_LIFETIME_PRODUCT_ID = "pdt_0Nlj9b0L0Lj9U4e8GZTf0";
export const PRO_YEARLY_PRODUCT_ID = "pdt_0Nlj9aH2v1vJfXxKICtF1";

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

export const PRO_LIFETIME_PLAN = {
  name: "Pro Lifetime",
  price: "$49",
  description:
    "Unlock every premium primitive, forever — including ones we ship later.",
  features: [
    "All current premium primitives",
    "All future premium primitives, no extra charge",
    "Priority support",
  ],
} as const;

export const PRO_YEARLY_PLAN = {
  name: "Pro Yearly",
  price: "$19",
  description: "Unlock every premium primitive, billed annually.",
  features: [
    "All current premium primitives",
    "All future premium primitives, no extra charge",
    "Priority support",
  ],
} as const;
