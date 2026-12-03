"use client";

import React, { useState } from "react";
import ProductCard from "../product/ProductCard";
import { AMD_DATA } from "@/src/data/catalog";

type TabCategory = "men" | "women" | "unisex";

export default function TrendingTabsSection() {
  const [activeTab, setActiveTab] = useState<TabCategory>("men");
  const products = AMD_DATA.trendingTabs[activeTab] || [];

  return (
    <section className="t4s-container-fluid" id="trending-now">
      <div className="t4s-title-wrap">
        <div className="t4s-title-line"></div>
        <h2 className="t4s-section-title">TRENDING NOW</h2>
        <div className="t4s-title-line"></div>
      </div>

      <div className="t4s-tabs-nav">
        <span
          className={`t4s-tab-item ${activeTab === "men" ? "active" : ""}`}
          onClick={() => setActiveTab("men")}
          style={{ cursor: "pointer" }}
        >
          Men
        </span>
        <span className="t4s-tab-divider">/</span>
        <span
          className={`t4s-tab-item ${activeTab === "women" ? "active" : ""}`}
          onClick={() => setActiveTab("women")}
          style={{ cursor: "pointer" }}
        >
          Women
        </span>
        <span className="t4s-tab-divider">/</span>
        <span
          className={`t4s-tab-item ${activeTab === "unisex" ? "active" : ""}`}
          onClick={() => setActiveTab("unisex")}
          style={{ cursor: "pointer" }}
        >
          Unisex
        </span>
      </div>

      <div className="t4s-product-grid" id="trendingGrid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <div className="t4s-load-more-wrap">
        <a href="#more" className="t4s-btn-load-more">Load More &darr;</a>
      </div>
    </section>
  );
}
