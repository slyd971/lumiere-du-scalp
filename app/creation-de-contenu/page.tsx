import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { InstagramIcon, TiktokIcon } from "@/components/icons";
import { creator, socialLinks } from "@/content/site";

export const metadata: Metadata = {
  title: "Création de contenu",
  description:
    "Chloé, créatrice de contenu beauté, capillaire et lifestyle : cheveux texturés, trichologie, tests produits et collaborations avec des marques.",
  alternates: { canonical: "/creation-de-contenu" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/creation-de-contenu",
    siteName: "Lumière du scalp",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Lumière du scalp — Institut de trichologie" }],
    title: "Création de contenu · Lumière du scalp",
    description:
      "Chloé, créatrice de contenu beauté, capillaire et lifestyle : cheveux texturés, trichologie, tests produits et collaborations avec des marques.",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image"],
    title: "Création de contenu · Lumière du scalp",
    description:
      "Chloé, créatrice de contenu beauté, capillaire et lifestyle : cheveux texturés, trichologie, tests produits et collaborations avec des marques.",
  },
};

export default function CreationDeContenu() {
  return (
    <>
      <Header />
      <main id="main-content" className="creator">
        <div className="creator-banner">
          <Image src={creator.banner.src} alt={creator.banner.alt} fill priority sizes="100vw" style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
        </div>

        <section className="creator-body">
          <div className="wrap creator-wrap">
            <a className="back-link" href={creator.back.href}>
              <span aria-hidden="true">←</span> {creator.back.label}
            </a>
            <span className="eyebrow">{creator.eyebrow}</span>
            <h1 className="display section-title">{creator.title}</h1>

            <ul className="pillars" aria-label="Univers">
              {creator.pillars.map((pillar) => (
                <li key={pillar}>{pillar}</li>
              ))}
            </ul>

            {creator.paragraphs.map((paragraph, index) => (
              <p key={index} className="creator-p">
                {paragraph}
              </p>
            ))}
            <p className="creator-goal display">{creator.goal}</p>

            <div className="creator-collab">
              <h2 className="display">{creator.collab.title}</h2>
              <p>{creator.collab.text}</p>
              <div className="contact-links">
                <a className="btn primary" href={socialLinks.instagram.url} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon />
                  @lescalp.media
                  <span className="sr-only"> (nouvel onglet)</span>
                </a>
                <a className="btn ghost" href={socialLinks.tiktok.url} target="_blank" rel="noopener noreferrer">
                  <TiktokIcon />
                  @_blackshy
                  <span className="sr-only"> (nouvel onglet)</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
