import type { Metadata } from "next";
import "./globals.css";
import "./style.css";
import "./pdp.css";
import "./custom-fixes.css";
import TopBar from "@/src/components/layout/TopBar";
import Header from "@/src/components/layout/Header";
import Footer from "@/src/components/layout/Footer";
import CartDrawer from "@/src/components/layout/CartDrawer";
import QuickViewModal from "@/src/components/ui/QuickViewModal";
import SearchModal from "@/src/components/ui/SearchModal";
import { CartProvider } from "@/src/context/CartContext";
import { Fustat, Bodoni_Moda, Playfair_Display } from "next/font/google";
import WhatsAppButton from "@/src/components/ui/WhatsAppButton";
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "@/src/lib/seo";

const fustat = Fustat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-primary",
});

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bodoni",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Buraq Collection — 100% Original Branded Perfumes at Wholesale Rates",
    template: "%s | Buraq Collection",
  },
  description:
    "Shop 100% original designer and Arabian branded perfumes in Pakistan at unbeatable wholesale rates, with fast delivery across all Pakistan.",
  keywords: [
    "original branded perfumes Pakistan",
    "wholesale perfumes Pakistan",
    "Buraq Collection",
    "authentic designer fragrances Pakistan",
    "Arabian perfumes wholesale",
  ],
  applicationName: "Buraq Collection",
  creator: "Buraq Collection",
  publisher: "Buraq Collection",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Buraq Collection — 100% Original Branded Perfumes at Wholesale Rates",
    description:
      "Shop 100% original designer and Arabian branded perfumes in Pakistan at unbeatable wholesale rates, with fast delivery across all Pakistan.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: "Buraq Collection — 100% Original Branded Perfumes at Wholesale Rates",
      },
    ],
  },
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        type: "image/x-icon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Buraq Collection — 100% Original Branded Perfumes at Wholesale Rates",
    description:
      "Shop 100% original designer and Arabian branded perfumes in Pakistan at unbeatable wholesale rates, with fast delivery across all Pakistan.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fustat.variable} ${bodoniModa.variable} ${playfairDisplay.variable}`}>
      <body className="min-h-screen flex flex-col">
        {/* Hidden Global SVG Symbols */}
        <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
          <symbol id="t4s-icon-qv" viewBox="0 0 24 24">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </symbol>
          <symbol id="t4s-icon-atc" viewBox="0 0 24 24">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
          </symbol>
        </svg>



        {/* <CartProvider> */}

        <CartProvider>

          {/* <TopBar /> */}
          <Header brandHref="" />
          <main className="flex-1">
            {children}
          </main>
          <WhatsAppButton />
          <Footer />
          <QuickViewModal />
          <CartDrawer />
          <SearchModal />
        </CartProvider>
        {/* </CartProvider> */}
      </body>
    </html>
  );
}
