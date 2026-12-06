"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "@/src/context/CartContext";
import { getProductCollectionSlug, getProductHref } from "@/src/lib/products";
import { getWhatsAppOrderUrl } from "@/src/lib/whatsapp";

export default function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart } = useCart();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const handleAdd = () => {
    addToCart(
      {
        id: quickViewProduct.id,
        title: quickViewProduct.title,
        price: quickViewProduct.price,
        priceNum: quickViewProduct.priceNum,
        image: quickViewProduct.image,
      },
      qty
    );
    closeQuickView();
  };

  return (
    <div
      className="t4s-modal-overlay open"
      id="quickViewModal"
      onClick={closeQuickView}
    >
      <div
        className="t4s-modal-dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          id="closeQvBtn"
          onClick={closeQuickView}
          style={{
            position: "absolute",
            top: "14px",
            right: "16px",
            fontSize: "28px",
            color: "#888",
            background: "none",
            border: "none",
            cursor: "pointer",
            zIndex: 10,
            lineHeight: 1,
          }}
          aria-label="Close modal"
        >
          &times;
        </button>

        <div style={{ background: "#f7f7f7", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <img
            id="qvImg"
            src={quickViewProduct.image}
            alt={quickViewProduct.title}
            style={{ maxHeight: "380px", maxWidth: "100%", objectFit: "contain" }}
          />
        </div>

        <div style={{ padding: "40px 32px", display: "flex", flexDirection: "column", justifyContent: "center", background: "#ffffff" }}>
          <h2
            id="qvTitle"
            style={{
              fontSize: "22px",
              fontWeight: 700,
              textTransform: "uppercase",
              marginBottom: "8px",
              color: "var(--text-color)",
            }}
          >
            {quickViewProduct.title}
          </h2>
          <div
            id="qvPrice"
            style={{
              fontSize: "18px",
              fontWeight: 700,
              color: "var(--accent-color)",
              marginBottom: "8px",
            }}
          >
            {quickViewProduct.price}
          </div>
          <div style={{ fontSize: "13px", color: "var(--accent-color)", fontWeight: 600, marginBottom: "12px" }}>
            &bull; In Stock
          </div>
          <div
            id="qvSku"
            style={{ fontSize: "12px", color: "#888", marginBottom: "14px" }}
          >
            SKU: {quickViewProduct.sku || "AMD-101"}
          </div>
          <p
            id="qvNotes"
            style={{
              fontSize: "13px",
              color: "#555",
              lineHeight: 1.6,
              marginBottom: "20px",
            }}
          >
            {(typeof quickViewProduct.notes === "string"
              ? quickViewProduct.notes
              : quickViewProduct.notes
                ? [...quickViewProduct.notes.top, ...quickViewProduct.notes.middle, ...quickViewProduct.notes.base].map((n) => n.name).join(", ")
                : "") || "Dubai fine fragrance extraction."}
          </p>

          <div style={{ display: "flex", gap: "12px", marginBottom: "12px" }}>
            <div className="t4s-qty-stepper" style={{ height: "44px" }}>
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                &minus;
              </button>
              <input
                type="text"
                id="qvQty"
                value={qty}
                readOnly
              />
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
              >
                +
              </button>
            </div>
            <button
              type="button"
              id="qvAddBtn"
              onClick={() => {
                const origin = typeof window !== "undefined" ? window.location.origin : "";
                const href = getProductHref(quickViewProduct);
                const url = getWhatsAppOrderUrl({
                  name: quickViewProduct.title,
                  price: quickViewProduct.price,
                  collection: getProductCollectionSlug(quickViewProduct),
                  sku: quickViewProduct.sku,
                  url: origin ? `${origin}${href}` : href,
                });
                window.open(url, "_blank", "noopener,noreferrer");
              }}
              className="t4s-btn-addtocart"
              style={{ flex: 1, height: "44px", borderRadius: "var(--btn-radius)", cursor: "pointer", fontWeight: 700 }}
            >
              Order on WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
