import React from "react";
import ProductDetailPage from "@/src/components/product/ProductDetailPage";

export default async function CollectionProductRoute({
  params,
}: {
  params: Promise<{ col: string; slug: string }>;
}) {
  const { slug } = await params;
  return <ProductDetailPage slug={slug} />;
}
