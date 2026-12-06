"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { useCart } from "@/src/context/CartContext";
import { getAllCatalogProducts, getProductHref } from "@/src/lib/products";

export default function SearchModal() {
  const { isSearchOpen, closeSearch } = useCart();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const allProducts = useMemo(() => getAllCatalogProducts(), []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allProducts.slice(0, 6);
    return allProducts.filter((p) => {
      const notesText = typeof p.notes === "string"
        ? p.notes
        : p.notes
          ? [...p.notes.top, ...p.notes.middle, ...p.notes.base].map((n) => n.name).join(", ")
          : "";
      return (
        p.title.toLowerCase().includes(q) ||
        (p.category || "").toLowerCase().includes(q) ||
        notesText.toLowerCase().includes(q) ||
        (p.sku || "").toLowerCase().includes(q)
      );
    });
  }, [query, allProducts]);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isSearchOpen) {
        closeSearch();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSearchOpen, closeSearch]);

  if (!isSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#241E1A]/45 backdrop-blur-[2px] flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={closeSearch}
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
    >
      <div
        className="w-full max-w-2xl bg-[#F7F3EC] border border-[#241E1A]/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#241E1A]/12 bg-white">
          <Search className="w-4 h-4 text-[#8F8174] shrink-0" strokeWidth={1.5} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search fragrances, notes, or collections..."
            className="w-full bg-transparent text-sm text-[#241E1A] placeholder:text-[#8F8174] focus:outline-none"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="w-8 h-8 flex items-center justify-center text-[#241E1A]/70 hover:text-[#241E1A] cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#241E1A]/10">
          {results.length === 0 ? (
            <div className="py-12 px-6 text-center text-sm text-[#8F8174]">
              No fragrances found matching &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((product) => (
              <Link
                key={`${product.id}-${product.slug}`}
                href={getProductHref(product)}
                onClick={closeSearch}
                className="flex items-center gap-4 px-5 py-3.5 hover:bg-white transition-colors"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-12 h-16 object-cover bg-white border border-[#241E1A]/10 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs uppercase tracking-[0.12em] text-[#8F8174]">
                    {product.category || "Fine Fragrances"}
                  </p>
                  <p className="text-sm font-medium text-[#241E1A] truncate">
                    {product.title}
                  </p>
                  {product.notes && (
                    <p className="text-xs text-[#241E1A]/65 truncate mt-0.5">
                      {typeof product.notes === "string"
                        ? product.notes
                        : [...product.notes.top, ...product.notes.middle, ...product.notes.base].map((n) => n.name).join(", ")}
                    </p>
                  )}
                </div>
                <span className="text-xs font-medium text-[#241E1A] whitespace-nowrap">
                  {product.price}
                </span>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
