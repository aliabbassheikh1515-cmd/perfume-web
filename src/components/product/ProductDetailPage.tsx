"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { PRODUCT_CATALOG } from "@/src/data/catalog";
import { useCart } from "@/src/context/CartContext";
import { getWhatsAppOrderUrl } from "@/src/lib/whatsapp";

interface PDPProps {
  slug: string;
}

export default function ProductDetailPage({ slug }: PDPProps) {
  const { addToCart } = useCart();
  const handleOrderOnWhatsApp = () => {
    const currentUrl = typeof window !== "undefined" ? window.location.href : "";
    const url = getWhatsAppOrderUrl({
      name: product.title,
      price: product.price,
      quantity: qty,
      collection: product.gender,
      variant: product.size,
      url: currentUrl,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };
  const product = PRODUCT_CATALOG[slug] || PRODUCT_CATALOG["lattafa-khamrah"];

  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [addedToast, setAddedToast] = useState(false);
  const [activeTab, setActiveTab] = useState<"notes" | "desc" | "reviews" | "returns">("desc");
  const [bundleItems, setBundleItems] = useState(
    product.frequentlyBoughtTogether ? product.frequentlyBoughtTogether.map(i => ({ ...i, checked: true })) : []
  );
  const [isStickyVisible, setIsStickyVisible] = useState(false);

  // Zoom magnifier states
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({});
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const atcBtn = document.getElementById("pdpAddToCartBtn");
      if (atcBtn) {
        const rect = atcBtn.getBoundingClientRect();
        setIsStickyVisible(rect.bottom < 0);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: "scale(1.8)",
    });
  };

  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => {
    setIsHovering(false);
    setZoomStyle({});
  };

  const toggleBundleItem = (id: number) => {
    setBundleItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const bundleTotal = bundleItems
    .filter((i) => i.checked)
    .reduce((sum, item) => sum + item.priceNum, 0);

  const handleAddBundleToCart = () => {
    bundleItems.filter(i => i.checked).forEach(item => {
      addToCart({
        id: item.id,
        title: item.title,
        price: item.price,
        priceNum: item.priceNum,
        image: item.image,
      }, 1);
    });
  };

  const handleAddSingleToCart = () => {
    if (addedToast) return;
    addToCart(
      {
        id: product.id,
        title: product.title,
        price: product.price,
        priceNum: product.priceNum,
        image: product.image,
      },
      qty
    );
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  return (
    <div className="pdp-wrapper">
      {/* 1. Breadcrumbs */}
      <div className="t4s-container">
        <div className="pdp-breadcrumb">
          <Link href="/">Home</Link> / <Link href="/#best-sellers">Fine Fragrances</Link> / <span>{product.title}</span>
        </div>
      </div>

      {/* 2. Main Product Info Layout */}
      <main className="t4s-container">
        <div className="pdp-main-grid">
          {/* Gallery Media */}
          <div className="pdp-gallery-wrap">
            <div
              className="pdp-main-image-container"
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              style={{ cursor: "zoom-in", overflow: "hidden" }}
            >
              <img
                src={product.images[activeImgIndex] || product.image}
                alt={product.title}
                className="pdp-main-image"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: isHovering ? "none" : "transform 0.3s ease",
                  ...zoomStyle,
                }}
              />
            </div>
            {/* Thumbnails */}
            <div className="pdp-thumbnails">
              {product.images.map((img, i) => (
                <div
                  key={i}
                  className={`pdp-thumb ${i === activeImgIndex ? "active" : ""}`}
                  onClick={() => setActiveImgIndex(i)}
                >
                  <img src={img} alt={`${product.title} thumb ${i + 1}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Product Details Form */}
          <div className="pdp-info-wrap">
            <h1 className="pdp-title">{product.title}</h1>
            <div className="pdp-price">{product.price}</div>

            <div className="pdp-stock-status">
              <span className="pdp-stock-dot"></span>
              <span>In Stock</span>
            </div>

            <div className="pdp-meta-list">
              <div><strong>Brand:</strong> {product.brand}</div>
              <div><strong>Gender:</strong> {product.gender}</div>
              <div><strong>Barcode:</strong> {product.barcode}</div>
              <div><strong>Size:</strong> {product.size}</div>
            </div>

            {/* Actions Form */}
            <div className="pdp-actions-form">
              <div className="pdp-qty-stepper">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  &minus;
                </button>
                <input
                  type="text"
                  value={qty}
                  readOnly
                />
                <button type="button" onClick={() => setQty((q) => q + 1)}>
                  +
                </button>

              </div>
              <button
                type="button"
                className="pdp-add-btn"
                id="pdpAddToCartBtn"
                onClick={handleAddSingleToCart}
                disabled={addedToast}
              >
                {addedToast ? "Added to Cart ✓" : "Add to Cart"}
              </button>
              <button
                type="button"
                className="pdp-add-btn"
                id="pdpOrderWhatsAppBtn"
                onClick={handleOrderOnWhatsApp}
              >
                Order on WhatsApp
              </button>
            </div>
            {addedToast && (
              <p className="mt-2 text-xs text-emerald-700 font-medium" role="status">
                Added to cart successfully
              </p>
            )}

            <div className="pdp-safe-checkout">
              <p>Guaranteed Safe Checkout</p>
              <div className="pdp-delivery-badge">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="1" y="3" width="15" height="13"></rect>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                  <circle cx="5.5" cy="18.5" r="2.5"></circle>
                  <circle cx="18.5" cy="18.5" r="2.5"></circle>
                </svg>
                <span>Express delivery across Pakistan within 3-4 working days</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Product Tabs */}
        <div className="pdp-tabs-section">
          <div className="pdp-tab-headers">
            <button
              type="button"
              className={`pdp-tab-btn ${activeTab === "desc" ? "active" : ""}`}
              onClick={() => setActiveTab("desc")}
            >
              Description
            </button>
            <button
              type="button"
              className={`pdp-tab-btn ${activeTab === "returns" ? "active" : ""}`}
              onClick={() => setActiveTab("returns")}
            >
              Return Policy
            </button>
          </div>

          <div className="pdp-tab-panel active">
            {activeTab === "desc" && (
              <div style={{ maxWidth: "800px", margin: "0 auto", lineHeight: 1.8 }}>
                <p style={{ marginBottom: "16px" }}>{product.description}</p>
                <div style={{ background: "#f9f9f9", padding: "20px", borderRadius: "8px" }}>
                  <p><strong>Scent Story:</strong> {product.scentStory}</p>
                  <p style={{ marginTop: "8px" }}><strong>Aroma Profile:</strong> {product.aromaProfile}</p>
                </div>
              </div>
            )}

            {activeTab === "returns" && (
              <div className="mx-auto max-w-[800px] px-4 sm:px-6 leading-[1.8] text-[#555]">
                <div className="rounded-lg bg-[#f9f9f9] p-5 sm:p-6">
                  <h3 className="mb-3 text-base font-bold uppercase tracking-wide text-[#222]">
                    Official Buraq Collection Return Policy
                  </h3>
                  <div className="space-y-3 text-sm sm:text-[15px]">
                    <p>
                      We do not accept returns based on personal preference (e.g., fragrance like/dislike).
                    </p>
                    <p>
                      Returns are only accepted in cases of defective, damaged, or incorrect items received, subject to prompt verification and customer care approval within 48 hours of parcel delivery.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 4. Frequently Bought Together */}
      </main>

      {/* 5. Sticky Bottom Bar */}
      <div
        className={`pdp-sticky-bar ${isStickyVisible ? "open" : ""}`}
        id="pdpStickyBar"
      >
        <div className="sticky-pr-preview">
          <img id="stickyImg" src={product.image} alt="Thumbnail" />
          <div>
            <h4 id="stickyTitle">{product.title}</h4>
            <span id="stickyPrice">{product.price}</span>
          </div>
        </div>
        <button
          type="button"
          className="pdp-add-btn"
          id="stickyAddBtn"
          style={{ maxWidth: "200px", height: "44px" }}
          onClick={handleOrderOnWhatsApp}
        >
          Order on WhatsApp
        </button>
      </div>
    </div>
  );
}
