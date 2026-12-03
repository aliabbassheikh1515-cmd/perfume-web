"use client";

import React, { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/src/components/product/ProductCard";
import { Product } from "@/src/types";

interface ViewAllClientProps {
  products: Product[];
  title?: string;
}

type SortOption =
  | "featured"
  | "title-asc"
  | "title-desc"
  | "price-asc"
  | "price-desc";

const PAGE_SIZE = 15;

export default function ViewAllClient({ products, title = "All Products" }: ViewAllClientProps) {
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [availability, setAvailability] = useState<"all" | "in-stock" | "out-of-stock">("all");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(16000);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
    setVisibleCount(PAGE_SIZE);
  };

  const resetFilters = () => {
    setAvailability("all");
    setSelectedTypes([]);
    setMaxPrice(16000);
    setVisibleCount(PAGE_SIZE);
  };

  const filteredAndSorted = useMemo(() => {
    let list = products.filter((p) => {
      if (availability === "in-stock" && !p.inStock) return false;
      if (availability === "out-of-stock" && p.inStock) return false;
      if (p.priceNum > maxPrice) return false;
      if (selectedTypes.length > 0) {
        const cat = (p.category || "").toUpperCase();
        if (!selectedTypes.some((t) => cat.includes(t))) return false;
      }
      return true;
    });

    if (sortBy === "title-asc") {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "title-desc") {
      list = [...list].sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.priceNum - b.priceNum);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.priceNum - a.priceNum);
    }

    return list;
  }, [products, availability, selectedTypes, maxPrice, sortBy]);

  const visibleProducts = filteredAndSorted.slice(0, visibleCount);
  const totalCount = filteredAndSorted.length;
  const shownCount = visibleProducts.length;
  const progressPct = totalCount > 0 ? Math.min(100, (shownCount / totalCount) * 100) : 0;

  return (
    <div className="w-full bg-white">
      {/* Full-width Hero Banner */}
      <section className="relative w-full h-[200px] sm:h-[280px] lg:h-[370px] bg-[#14110F] overflow-hidden flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-55"
          style={{
            backgroundImage: `url('${products[0]?.image || "/assets1/lattafa-khammrah-qahwa.webp"}')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/50" />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-normal tracking-[0.04em] text-[#F7F3EC]">
            {title}
          </h1>
        </div>
      </section>

      {/* Main Collection Container */}
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Top Control Bar */}
        <div className="flex items-center justify-between gap-2 sm:gap-4 pb-6 mb-6 border-b border-[#241E1A]/10">
          <button
            type="button"
            onClick={() => setFilterOpen(true)}
            aria-label="Show filters"
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 border border-[#241E1A]/20 text-xs uppercase tracking-[0.12em] text-[#241E1A] hover:border-[#241E1A] transition-colors cursor-pointer shrink-0"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Filter</span>
          </button>

          <div className="flex items-center gap-3 min-w-0">
            <label htmlFor="view-all-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="view-all-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-2.5 sm:px-4 py-2 max-w-full min-w-0 border border-[#241E1A]/20 bg-white text-xs uppercase tracking-[0.08em] text-[#241E1A] focus:outline-none focus:border-[#241E1A] cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="title-asc">Alphabetically, A-Z</option>
              <option value="title-desc">Alphabetically, Z-A</option>
              <option value="price-asc">Price, low to high</option>
              <option value="price-desc">Price, high to low</option>
            </select>
          </div>
        </div>

        {/* Product Grid (2 cols mobile, 4 cols tablet, 5 cols desktop) */}
        {visibleProducts.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-sm text-[#8F8174] mb-4">
              No products match your selected filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 bg-[#241E1A] text-[#F7F3EC] text-xs uppercase tracking-[0.12em] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {visibleProducts.map((product) => (
              <ProductCard key={`${product.id}-${product.slug}`} product={product} />
            ))}
          </div>
        )}

        {/* Load More & Progress Bar */}
        {totalCount > 0 && (
          <div className="mt-12 flex flex-col items-center justify-center gap-4">
            <p className="text-xs text-[#8F8174] tracking-wide">
              You&apos;ve viewed {shownCount} of {totalCount} products
            </p>
            <div className="w-56 h-1 bg-[#241E1A]/10 overflow-hidden rounded-full">
              <div
                className="h-full bg-[#360017] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            {shownCount < totalCount && (
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="mt-2 px-8 py-3 border border-[#241E1A] text-xs uppercase tracking-[0.14em] text-[#241E1A] hover:bg-[#241E1A] hover:text-[#F7F3EC] transition-colors cursor-pointer"
              >
                Load More
              </button>
            )}
          </div>
        )}
      </div>

      {/* Filter Drawer */}
      {filterOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex"
          onClick={() => setFilterOpen(false)}
        >
          <aside
            className="w-full max-w-xs bg-white h-full p-6 overflow-y-auto flex flex-col gap-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#241E1A]/12">
              <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-[#241E1A]">
                Filter
              </h2>
              <button
                type="button"
                onClick={() => setFilterOpen(false)}
                aria-label="Close filters"
                className="w-8 h-8 flex items-center justify-center text-[#241E1A] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Availability */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#241E1A] mb-3">
                Availability
              </h3>
              <div className="flex flex-col gap-2 text-xs text-[#241E1A]/85">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="availability"
                    checked={availability === "all"}
                    onChange={() => {
                      setAvailability("all");
                      setVisibleCount(PAGE_SIZE);
                    }}
                  />
                  <span>All ({products.length})</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="availability"
                    checked={availability === "in-stock"}
                    onChange={() => {
                      setAvailability("in-stock");
                      setVisibleCount(PAGE_SIZE);
                    }}
                  />
                  <span>In Stock ({products.filter((p) => p.inStock).length})</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="availability"
                    checked={availability === "out-of-stock"}
                    onChange={() => {
                      setAvailability("out-of-stock");
                      setVisibleCount(PAGE_SIZE);
                    }}
                  />
                  <span>Out Of Stock ({products.filter((p) => !p.inStock).length})</span>
                </label>
              </div>
            </div>

            {/* Product Type */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#241E1A] mb-3">
                Product Type
              </h3>
              <div className="flex flex-col gap-2 text-xs text-[#241E1A]/85">
                {["MEN", "WOMEN", "UNISEX"].map((type) => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes(type)}
                      onChange={() => toggleType(type)}
                    />
                    <span>{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Max Price */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#241E1A] mb-3">
                Max Price: {maxPrice.toLocaleString()} PKR
              </h3>
              <input
                type="range"
                min={2000}
                max={16000}
                step={500}
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(Number(e.target.value));
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-full accent-[#360017]"
              />
            </div>

            <div className="mt-auto pt-4 border-t border-[#241E1A]/12 flex gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="flex-1 py-2.5 border border-[#241E1A]/25 text-xs uppercase tracking-[0.12em] text-[#241E1A] cursor-pointer"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setFilterOpen(false)}
                className="flex-1 py-2.5 bg-[#241E1A] text-[#F7F3EC] text-xs uppercase tracking-[0.12em] cursor-pointer"
              >
                Apply
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
