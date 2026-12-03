"use client";

import React from "react";
import { useCart } from "@/src/context/CartContext";
import { getWhatsAppCartOrderUrl } from "@/src/lib/whatsapp";

export default function CartDrawer() {
  const { cart, isDrawerOpen, closeDrawer, removeFromCart, updateQuantity, cartLimitMessage } = useCart();
  const totalPrice = cart.reduce((sum, item) => sum + item.priceNum * item.qty, 0);
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div
      className={`t4s-drawer-overlay ${isDrawerOpen ? "open" : ""}`}
      id="cartDrawerOverlay"
      onClick={closeDrawer}
    >
      <div
        className="t4s-drawer"
        id="cartDrawerContent"
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: "flex", justifyContent: "space-between", padding: "20px 24px", borderBottom: "1px solid #eee", alignItems: "center" }}>
          <h3 style={{ fontSize: "15px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px" }}>
            SHOPPING CART ({totalQty} / 3)
          </h3>
          <button
            type="button"
            id="closeDrawerBtn"
            onClick={closeDrawer}
            style={{ fontSize: "28px", color: "#888", background: "none", border: "none", cursor: "pointer", lineHeight: 1 }}
            aria-label="Close cart drawer"
          >
            &times;
          </button>
        </div>

        {cartLimitMessage && (
          <div
            role="status"
            className="mx-6 mt-4 rounded border border-[#4A001F]/20 bg-[#4A001F]/5 px-3.5 py-2.5 text-xs font-medium text-[#4A001F]"
          >
            {cartLimitMessage}
          </div>
        )}

        <div id="drawerItemsList" style={{ flex: 1, overflowY: "auto", padding: "24px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", color: "#888", padding: "50px 0" }}>
              <p style={{ fontSize: "15px", marginBottom: "16px" }}>Your cart is empty.</p>
              <button
                type="button"
                className="t4s-btn-load-more"
                onClick={closeDrawer}
                style={{ padding: "8px 24px", cursor: "pointer" }}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  gap: "16px",
                  paddingBottom: "16px",
                  marginBottom: "16px",
                  borderBottom: "1px solid #eee",
                  alignItems: "center",
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: "70px", height: "70px", objectFit: "cover", borderRadius: "4px" }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: "13px", textTransform: "uppercase" }}>
                    {item.title}
                  </div>
                  <div style={{ color: "var(--accent-color)", fontWeight: 600, fontSize: "13px", marginTop: "4px" }}>
                    {item.price}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "8px" }}>
                    <div className="t4s-qty-stepper" style={{ height: "30px" }}>
                      <button type="button" onClick={() => updateQuantity(item.id, item.qty - 1)}>&minus;</button>
                      <input type="text" value={item.qty} readOnly style={{ width: "35px" }} />
                      <button
                        type="button"
                        disabled={totalQty >= 3}
                        onClick={() => updateQuantity(item.id, item.qty + 1)}
                        style={{
                          opacity: totalQty >= 3 ? 0.35 : 1,
                          cursor: totalQty >= 3 ? "not-allowed" : "pointer",
                        }}
                      >+</button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      style={{
                        marginLeft: "auto",
                        background: "none",
                        border: "none",
                        color: "#999",
                        cursor: "pointer",
                        fontSize: "12px",
                        textDecoration: "underline",
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div style={{ borderTop: "1px solid #eee", padding: "20px 24px", background: "#fafafa" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, marginBottom: "16px", fontSize: "16px" }}>
              <span>Subtotal</span>
              <span id="drawerTotal" style={{ color: "var(--accent-color)" }}>
                {totalPrice.toLocaleString()}.00 PKR
              </span>
            </div>
            <button
              type="button"
              className="t4s-btn-addtocart"
              style={{ width: "100%", borderRadius: "var(--btn-radius)", cursor: "pointer", padding: "14px", fontWeight: 700 }}
              onClick={() => {
                window.open(getWhatsAppCartOrderUrl(cart, totalPrice), "_blank", "noopener,noreferrer");
              }}
            >
              Order on WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
