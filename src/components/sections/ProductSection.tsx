"use client";

import React, { useState } from "react";
import ProductCard from "../product/ProductCard";
import { Product } from "@/src/types";

const INITIAL_BATCH_SIZE = 8;

interface ProductSectionProps {
  id: string;
  gridId?: string;
  title?: string;
  products: Product[];
  loadMoreText?: string;
  onLoadMore?: () => void;
}

export default function ProductSection({
  id,
  gridId,
  title,
  products,
  loadMoreText,
  onLoadMore,
}: ProductSectionProps) {
  const isLimitedSection =
    id === "best-sellers" ||
    id === "new-arrivals" ||
    title === "Best Sellers" ||
    title === "New Arrivals";
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH_SIZE);
  const displayedProducts = isLimitedSection
    ? products.slice(0, visibleCount)
    : products;
  const hasMore = isLimitedSection && visibleCount < products.length;

  console.log(products)

  return (
    <section className="t4s-container-fluid" id={id}>
      {title && (
        <div className="t4s-title-wrap">
          <h2 className="t4s-section-title">{title}</h2>
        </div>
      )}

      <div className="t4s-product-grid" id={gridId || `${id}Grid`}>
        {displayedProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {loadMoreText && hasMore && (
        <div className="t4s-load-more-wrap">
          <button
            type="button"
            className="t4s-btn-load-more"
            onClick={() => {
              setVisibleCount((prev) => prev + INITIAL_BATCH_SIZE);
              onLoadMore?.();
            }}
          >
            {loadMoreText} &darr;
          </button>
        </div>
      )}
    </section>
  );
}
