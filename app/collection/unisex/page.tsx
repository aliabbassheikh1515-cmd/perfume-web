import React from "react";
import ViewAllClient from "@/app/shop/view-all/ViewAllClient";
import { AMD_DATA } from "@/src/data/catalog";

export const metadata = {
  title: "Unisex Collection | Buraq Collection",
  description: "Explore luxury Unisex fragrances from Buraq Collection.",
};

export default function UnisexCollectionRoute() {
  return <ViewAllClient products={AMD_DATA.trendingTabs.unisex} title="Unisex" />;
}
