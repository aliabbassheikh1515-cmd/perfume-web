import React from "react";
import Link from "next/link";
import { AMD_DATA } from "@/src/data/catalog";

const COLLECTIONS = [
  {
    name: "Men",
    description: "Bold woody, spicy, and leather compositions.",
    href: "/shop?collection=Men",
    image: AMD_DATA.trendingTabs.men[0]?.image,
    count: AMD_DATA.trendingTabs.men.length,
  },
  {
    name: "Women",
    description: "Luminous floral, amber, and musky signatures.",
    href: "/shop?collection=Women",
    image: AMD_DATA.trendingTabs.women[0]?.image,
    count: AMD_DATA.trendingTabs.women.length,
  },
  {
    name: "Unisex",
    description: "Shared niche fragrances crafted for every occasion.",
    href: "/shop?collection=Unisex",
    image: AMD_DATA.trendingTabs.unisex[0]?.image,
    count: AMD_DATA.trendingTabs.unisex.length,
  },
  {
    name: "Best Sellers",
    description: "Our most sought-after Dubai-crafted perfumes.",
    href: "/shop?collection=best-sellers",
    image: AMD_DATA.bestSellers[0]?.image,
    count: AMD_DATA.bestSellers.length,
  },
];

export default function CollectionsPage() {
  return (
    <section className="t4s-container-fluid py-12">
      <div className="text-center mb-10">
        <h1 className="t4s-section-title">Collections</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {COLLECTIONS.map((col) => (
          <Link
            key={col.name}
            href={col.href}
            className="group block border border-[#241E1A]/12 bg-white overflow-hidden hover:border-[#241E1A]/40 transition-colors"
          >
            {col.image && (
              <div className="aspect-[3/4] overflow-hidden bg-[#F7F3EC]">
                <img
                  src={col.image}
                  alt={col.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            )}
            <div className="p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-medium text-[#241E1A]">{col.name}</h2>
                <span className="text-xs text-[#8F8174]">{col.count} items</span>
              </div>
              <p className="mt-1.5 text-xs text-[#241E1A]/70 leading-relaxed">
                {col.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
