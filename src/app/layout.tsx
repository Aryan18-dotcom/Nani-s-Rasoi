import type { Metadata, Viewport } from "next";
import { DM_Sans, Noto_Sans_Gujarati, Playfair_Display, Tiro_Devanagari_Hindi } from "next/font/google";
import banner from "./banner.jpeg";
import logo from "./logo.svg";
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
const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: seoTitle, template: `%s | ${config.business.name}` },
  description: seoDescription,
  icons: { icon: "/favicon.ico" },
  keywords: [
    "homemade besan ladoo Mulund West",
    "besan ladoo Mumbai",
    "best besan ladoo Mumbai",
    "best homemade ladoo Mumbai",
    "pravin lodaya sweets Mumbai",
    "nermala pravin lodaya Mumbai",
    "homemade ladoo Mumbai",
    "nanis",
    "nani's",
    "rasoi nanis",
    "homemade sweets Mumbai",
    "Gujarati sweets Mumbai",
    "homemade Indian sweets Mulund",
    "Jain sweets Mumbai",
    "vegetarian tiffin Mulund West",
    "homemade Gujarati food Mumbai",
    "Mohanthal Mulund",
    "rava ladoo Mumbai",
    "coconut ladoo Mumbai",
    "Finiya ladoo Mumbai",
    "til ladoo Mumbai",
    "Kutch special ladoo Mumbai",
    "Gujarati tiffin Mulund West",
    "Jain tiffin Mulund West",
    "homemade vegetarian tiffin Mumbai",
    "bulk homemade sweets Mumbai",
    "traditional Indian sweets Mumbai",
    "Nani's Rasoi",
  ],
  applicationName: config.business.name,
  authors: [{ name: config.business.owner }],
  alternates: { canonical: "/" },
  verification: googleSiteVerification ? { google: googleSiteVerification } : undefined,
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
  const sameAs = [
    config.contact.instagram ? `https://www.instagram.com/${config.contact.instagram}/` : null,
    config.socialLinks.facebook || null,
  ].filter((profile): profile is string => Boolean(profile));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    "@id": new URL("#business", url).toString(),
    name: config.business.name,
    description: config.business.description,
    url,
    image: [new URL(banner.src, url).toString(), new URL(config.images.hero, url).toString()],
    logo: new URL(logo.src, url).toString(),
    servesCuisine: ["Indian", "Gujarati", "Jain", "Vegetarian"],
    address: {
      "@type": "PostalAddress",
      addressLocality: config.location.city,
      addressRegion: config.location.state,
      postalCode: config.location.pincode,
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "Place", name: config.location.area },
      { "@type": "City", name: config.location.city },
    ],
    founder: { "@type": "Person", name: config.business.owner },
    ...(config.contact.email ? { email: config.contact.email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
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
