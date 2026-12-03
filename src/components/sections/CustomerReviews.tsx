"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface ReviewCard {
  id: number;
  /** Path relative to /public  e.g. "/reviews/review-1.jpg"
   *  Replace these with your actual screenshot paths.                       */
  imageSrc: string;
  alt: string;
}

// ---------------------------------------------------------------------------
// Data – swap imageSrc values for your real customer-screenshot assets.
// The filenames below match the placeholder copies placed in /public/reviews/.
// ---------------------------------------------------------------------------
const reviews: ReviewCard[] = [
  {
    id: 1,
    imageSrc: "/reviews/review-1.webp",
    alt: "Customer WhatsApp review showing perfume collection with positive feedback",
  },
  {
    id: 2,
    imageSrc: "/reviews/review-2.webp",
    alt: "Customer WhatsApp chat expressing satisfaction with fragrance quality",
  },
  {
    id: 3,
    imageSrc: "/reviews/review-3.webp",
    alt: "Customer WhatsApp review with parcel received confirmation",
  },
  {
    id: 4,
    imageSrc: "/reviews/review-4.webp",
    alt: "Customer satisfied message with perfume collection photos",
  },
];

// ---------------------------------------------------------------------------
// ReviewCard component
// ---------------------------------------------------------------------------
function ReviewItem({ card }: { card: ReviewCard }) {
  return (
    <div
      className="
        flex-shrink-0
        w-[260px] sm:w-[280px] md:w-[300px]
        rounded-2xl overflow-hidden
        bg-white
        shadow-md hover:shadow-xl
        transition-shadow duration-300
        cursor-pointer
        select-none
      "
    >
      {/* The image fills the card while preserving its natural aspect ratio */}
      <div className="relative w-full" style={{ aspectRatio: "9/16" }}>
        <Image
          src={card.imageSrc}
          alt={card.alt}
          fill
          sizes="(max-width: 640px) 260px, (max-width: 768px) 280px, 300px"
          className="object-cover object-top"
          draggable={false}
        />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main CustomerReviews section
// ---------------------------------------------------------------------------
export default function CustomerReviews() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Update arrow visibility on scroll
  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = 320;
    el.scrollBy({ left: direction === "right" ? amount : -amount, behavior: "smooth" });
  };

  return (
    <section
      id="customer-reviews"
      aria-labelledby="reviews-heading"
      className="w-full py-16 md:py-20 bg-white"
    >
      {/* ── Heading ── */}
      <div className="text-center mb-10 px-4 max-w-4xl mx-auto">
        <h2
          id="reviews-heading"
          className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight"
          style={{ fontFamily: "inherit" }}
        >
          What our customers say
        </h2>
        <p className="mt-3 text-base md:text-lg text-gray-500">
          Real reviews from real customers
        </p>
      </div>

      {/* ── Carousel wrapper ── */}
      <div className="relative px-4 sm:px-8 md:px-12">
        {/* Left arrow */}
        {canScrollLeft && (
          <button
            onClick={() => scroll("left")}
            aria-label="Scroll reviews left"
            className="
              absolute left-0 top-1/2 -translate-y-1/2 z-10
              hidden sm:flex
              items-center justify-center
              w-10 h-10 rounded-full
              bg-white shadow-md border border-gray-200
              text-gray-700 hover:bg-gray-50
              transition-colors duration-200
              ml-1
            "
          >
            <ChevronLeft />
          </button>
        )}

        {/* Scrollable row */}
        <div
          ref={scrollRef}
          className="
            flex gap-5 md:justify-center
            overflow-x-auto
            snap-x snap-mandatory
            scroll-smooth
            pb-4
            /* hide scrollbar visually but keep functionality */
            [&::-webkit-scrollbar]:hidden
            [-ms-overflow-style:none]
            [scrollbar-width:none]
          "
        >
          {reviews.map((card) => (
            <div key={card.id} className="snap-start">
              <ReviewItem card={card} />
            </div>
          ))}
        </div>

        {/* Right arrow */}
        {canScrollRight && (
          <button
            onClick={() => scroll("right")}
            aria-label="Scroll reviews right"
            className="
              absolute right-0 top-1/2 -translate-y-1/2 z-10
              hidden sm:flex
              items-center justify-center
              w-10 h-10 rounded-full
              bg-white shadow-md border border-gray-200
              text-gray-700 hover:bg-gray-50
              transition-colors duration-200
              mr-1
            "
          >
            <ChevronRight />
          </button>
        )}
      </div>

      {/* Mobile scroll hint dots */}
      <div className="flex justify-center gap-1.5 mt-5 sm:hidden">
        {reviews.map((_, i) => (
          <span
            key={i}
            className="block w-1.5 h-1.5 rounded-full bg-gray-300"
          />
        ))}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Inline SVG icons (avoids extra dependency)
// ---------------------------------------------------------------------------
function ChevronLeft() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}