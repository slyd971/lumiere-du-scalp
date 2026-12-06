import { brand, seo, services, socialLinks } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: brand.name,
    description: seo.description,
    image: `${siteUrl}${brand.logo.src}`,
    url: siteUrl,
    address: { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" },
    sameAs: [socialLinks.instagram.url, socialLinks.tiktok.url],
    makesOffer: services.items.map((item) => ({
      "@type": "Offer",
      price: item.price.replace(/\D/g, ""),
      priceCurrency: "EUR",
      itemOffered: { "@type": "Service", name: item.title, description: item.description },
    })),
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
