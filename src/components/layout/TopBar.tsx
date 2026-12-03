"use client";

import React from "react";

const messages = [
  "This is the only official Buraq Collection website in Pakistan",
  "100% Original Branded Perfumes — Wholesale Rates",
  "Delivery across all Pakistan",
  "WhatsApp us: +92 310 4949177",
];


export default function TopBar() {
  const repeated = [...messages, ...messages]; // duplicate for seamless loop

  return (
    <div className="t4s-top-bar">
      <div className="top-bar-marquee">
        <div className="top-bar-track">
          {repeated.map((msg, i) => (
            <span key={i} className="top-bar-item">
              {msg}&nbsp;&nbsp;•&nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
