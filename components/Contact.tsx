import { bookingUrl, contact, socialLinks } from "@/content/site";
import { InstagramIcon, TiktokIcon, WhatsappIcon } from "./icons";

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap contact-classic">
        <span className="eyebrow">{contact.eyebrow}</span>
        <h2 className="display section-title">{contact.title}</h2>
        <p className="contact-sub">{contact.description}</p>
        <div className="contact-links">
          <a className="btn primary" href={bookingUrl} target="_blank" rel="noopener noreferrer">
            Réserver mon bilan
            <span className="sr-only"> (nouvel onglet)</span>
          </a>
          <a className="btn ghost" href={socialLinks.whatsapp.url} target="_blank" rel="noopener noreferrer">
            <WhatsappIcon />
            WhatsApp
            <span className="sr-only"> (nouvel onglet)</span>
          </a>
          <a className="btn ghost" href={socialLinks.instagram.url} target="_blank" rel="noopener noreferrer">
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
    </section>
  );
}
