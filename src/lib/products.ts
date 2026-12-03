import { AMD_DATA } from "@/src/data/catalog";
import { Product } from "@/src/types";

/**
 * Derive a clean collection slug for `/collection/[col]/product/[slug]`.
 */
export function getProductCollectionSlug(product: Product): string {
  const raw = (product.category || "").trim().toLowerCase();
  if (raw === "men") return "Men";
  if (raw === "women") return "Women";
  if (raw === "unisex") return "Unisex";
  if (raw) {
    return raw
      .split(/\s+/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join("-");
  }
  return "Fine-Fragrances";
}

/**
 * Build the canonical product detail URL `/collection/[col]/product/[slug]`.
 */
export function getProductHref(product: Product): string {
  const col = encodeURIComponent(getProductCollectionSlug(product));
  const slug = encodeURIComponent(product.slug || "midnight");
  return `/collection/${col}/product/${slug}`;
}

/**
 * Return all unique products across the catalog (deduplicated by slug+title).
 */
export function getAllCatalogProducts(): Product[] {
  const combined: Product[] = [
    ...AMD_DATA.bestSellers,
    ...AMD_DATA.newArrivals,
    ...AMD_DATA.vintageCarousel,
    ...AMD_DATA.trendingTabs.men,
    ...AMD_DATA.trendingTabs.women,
    ...AMD_DATA.trendingTabs.unisex,
  ];

  const seen = new Set<string>();
  const unique: Product[] = [];
  for (const p of combined) {
    const key = `${(p.slug || "").toLowerCase()}::${p.title.toLowerCase()}`;
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(p);
    }
  }
  return unique;
}
