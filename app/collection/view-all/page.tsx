import React from "react";
import ViewAllClient from "@/app/shop/view-all/ViewAllClient";
import { getAllCatalogProducts } from "@/src/lib/products";

export const metadata = {
  title: "All Products | Buraq Collection",
  description: "Browse the complete Buraq Collection.",
};

export default function CollectionViewAllPage() {
  const products = getAllCatalogProducts();
  return <ViewAllClient products={products} title="All Products" />;
}
