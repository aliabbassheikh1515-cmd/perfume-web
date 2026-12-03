// src/components/sections/BrandsSection.tsx
'use client';

import Image from 'next/image';

interface Brand {
  name: string;
  logo: string;
  href: string;
  alt: string;
}

const BRANDS: Brand[] = [
  {
    name: 'Afnan',
    alt: 'Afnan perfumes brand logo',
    logo: '/brand-logos/afnan_perfume_Brand_logo.avif',
    href: '/collection/view-all',
  },
  {
    name: 'French Avenue',
    alt: 'French Avenue perfumes brand logo',
    logo: '/brand-logos/french-avenue-brand.webp',
    href: '/collection/view-all',
  },
  {
    name: 'J.',
    alt: 'J. perfumes brand logo',
    logo: '/brand-logos/j.-perfume-brand.webp',
    href: '/collection/view-all',
  },
  {
    name: 'Lattafa',
    alt: 'Lattafa perfumes brand logo',
    logo: '/brand-logos/lattafa_perfume_Brand_logo.webp',
    href: '/collection/view-all',
  },
  {
    name: 'Rasasi',
    alt: 'Rasasi perfumes brand logo',
    logo: '/brand-logos/rasasi-perfume-brand.webp',
    href: '/collection/view-all',
  },
];

interface BrandsSectionProps {
  title?: string;
  brands?: Brand[];
}

export default function BrandsSection({
  title = 'Top Brands',
  brands = BRANDS,
}: BrandsSectionProps) {
  return (
    <section className="my-10">
      <div className="max-w-[1500px] mx-auto px-[17px]">

        {/* Title */}
        <div className="mb-[30px] text-center">
          <h2 className="block m-0 font-light tracking-[0.0em] leading-none text-[29px] uppercase font-serif">
            {title}
          </h2>
        </div>

        {/* Logos */}
        <div className="flex flex-wrap justify-center items-center -mb-[30px] text-center">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="mt-0 mx-[15px] mb-5 align-middle"
            >
              <a
                href={brand.href}
                className="bg-transparent text-black no-underline block hover:text-black hover:opacity-70 transition-opacity duration-300"
              >
                <Image
                  src={brand.logo}
                  alt={brand.alt}
                  width={160}
                  height={160}
                  className="block my-0 mx-auto object-contain w-[110px] h-[110px] md:w-[160px] md:h-[160px]"
                />
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}