import React from "react";
import ViewAllClient from "@/app/shop/view-all/ViewAllClient";
import { getAllCatalogProducts } from "@/src/lib/products";

export const metadata = {
  title: "Women's Collection | Buraq Collection",
  description: "Explore luxury Women's fragrances from Buraq Collection.",
};

export default function WomanCollectionPage() {
  const womenProducts = getAllCatalogProducts().filter((product) => {
    const cat = (product.category || "").trim().toLowerCase();
    return cat === "women" || cat === "unisex";
  });

  return <ViewAllClient products={womenProducts} title="Women" />;
}
