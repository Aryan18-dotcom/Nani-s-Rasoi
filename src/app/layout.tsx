import type { Metadata, Viewport } from "next";
import { DM_Sans, Noto_Sans_Gujarati, Playfair_Display, Tiro_Devanagari_Hindi } from "next/font/google";
import banner from "./banner.jpeg";
import "./globals.css";
import { config } from "@/lib/config";
import { Providers } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const heading = Playfair_Display({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const hindi = Tiro_Devanagari_Hindi({ subsets: ["devanagari", "latin"], weight: "400", variable: "--font-hindi", display: "swap" });
// Fallback glyphs so Gujarati text renders in a matching style
const gujarati = Noto_Sans_Gujarati({ subsets: ["gujarati"], variable: "--font-gujarati", display: "swap" });

const { seoTitle, seoDescription, url } = config.website;

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: seoTitle, template: `%s | ${config.business.name}` },
  description: seoDescription,
  applicationName: config.business.name,
  keywords: [
    "homemade besan ladoo Mumbai",
    "Jain sweets Mulund",
    "homemade tiffin service Mulund West",
    "Gujarati tiffin Mumbai",
    "Jain tiffin Mumbai",
    "wedding sweets bulk order Mumbai",
    "Nani's Rasoi",
  ],
  authors: [{ name: config.business.owner }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url,
    siteName: config.business.name,
    title: seoTitle,
    description: seoDescription,
    images: [{ url: banner.src, width: banner.width, height: banner.height, alt: `${config.business.name} banner` }],
  },
  twitter: { card: "summary_large_image", title: seoTitle, description: seoDescription, images: [banner.src] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: config.branding.backgroundColor,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    name: config.business.name,
    description: config.business.description,
    url,
    servesCuisine: ["Indian", "Gujarati", "Jain", "Vegetarian"],
    address: {
      "@type": "PostalAddress",
      addressLocality: `${config.location.area}, ${config.location.city}`,
      addressRegion: config.location.state,
      postalCode: config.location.pincode,
      addressCountry: "IN",
    },
    areaServed: `${config.location.area}, ${config.location.city}`,
    founder: { "@type": "Person", name: config.business.owner },
    ...(config.contact.instagram ? { sameAs: [`https://instagram.com/${config.contact.instagram}`] } : {}),
  };

  return (
    <html lang="en" className={`${heading.variable} ${body.variable} ${hindi.variable} ${gujarati.variable}`}>
      <body>
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
