import React from "react";
import type { Metadata } from "next";
import ProductDetailPage from "@/src/components/product/ProductDetailPage";
import { AMD_PDP_CATALOG } from "@/src/data/catalog";
import { buildMetadata, SITE_URL } from "@/src/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = AMD_PDP_CATALOG[slug];
  if (!product) {
    return buildMetadata({
      title: "Product Not Found",
      description: "Explore authentic luxury fragrances at Buraq Collection.",
      path: `/products/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${product.title} — ${product.price}`,
    description: `${product.description} Shop 100% original ${product.title} (${product.size}) by ${product.brand} at Buraq Collection Pakistan for ${product.price}.`,
    path: `/products/${product.slug}`,
    image: product.image,
    imageAlt: `${product.title} — ${product.brand} Perfume`,
  });
}

export default async function ProductRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = AMD_PDP_CATALOG[slug];

  return (
    <>
      {product && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Product",
                name: product.title,
                description: product.description,
                image: [`${SITE_URL}${product.image}`],
                sku: product.barcode,
                brand: {
                  "@type": "Brand",
                  name: product.brand,
                },
                offers: {
                  "@type": "Offer",
                  url: `${SITE_URL}/products/${product.slug}`,
                  priceCurrency: "PKR",
                  price: product.priceNum,
                  availability: product.inStock
                    ? "https://schema.org/InStock"
                    : "https://schema.org/OutOfStock",
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: SITE_URL,
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Shop",
                    item: `${SITE_URL}/shop/view-all`,
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: product.title,
                    item: `${SITE_URL}/products/${product.slug}`,
                  },
                ],
              },
            ]),
          }}
        />
      )}
      <ProductDetailPage slug={slug} />
    </>
  );
}
