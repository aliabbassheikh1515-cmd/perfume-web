"use client";

import React, { useState } from "react";
import Link from "next/link";
import { getWhatsAppOrderUrl } from "@/src/lib/whatsapp";

export default function FeaturedProductSection() {
  const handleOrderOnWhatsApp = () => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const url = getWhatsAppOrderUrl({
      name: product.title,
      price: product.price,
      collection: "Unisex",
      sku: "UNI-LK-313",
      url: origin ? `${origin}/collection/Unisex/product/lattafa-khamrah` : "/collection/Unisex/product/lattafa-khamrah",
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };
  const [qty, setQty] = useState(1);

  const product = {
    id: 319,
    slug: "hawas-ice",
    title: "Hawas Ice",
    price: "Rs 12,000",
    priceNum: 12000,
    brand: "Rasasi",
    gender: "Unisex",
    barcode: "UNI-HI-319",
    size: "100ML / 3.4 FL.OZ",
    inStock: true,
    viewingCount: 22,
    image: "/assets1/hawas-ice.webp",
    images: ["/assets1/hawas-ice.webp"],
    notes: {
      top: [{ name: "Frozen Apple & Lemon", img: "/assets1/hawas-ice.webp" }],
      middle: [{ name: "Plum & Cardamom", img: "/assets1/hawas-ice.webp" }],
      base: [{ name: "Musk & Amber", img: "/assets1/hawas-ice.webp" }],
    },
    description: "Icy fresh and aromatic unisex Eau de Parfum with crisp apple, lemon, and warm musk.",
    scentStory: "A cool, energetic twist on a modern classic.",
    aromaProfile: "Fresh, Fruity, Aromatic",
    frequentlyBoughtTogether: [],
  };

  return (
    <section className="t4s-featured-pr-section" id="featured-product">
      <div className="t4s-container">
        <div className="t4s-featured-pr-grid">
          <div className="t4s-pr-gallery">
            <img
              src={product.image}
              alt={product.title}
            />
          </div>
          <div className="t4s-pr-info-wrap">
            <h1>{product.title}</h1>
            <div className="t4s-pr-price-large">{product.price}</div>
            <div className="t4s-pr-stock">&bull; In Stock</div>
            <div className="t4s-pr-form">
              <div className="t4s-qty-stepper">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))}>&minus;</button>
                <input type="text" value={qty} readOnly />
                <button type="button" onClick={() => setQty((q) => q + 1)}>+</button>
              </div>
              <button
                type="button"
                className="t4s-btn-addtocart"
                onClick={handleOrderOnWhatsApp}
              >
                Order on WhatsApp
              </button>
            </div>
            <div className="t4s-pr-meta">
              <div><strong>Type:</strong> UNISEX</div>
              <div><strong>SKU:</strong> UNI-LK-313</div>
              <div>
                <Link href={`/collection/Unisex/product/${product.slug}`} style={{ color: "var(--accent-color)", textDecoration: "underline" }}>
                  View Product &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
