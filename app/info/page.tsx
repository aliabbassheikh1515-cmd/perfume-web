import React from "react";
import Link from "next/link";

export default function InfoPage() {
  return (
    <div className="t4s-container" style={{ padding: "60px 20px" }}>
      <h1 style={{ fontSize: "28px", fontWeight: 700, marginBottom: "20px", color: "var(--accent-color)" }}>
        About Buraq Collection
      </h1>
      <p style={{ fontSize: "16px", lineHeight: 1.8, marginBottom: "20px" }}>
        Buraq Collection is your trusted source in Pakistan for 100% original designer and Arabian fragrances at wholesale rates.
      </p>
      <div style={{ marginTop: "30px" }}>
        <Link href="/" className="t4s-btn-load-more">
          &larr; Back to Fragrance Catalog
        </Link>
      </div>
    </div>
  );
}
