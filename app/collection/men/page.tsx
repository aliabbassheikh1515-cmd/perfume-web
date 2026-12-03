import React from "react";
import ViewAllClient from "@/app/shop/view-all/ViewAllClient";
import { getAllCatalogProducts } from "@/src/lib/products";

export const metadata = {
  title: "Men's Collection | Buraq Collection",
  description: "Explore luxury Men's fragrances from Buraq Collection.",
};

export default function MenCollectionPage() {
  const menProducts = getAllCatalogProducts().filter((product) => {
    const cat = (product.category || "").trim().toLowerCase();
    return cat === "men" || cat === "unisex";
  });

  return <ViewAllClient products={menProducts} title="Men" />;
}
