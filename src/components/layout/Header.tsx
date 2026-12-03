'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCart } from '@/src/context/CartContext';
import TopBar from './TopBar';

export interface HeaderNavLink {
  href: string;
  label: string;
}

export interface HeaderProps {
  brandName?: string;
  brandHref?: string;
  navLinks?: HeaderNavLink[];
  promoMessage?: string;
  showPromo?: boolean;
  cartCount?: number;
  showSearch?: boolean;
  showCart?: boolean;
  mobileCtaLabel?: string;
  mobileCtaHref?: string;
  onSearchClick?: () => void;
  onCartClick?: () => void;
  className?: string;
}

const DEFAULT_NAV_LINKS: HeaderNavLink[] = [
  { href: '/shop/view-all', label: 'Shop' },
  { href: '/collection/men', label: 'Men' },
  { href: '/collection/woman', label: 'Women' },
  { href: '/collection/unisex', label: 'Unisex' },
  // { href: '/collections', label: 'Collections' },
  { href: '/about', label: 'About' },
];

export default function Header({
  brandName = 'Buraq Collection',
  brandHref = '/',
  navLinks = DEFAULT_NAV_LINKS,
  promoMessage = 'Complimentary delivery on orders over Rs. 8,000',
  showPromo = true,
  cartCount,
  showSearch = true,
  showCart = true,
  mobileCtaLabel = 'Explore Fragrances',
  mobileCtaHref = '/shop',
  onSearchClick,
  onCartClick,
  className = '',
}: HeaderProps) {
  const pathname = usePathname();
  const { cart, openDrawer, openSearch } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [promoDismissed, setPromoDismissed] = useState(false);

  const resolvedCartCount =
    typeof cartCount === 'number'
      ? cartCount
      : cart.reduce((sum, item) => sum + item.qty, 0);
  const handleSearchClick = onSearchClick ?? openSearch;
  const handleCartClick = onCartClick ?? openDrawer;

  const isPromoVisible = showPromo && !promoDismissed && Boolean(promoMessage);

  return (
    <>
      <header
        className={`top-0 z-40 w-full bg-white backdrop-blur-md border-b border-[#241E1A]/10 ${className}`}
      >
        {/* {isPromoVisible && (
        <div className="h-8 px-4 bg-[#3B0A16] text-[#F7F3EC] flex items-center justify-between text-xs tracking-[0.06em]">
          <span className="w-6" aria-hidden="true" />
          <p className="truncate text-center">{promoMessage}</p>
          <button
            type="button"
            onClick={() => setPromoDismissed(true)}
            aria-label="Dismiss announcement"
            className="w-6 h-6 flex items-center justify-center text-[#F7F3EC]/70 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )} */}
        <TopBar />

        <div className="mx-auto w-full max-w-[1440px] px-3 sm:px-6 lg:px-8 h-20 sm:h-20 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
          {/* Left: Mobile Menu Toggle + Brand Wordmark */}
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-10 h-10 sm:w-11 sm:h-11 -ml-1.5 sm:-ml-2 flex items-center justify-center text-[#241E1A] hover:text-[#8F8174] transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>

            <Link
              href={"/"}
              className="flex items-center shrink-0"
            >
              <Image
                src="/brand-logo/Burgundy-Buraq-Horse-Logo.jpg"
                alt={brandName}
                width={140}
                height={44}
                className="h-8 sm:h-10 w-auto max-w-[130px] sm:max-w-[160px] object-contain"
                priority
              />
            </Link>
          </div>

          {/* Center: Primary Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm text-[#241E1A]/85"
          >
            {navLinks.map((link) => {
              const baseHref = link.href.split('?')[0];
              const isActive =
                link.href.includes('?')
                  ? false
                  : pathname === baseHref;
              return (
                <Link
                  key={`${link.label}-${link.href}`}
                  href={link.href}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#241E1A] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:bg-[#241E1A] after:transition-all after:duration-200 ${isActive
                      ? 'text-[#241E1A] after:w-full'
                      : 'after:w-0 hover:after:w-full'
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {showSearch && (
              <button
                type="button"
                onClick={handleSearchClick}
                aria-label="Search"
                className="w-11 h-11 flex items-center justify-center text-[#241E1A] hover:text-[#8F8174] transition-colors cursor-pointer"
              >
                <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
              </button>
            )}

            {showCart && (
              <button
                type="button"
                onClick={handleCartClick}
                aria-label={`Open shopping bag (${resolvedCartCount} items)`}
                className="flex items-center gap-2 h-11 px-3 text-sm text-[#241E1A] hover:text-[#8F8174] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
                <span className="hidden sm:inline tabular-nums text-xs uppercase tracking-[0.12em]">
                  Bag ({resolvedCartCount})
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-[60] bg-[#241E1A]/40 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Mobile Navigation"
              className="fixed top-0 left-0 z-[70] h-[100dvh] min-h-[100dvh] w-[min(85vw,360px)] bg-white border-r border-[#241E1A]/12 flex flex-col p-6"
            >
              <div className="flex items-center justify-between pb-5 border-b border-[#241E1A]/12 shrink-0">
                <span className="font-display text-2xl font-medium text-[#241E1A]">
                  {brandName}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-11 h-11 -mr-2 flex items-center justify-center text-[#241E1A] cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              <nav className="mt-4 flex-1 overflow-y-auto flex flex-col divide-y divide-[#241E1A]/10">
                <Link
                  href={"/"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[44px] flex items-center py-3.5 font-display text-[22px] leading-snug text-[#241E1A]"
                >
                  Home
                </Link>
                {navLinks.map((link) => (
                  <Link
                    key={`${link.label}-${link.href}`}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="min-h-[44px] flex items-center py-3.5 font-display text-[22px] leading-snug text-[#241E1A]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
