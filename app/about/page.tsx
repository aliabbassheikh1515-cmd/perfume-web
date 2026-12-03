import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/src/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us — 100% Original Perfumes at Wholesale Rates",
  description:
    "Learn about Buraq Collection, Pakistan's trusted source for 100% original branded and Arabian perfumes at wholesale rates.",
  path: "/about",
});

// ─────────────────────────────────────────────────────────────────────────────
// AboutSection
// Faithfully recreates the Shopify rich-text block:
//   "Shop Top 60+ Perfume Brands in Pakistan"
// Uses the site's existing font variables and matches the editorial luxury
// aesthetic.
// ─────────────────────────────────────────────────────────────────────────────

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-12">
        <div className="max-w-[820px]">
          {/* ── Heading ── */}
          <h1
            id="about-heading"
            className="mb-8 text-[32px] font-normal leading-[1.2] tracking-tight text-[#4A001F] sm:mb-10 sm:text-[42px] lg:text-[52px]"
          >
            Shop 100% Original Branded Perfumes in Pakistan at Wholesale Rates
          </h1>

          {/* ── Editorial Copy ── */}
          <div className="space-y-5 text-[16px] leading-[1.8] text-[#4A001F]/90 sm:text-[17px]">
            {/* ── Paragraph 1 ── */}
            <p>
              Welcome to <strong className="font-semibold">Buraq Collection</strong>—your trusted source for authentic, internationally renowned fragrances without the retail markup. We bring the world&apos;s most iconic designer and Arabian scents straight to your doorstep at unbeatable wholesale prices.
            </p>

            {/* ── Paragraph 2 ── */}
            <p>
              Whether you need a fresh, crisp scent for daily office wear, a bold, long-lasting fragrance for evening events, or an everyday signature aroma, our collection has the right bottle for men, women, and unisex preferences.
            </p>

            {/* ── Paragraph 3 ── */}
            <p>
              Every bottle we sell is <strong className="font-semibold">100% original and authentic</strong>. Explore our latest stock on Instagram (
              <InlineLink href="https://instagram.com">
                @buraq_collections.pk
              </InlineLink>
              ), DM us, or place your order directly on WhatsApp at{" "}
              <InlineLink href="https://wa.me">
                +92 310 4949177
              </InlineLink>{" "}
              to get your favorite scents at wholesale rates.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Reusable inline link — mirrors the original's underline + hover style
// ─────────────────────────────────────────────────────────────────────────────
function InlineLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const isExternal = href.startsWith("http");
  const props = isExternal
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Link
      href={href}
      className="underline underline-offset-4 decoration-[#4A001F]/40 transition-colors hover:decoration-[#4A001F]"
      {...props}
    >
      <strong>{children}</strong>
    </Link>
  );
}
