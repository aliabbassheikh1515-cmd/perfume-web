"use client"

import React, { useState } from 'react';
import { FAQ_LIST } from '../../data/catalog';

export const FAQSection: React.FC = () => {
  const [openIds, setOpenIds] = useState<number[]>([5]);

  const toggleFaq = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="faq" className="py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* FAQ Header Area */}
        <div className="flex flex-col md:flex-row md:items-start justify-between mb-12 gap-6">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-tight text-neutral-950 font-normal italic">
            Frequently Asked<br />
            Questions
          </h2>
          <p className="text-neutral-500 text-xs sm:text-[13px] max-w-xs leading-relaxed font-light md:pt-2 text-left">
            Before you decide, explore these detailed answers to better understand our product,
            policies, and how to get the best results.
          </p>
        </div>

        {/* Accordion Items List */}
        <div className="space-y-3.5 w-full" id="faq-accordion">
          {FAQ_LIST.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <div
                key={faq.id}
                className="border border-[#E5E0D5] bg-[#FAF8F3] rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  className="w-full text-left px-6 py-4 sm:py-5 flex items-center justify-between text-xs sm:text-[13px] font-medium text-neutral-900 hover:text-black transition-colors cursor-pointer"
                  onClick={() => toggleFaq(faq.id)}
                  type="button"
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <svg
                    className={`w-4 h-4 text-neutral-500 transform transition-transform shrink-0 ml-4 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-xs text-neutral-600 leading-relaxed font-light pt-0.5">
                    {faq.id === 5 && <span className="font-semibold text-neutral-900">Ans. </span>}
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
