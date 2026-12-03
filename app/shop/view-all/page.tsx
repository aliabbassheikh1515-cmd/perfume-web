import React from "react";
import ViewAllClient from "./ViewAllClient";
import { getAllCatalogProducts } from "@/src/lib/products";

export const metadata = {
  title: "All Products | Buraq Collection",
  description: "Browse the complete Buraq Collection.",
};

export default function CollectionsViewAllPage() {
  const products = getAllCatalogProducts();
  return <ViewAllClient products={products} />;
}
