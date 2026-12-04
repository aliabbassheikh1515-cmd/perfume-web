import React from "react";
import dynamic from "next/dynamic";
import HeroSlider from "@/src/components/sections/HeroSlider";
import ProductSection from "@/src/components/sections/ProductSection";
import { AMD_DATA } from "@/src/data/catalog";

const FeaturedProductSection = dynamic(() => import("@/src/components/sections/FeaturedProductSection"));
const TrendingTabsSection = dynamic(() => import("@/src/components/sections/TrendingTabsSection"));
const CustomerReviews = dynamic(() => import("@/src/components/sections/CustomerReviews"));
const ShippingFeatures = dynamic(() => import("@/src/components/sections/ShippingFeatures"));
const FAQSection = dynamic(() => import("@/src/components/sections/FaqSection").then((m) => m.FAQSection));
const BrandsSection = dynamic(() => import("@/src/components/sections/BrandsSection"));

export default function HomePage() {
  const sortedNewArrivals = [...AMD_DATA.newArrivals].sort((a, b) => {
    const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return (Number.isNaN(timeB) ? 0 : timeB) - (Number.isNaN(timeA) ? 0 : timeA);
  });

  return (
    <>
      {/* 1. Hero Slideshow */}
      <HeroSlider />

      {/* 3. Best Sellers */}
      <ProductSection
        id="best-sellers"
        gridId="bestSellersGrid"
        title="BEST SELLERS"
        products={AMD_DATA.bestSellers}
      />

      {/* 4. Featured Product Spotlight */}
      <FeaturedProductSection />

      {/* 5. Shop By Category */}
      {/* <CategoriesSection /> */}

      {/* 6. New Arrivals */}
      <ProductSection
        id="new-arrivals"
        gridId="newArrivalsGrid"
        title="NEW ARRIVALS"
        products={sortedNewArrivals}
        loadMoreText="Load More"
      />

      {/* 7. Collection Banner */}
      {/* <section className="t4s-collection-banner">
        <img
          src="https://amdperfumes.pk/cdn/shop/files/Collection_Banners.jpg?v=1780986817&width=2000"
          alt="AMD Perfumes Vintage Collection"
        />
      </section> */}

      {/* 8. Vintage Collection */}
      {/* <ProductSection
        id="vintage-collection"
        gridId="vintageGrid"
        title="VINTAGE COLLECTION"
        products={AMD_DATA.vintageCarousel}
      /> */}

      {/* 9. Trending Now */}
      {/* <TrendingTabsSection /> */}

      {/* 10. Brands */}
      <BrandsSection />

      {/* 11. Customer Reviews */}
      <CustomerReviews />

      {/* 12. FAQ */}
      <FAQSection />

      {/* 2. Trust Highlights */}
      <ShippingFeatures />

      {/* 13. Shipping Features */}
      {/* <ShippingFeatures /> */}
    </>
  );
}

