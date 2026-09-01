import { FeatureConfig } from "../types";

export const products: FeatureConfig = {
  slug: "products",
  name: "Products",
  premium: true,
  description:
    "Minimal product catalog and detail pages, backed by a swappable data source.",
  category: "ecommerce",
  dependencies: [],
  devDependencies: [],
  shadcnComponents: ["card", "badge"],
  previewType: "inline",
  props: [],
  postInstall: [
    "No database or trust boundary required — read-only public data by default",
    "products.ts is the single place to swap the data source (DummyJSON → your DB/API) — edit the productSource object only, nothing else needs to change",
    "Visit /products to see the catalog",
  ],
  envVars: [],
  notes: [
    "Deliberately minimal — no filtering, search, sort, or pagination. Add product-admin separately for CRUD.",
  ],
};
