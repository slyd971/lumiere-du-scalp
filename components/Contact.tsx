import Image from "next/image";
import { bookingUrl, contact, socialLinks } from "@/content/site";
import { InstagramIcon, TiktokIcon } from "./icons";

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div className="arch-frame contact-photo">
          <Image
            src="/assets/contact.jpg"
            alt="Chloé, trichologue chez Lumière du scalp"
            fill
            sizes="(max-width: 820px) 80vw, 35vw"
            style={{ objectFit: "cover", objectPosition: "50% 25%" }}
          />
        </div>
        <div>
          <span className="eyebrow">{contact.eyebrow}</span>
          <h2 className="display section-title">{contact.title}</h2>
          <p className="contact-sub">{contact.description}</p>
          <div className="contact-links">
            <a className="btn primary" href={bookingUrl} target="_blank" rel="noopener noreferrer">
              Réserver mon bilan
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
            <a
              className="clink"
              href={socialLinks.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${socialLinks.instagram.label} (nouvel onglet)`}
              title={socialLinks.instagram.label}
            >
              <InstagramIcon />
            </a>
            <a
              className="clink"
              href={socialLinks.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${socialLinks.tiktok.label} (nouvel onglet)`}
              title={socialLinks.tiktok.label}
            >
              <TiktokIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
