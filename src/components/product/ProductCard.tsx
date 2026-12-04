"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/src/types";
import { useCart } from "@/src/context/CartContext";
import { getProductCollectionSlug, getProductHref } from "@/src/lib/products";
import { getWhatsAppOrderUrl } from "@/src/lib/whatsapp";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { openQuickView } = useCart();
  const productHref = getProductHref(product);
  const collectionName = getProductCollectionSlug(product);
  const handleWhatsAppOrder = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const url = getWhatsAppOrderUrl({
      name: product.title,
      price: product.price,
      collection: collectionName,
      sku: product.sku,
      url: origin ? `${origin}${productHref}` : productHref,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="t4s-product t4s-pr-grid t4s-pr-style1 t4s-product-card" data-id={product.id}>
      <div className="t4s-product-wrapper">
        <div className="t4s-product-inner t4s-pr t4s-oh">
          <div className="t4s-product-img t4s_ratio is-show-img2" style={{ "--t4s-aspect-ratio": "150%" } as React.CSSProperties}>
            {/* Main Primary Image */}
            <Image
              className="t4s-product-main-img"
              src={product.image}
              alt={product.title}
              fill
              sizes="(max-width: 639px) 50vw, (max-width: 1023px) 25vw, 300px"
              loading="lazy"
            />
            {/* Secondary Hover Image */}
            <Image
              className="t4s-product-hover-img"
              src={product.hoverImage || product.image}
              alt={product.title}
              fill
              sizes="(max-width: 639px) 50vw, (max-width: 1023px) 25vw, 300px"
              loading="lazy"
            />
          </div>

          {!product.inStock && (
            <span className="t4s-badge-soldout">Sold out</span>
          )}

          {/* Quick View Button Hover Container */}
          <div className="t4s-product-btns">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                openQuickView(product);
              }}
              className="t4s-pr-item-btn t4s-pr-quickview"
              title="Quick view"
            >
              <span className="t4s-svg-pr-icon">
                <svg viewBox="0 0 24 24">
                  <use xlinkHref="#t4s-icon-qv"></use>
                </svg>
              </span>
              <span className="t4s-text-pr">Quick view</span>
            </button>
          </div>

          {/* Full Card Clickable Overlay Link */}
          <Link className="t4s-full-width-link" href={productHref}></Link>
        </div>

        {/* Product Info Below Image */}
        <div className="t4s-product-info">
          <div className="t4s-product-info__inner">
            <h3 className="t4s-product-title">
              <Link href={productHref}>{product.title}</Link>
            </h3>
            <div className="t4s-product-price">{product.price}</div>
            <button
              type="button"
              onClick={handleWhatsAppOrder}
              className="mt-2.5 w-full py-2 px-3 bg-[#241E1A] text-[#F7F3EC] text-[11px] uppercase tracking-[0.12em] font-medium hover:bg-[#3B0A16] transition-colors cursor-pointer"
            >
              Order on WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
