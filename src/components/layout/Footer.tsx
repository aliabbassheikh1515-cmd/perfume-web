import React from 'react';
import { WHATSAPP_NUMBER } from '@/src/lib/whatsapp';

export type SocialPlatform =
  | 'facebook'
  | 'whatsapp'
  | 'instagram'
  | 'youtube'
  | 'tiktok'
  | 'x'
  | 'linkedin';

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
  icon?: SocialPlatform | React.ReactNode;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface FooterProps {
  brandName?: string;
  brandSubtitle?: string;
  brandDescription?: string;
  brandHref?: string;
  columns?: FooterColumn[];
  copyright?: string;
  watermarkText?: string | null;
  className?: string;
  containerClassName?: string;
}

const SOCIAL_ICONS: Record<SocialPlatform, React.ReactNode> = {
  facebook: (
    <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  ),
  whatsapp: (
    <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
    </svg>
  ),
  instagram: (
    <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  ),
  youtube: (
    <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
    </svg>
  ),
  tiktok: (
    <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.97v7.58c.01 1.76-.41 3.56-1.39 5.01-1.33 2.01-3.65 3.32-6.08 3.42-2.34.13-4.75-.7-6.43-2.32-1.92-1.84-2.83-4.59-2.45-7.22.36-2.58 1.9-4.88 4.13-6.15 1.75-1 3.83-1.34 5.84-1.02v4.06c-1.12-.22-2.32-.08-3.32.48-.96.53-1.66 1.48-1.89 2.56-.3 1.25.04 2.63.88 3.56.84.95 2.14 1.45 3.39 1.34 1.21-.08 2.34-.73 2.97-1.76.43-.69.65-1.5.64-2.31v-14.8c.01-.01.01-.01.02-.02z" />
    </svg>
  ),
  x: (
    <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  linkedin: (
    <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  ),
};

const BRAND_SOCIAL_LINKS: { label: string; href: string; icon: SocialPlatform }[] = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/buraq_collections.pk?dmpr=d2U5OXVucXFib2Y%3D',
    icon: 'instagram',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/18z35AXjha/',
    icon: 'facebook',
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@buraqcollection.pk?_r=1&_t=ZS-9BtP5tU5Con',
    icon: 'tiktok',
  },
];

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    title: 'Home',
    links: [
      { label: 'Shop', href: '/shop/view-all' },
      { label: 'Men', href: '/collection/men' },
      { label: 'Women', href: '/collection/woman' },
      { label: 'Unisex', href: '/collection/unisex' },
      { label: 'About', href: '/about' },
    ],
  },
  {
    title: 'Follow us',
    links: [
      ...BRAND_SOCIAL_LINKS.map((s) => ({
        label: s.label,
        href: s.href,
        external: true,
        icon: s.icon,
      })),
      { label: 'WhatsApp', href: `https://wa.me/${WHATSAPP_NUMBER}`, external: true, icon: 'whatsapp' },
    ],
  },
];

function renderIcon(icon: FooterLink['icon']) {
  if (!icon) return null;
  if (typeof icon === 'string' && icon in SOCIAL_ICONS) {
    return SOCIAL_ICONS[icon as SocialPlatform];
  }
  return icon;
}

export default function Footer({
  brandName = 'Buraq',
  brandSubtitle = 'Collection',
  brandDescription = '100% original branded perfumes delivered across all Pakistan at unbeatable wholesale rates.',
  brandHref = '#',
  columns = DEFAULT_COLUMNS,
  copyright = '© 2026 Buraq Collection · 100% Original Branded Fragrances, Pakistan',
  watermarkText = 'Buraq',
  className = '',
  containerClassName = 'max-w-7xl mx-auto px-6 lg:px-12 relative z-10',
}) {
  const brandColSpan =
    columns.length === 1
      ? 'md:col-span-9'
      : columns.length === 3
        ? 'md:col-span-3'
        : 'md:col-span-6';

  const linkColSpan =
    columns.length === 1 ? 'md:col-span-3' : 'md:col-span-3';

  return (
    <footer
      className={`w-full bg-[#3B0A16] text-white font-['Plus_Jakarta_Sans',sans-serif] antialiased selection:bg-white selection:text-black pt-20 pb-12 relative overflow-hidden border-t border-neutral-900 ${className}`.trim()}
    >
      <div className={containerClassName}>
        {/* Top Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-neutral-900">
          {/* Brand Info */}
          <div className={`${brandColSpan} space-y-4`}>
            <a className="inline-block group " href={brandHref}>
              <span className="font-['Playfair_Display',Georgia,serif] text-2xl tracking-[0.25em] font-semibold text-white block">
                {brandName}
              </span>
              {brandSubtitle && (
                <span className="text-[8px] tracking-[0.35em] text-neutral-400 uppercase block">
                  {brandSubtitle}
                </span>
              )}
            </a>
            {brandDescription && (
              <p className="text-xs text-neutral-400 max-w-xs leading-relaxed font-light">
                {brandDescription}
              </p>
            )}

            {/* Contact Number */}
            <div>
              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="text-xs text-neutral-300 hover:text-white transition font-light tracking-wide"
              >
                +92 310 4949177
              </a>
            </div>

            {/* Brand Information */}
        
          </div>

          {/* Link Columns */}
          {columns.map((column) => {
            const hasIcons = column.links.some((link) => Boolean(link.icon));
            return (
              <div key={column.title} className={`${linkColSpan} space-y-4`}>
                <h4 className="text-xs font-medium uppercase tracking-wider text-neutral-300">
                  {column.title}
                </h4>
                <ul
                  className={`${hasIcons ? 'space-y-3' : 'space-y-2.5'} text-xs text-neutral-400 font-light`}
                >
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        className={`${link.icon ? 'inline-flex items-center gap-2 ' : ''
                          }hover:text-white transition`}
                        href={link.href}
                        {...(link.external
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                      >
                        {renderIcon(link.icon)}
                        <span>{link.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Copyright Bottom Bar */}
        {copyright && (
          <div className="pt-8 text-[11px] text-neutral-500 font-light">
            {copyright}
          </div>
        )}
      </div>

      {/* Huge Subtle Watermark Typography at bottom edge */}
      {watermarkText && (
        <div
          aria-hidden="true"
          className="font-['Playfair_Display',Georgia,serif] w-full overflow-hidden flex justify-center pointer-events-none select-none -mb-8 sm:-mb-14 lg:-mb-24 mt-12 opacity-[0.06]"
        >
          <span className="watermark-text font-['Playfair_Display',Georgia,serif] text-[clamp(5rem,14vw,15rem)] font-bold tracking-tight leading-[0.2] text-white uppercase select-none whitespace-nowrap">
            {watermarkText}
          </span>
        </div>
      )}
    </footer>
  );
};
