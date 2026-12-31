/**
 * PRODUCTS
 *
 * The entire data layer for this primitive lives in one place: the
 * `productSource` object below. It is the ONLY thing that changes when
 * swapping data sources (e.g. DummyJSON now → your DB later via
 * product-admin). Nothing else in this file, and nothing in the pages
 * that consume it, needs to change when that swap happens.
 *
 * To swap sources: replace the two functions inside `productSource`.
 * Keep the return shapes exactly as typed below — that contract is what
 * keeps everything downstream stable.
 */

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  brand: string;
  rating: number;
  stock: number;
  thumbnail: string;
  images: string[];
}

export interface GetProductsResult {
  products: Product[];
  total: number;
}

// ── THE SEAM — swap this object's internals, nothing else ──────────────

const DUMMYJSON_BASE = "https://dummyjson.com/products";

const productSource = {
  async getProducts(): Promise<GetProductsResult> {
    try {
      const res = await fetch(`${DUMMYJSON_BASE}?limit=24`, {
        next: { revalidate: 3600 },
      });
      if (!res.ok) return { products: [], total: 0 };

      const data = await res.json();
      return { products: data.products ?? [], total: data.total ?? 0 };
    } catch {
      return { products: [], total: 0 };
    }
  },

  async getProductById(id: number): Promise<Product | null> {
    if (!id || Number.isNaN(id)) return null;

    try {
      const res = await fetch(`${DUMMYJSON_BASE}/${id}`, {
        next: { revalidate: 3600 },
      });
      if (!res.ok) return null;

      return await res.json();
    } catch {
      return null;
    }
  },
};

// ── PUBLIC API — pages call these, never productSource directly ────────

export async function getProducts(): Promise<GetProductsResult> {
  return productSource.getProducts();
}

export async function getProductById(id: number): Promise<Product | null> {
  return productSource.getProductById(id);
}
