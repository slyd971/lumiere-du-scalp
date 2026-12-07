import { brand, footer, navLinks, socialLinks } from "@/content/site";
import { InstagramIcon, TiktokIcon, WhatsappIcon } from "./icons";

export function Footer() {
  return (
    <footer>
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <span className="fmark display">{brand.name}</span>
          <p>{brand.tagline}</p>
        </div>

        <nav className="footer-nav" aria-label="Navigation du footer">
          {navLinks.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a href="/creation-de-contenu">Création de contenu</a>
        </nav>

        <div className="footer-social">
          <a
            href={socialLinks.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${socialLinks.whatsapp.label} (nouvel onglet)`}
            title={socialLinks.whatsapp.label}
          >
            <WhatsappIcon />
          </a>
          <a
            href={socialLinks.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${socialLinks.instagram.label} (nouvel onglet)`}
            title={socialLinks.instagram.label}
          >
            <InstagramIcon />
          </a>
          <a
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

      <div className="wrap footer-bottom">
        <p>
          © {new Date().getFullYear()} {brand.name} — {brand.owner}, trichologue
        </p>
        <p>
          Press kit trichologue réalisé par{" "}
          <a href={footer.poweredBy.url} target="_blank" rel="noopener noreferrer">
            {footer.poweredBy.label}
          </a>
        </p>
      </div>
    </footer>
  );
}
