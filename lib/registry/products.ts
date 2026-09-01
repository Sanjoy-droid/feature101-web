import { FeatureConfig } from "../types";

export const products: FeatureConfig = {
  slug: "products",
  name: "Products",
  premium: true,
  description:
    "Product catalog and detail pages with category/price filtering, sorting, and pagination — backed by a swappable public API source.",
  category: "ecommerce",
  dependencies: [],
  devDependencies: [],
  shadcnComponents: [
    "card",
    "badge",
    "button",
    "dropdown-menu",
    "carousel",
    "tabs",
    "breadcrumb",
    "separator",
  ],
  previewType: "live",
  props: [
    {
      name: "products",
      type: "Product[]",
      required: true,
      description: "Array of products to render in the grid.",
    },
  ],
  postInstall: [
    "Ships /products and /products/[id] pages out of the box",
    "Data source: DummyJSON (public, free) — replace fetch logic in products.actions.ts with your own API/DB before production",
    "Import: import { ProductGrid, ProductDetail } from '@/features/products'",
    "Add cdn.dummyjson.com to images.remotePatterns in next.config.ts (see docs) — required for next/image to load product thumbnails",
  ],
  notes: [
    "No database or trust boundary required — this primitive is read-only public data.",
    "products.actions.ts is the single place to swap the data source for production; filtering/sorting/pagination logic lives there too, not in components.",
    "Includes category filter, price-range filter, sort, and pagination — all URL-param driven for SSR compatibility.",
  ],
};
