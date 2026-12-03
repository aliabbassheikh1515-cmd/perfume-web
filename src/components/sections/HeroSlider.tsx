"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

import { Icon } from '../ui/Icon'
import { motion } from "motion/react";

const slides = [
  {
    image: "/hero-sliders/Buraq-Timeless-Elegance-Hero-Banner.webp",
    mobileImage: "/hero-sliders/mobile/Buraq-Scent-Elegance.png",
    sub: "Power wrapped in desire",
    title: "WHERE QUEENS RISE AND LEGENDS BEGIN",
    cta: "Discover The Legacy",
    link: "/#best-sellers"
  },
  {
    image: "/hero-sliders/J.-Fragrances-Collection-Trio.png",
    mobileImage: "/hero-sliders/mobile/Janan Fragrances Collection Trio.png",
    sub: "Beyond The Ordinary",
    // title: "SOFT AS TWILIGHT, RICH AS THE NIGHT",
    cta: "Embrace the Dusk",
    link: "/#best-sellers"
  },
  {
    image: "/hero-sliders/The-Fragrance-Collection.png",
    mobileImage: "/hero-sliders/mobile/The Signature Collection Perfume Poster.png",
    sub: "Embrace Modern Refinement",
    // title: "BORN IN SIMPLICITY, CRAFTED FOR DISTINCTION",
    cta: "Explore Tonic",
    link: "/#best-sellers"
  },
  {
    image: "/hero-sliders/Hawas-Ice-Frosted-Fragrance-Showcase.png",
    mobileImage: "/hero-sliders/mobile/Hawas Ice_ Frozen Luxury Fragrance.png",
    sub: "An ode to effortless elegance",
    // title: "WHERE SOFT DESIRES TURN INTO LASTING MEMORIES",
    cta: "Discover Aveline",
    link: "/#new-arrivals"
  },
  {
    image: "/hero-sliders/Liquid-Brun-New-Arrival-Collection.png",
    mobileImage: "/hero-sliders/mobile/French Avenue Liquid Brun Advertisement.png",
    sub: "Crafted for the fearless",
    // title: "WHERE SMOKE RISES AND LEGENDS AWAKEN",
    cta: "Unveil The Power",
    link: "/products/midnight"
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="t4s-hero-slider" id="heroSlider">
      {slides.map((s, idx) => (
        <div
          key={idx}
          className={`t4s-hero-slide ${idx === current ? "active" : ""}`}
        >
          <picture className="block w-full h-full">
            {s.mobileImage && (
              <source media="(max-width: 767px)" srcSet={encodeURI(s.mobileImage)} />
            )}
            <img
              className="t4s-hero-bg"
              src={s.image}
              alt={s.title || s.sub || "Buraq Collection"}
            />
          </picture>
          {/* <div className="t4s-hero-overlay">
            <div className="t4s-hero-content">
              <div className="t4s-hero-sub">{s.sub}</div>
              <h2 className="t4s-hero-title">{s.title}</h2>
              <Link href={s.link} className="t4s-hero-cta">
                {s.cta} &rarr;
              </Link>
            </div>
          </div> */}
        </div>
      ))}

      {/* Navigation Controls */}
      <button
        type="button"
        className="hero-arrow hero-arrow-left"
        aria-label="Previous campaign"
        onClick={() => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)}
      >
        <Icon name="chevron-left" size={22} />
      </button>
      <button
        type="button"
        className="hero-arrow hero-arrow-right"
        aria-label="Next campaign"
        onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
      >
        <Icon name="chevron-right" size={22} />
      </button>

      {/* Dots */}
      <div className="t4s-elessi-dots">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`t4s-dot ${i === current ? "active" : ""}`}
            onClick={() => setCurrent(i)}
          ></div>
        ))}
      </div>
    </section>
  );
}
