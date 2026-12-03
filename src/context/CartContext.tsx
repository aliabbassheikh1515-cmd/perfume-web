"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Product, CartItem } from "../types";

interface CartContextType {
  cart: CartItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (product: { id: number; title: string; price: string; priceNum: number; image: string }, qty?: number) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, qty: number) => void;
  cartLimitMessage: string | null;
  clearCartLimitMessage: () => void;
  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
}

const MAX_CART_ITEMS = 3;

function getTotalQty(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.qty, 0);
}

function normalizeCart(items: CartItem[]): CartItem[] {
  const result: CartItem[] = [];
  let remaining = MAX_CART_ITEMS;
  for (const item of items) {
    if (remaining <= 0) break;
    const safeQty = Math.min(Math.max(1, Math.floor(item.qty || 1)), remaining);
    result.push({ ...item, qty: safeQty });
    remaining -= safeQty;
  }
  return result;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [cartLimitMessage, setCartLimitMessage] = useState<string | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Read initial cart from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("amd_cart");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCart(normalizeCart(parsed));
        }
      }
    } catch {}
  }, []);

  // Save cart
  useEffect(() => {
    try {
      localStorage.setItem("amd_cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  const addToCart = (product: { id: number; title: string; price: string; priceNum: number; image: string }, qty: number = 1) => {
    const safeQty = Math.max(1, Math.floor(qty));
    if (getTotalQty(cart) + safeQty > MAX_CART_ITEMS) {
      setCartLimitMessage("Maximum 3 items per order.");
      setIsDrawerOpen(true);
      return;
    }
    setCartLimitMessage(null);
    setCart((prev) => {
      if (getTotalQty(prev) + safeQty > MAX_CART_ITEMS) {
        return prev;
      }
      const idx = prev.findIndex((item) => item.id === product.id);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], qty: updated[idx].qty + safeQty };
        return updated;
      }
      return [...prev, { ...product, qty: safeQty }];
    });
    setIsDrawerOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCartLimitMessage(null);
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCartLimitMessage = () => setCartLimitMessage(null);

  const updateQuantity = (id: number, qty: number) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    const safeQty = Math.floor(qty);
    const otherTotal = getTotalQty(cart.filter((item) => item.id !== id));
    if (otherTotal + safeQty > MAX_CART_ITEMS) {
      setCartLimitMessage("Maximum 3 items per order.");
      return;
    }
    setCartLimitMessage(null);
    setCart((prev) => {
      const prevOtherTotal = getTotalQty(prev.filter((item) => item.id !== id));
      if (prevOtherTotal + safeQty > MAX_CART_ITEMS) {
        return prev;
      }
      return prev.map((item) => (item.id === id ? { ...item, qty: safeQty } : item));
    });
  };

  const openQuickView = (product: Product) => setQuickViewProduct(product);
  const closeQuickView = () => setQuickViewProduct(null);
  const openSearch = () => setIsSearchOpen(true);
  const closeSearch = () => setIsSearchOpen(false);

  return (
    <CartContext.Provider
      value={{
        cart,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        addToCart,
        removeFromCart,
        updateQuantity,
        cartLimitMessage,
        clearCartLimitMessage,
        quickViewProduct,
        openQuickView,
        closeQuickView,
        isSearchOpen,
        openSearch,
        closeSearch,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
