import type { Metadata, Viewport } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import { brand, seo } from "@/content/site";
import { siteUrl } from "@/lib/site-url";
import { StructuredData } from "@/components/StructuredData";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

const title = `${brand.name} — ${brand.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s · ${brand.name}`,
  },
  description: seo.description,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: brand.name,
    title,
    description: seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: seo.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#fffaf2",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${playfair.variable} ${manrope.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Passer au contenu
        </a>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
