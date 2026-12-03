import type { MetadataRoute } from "next";
import { AMD_PDP_CATALOG } from "@/src/data/catalog";
import { SITE_URL } from "@/src/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/about",
    "/shop",
    "/shop/view-all",
    "/collection/men",
    "/collection/woman",
    "/collection/unisex",
    "/collection/view-all",
  ];

  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route === "/" ? "" : route}`,
    lastModified: now,
    changeFrequency: route === "/" ? "daily" : "weekly",
    priority: route === "/" ? 1.0 : 0.8,
  }));

  const productEntries: MetadataRoute.Sitemap = Object.keys(AMD_PDP_CATALOG).map(
    (slug) => ({
      url: `${SITE_URL}/products/${slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    })
  );

  return [...staticEntries, ...productEntries];
}
