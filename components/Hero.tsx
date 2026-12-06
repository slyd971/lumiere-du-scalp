import Image from "next/image";
import { brand, hero } from "@/content/site";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <span className="eyebrow">{hero.eyebrow}</span>
          <h1 className="display">{brand.name}</h1>
          <p className="hero-sub">{hero.description}</p>
          <div className="hero-ctas">
            {hero.ctas.map((cta) => (
              <a
                key={cta.href}
                className={`btn ${cta.variant}`}
                href={cta.href}
                {...(cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {cta.label}
                {cta.external && <span className="sr-only"> (nouvel onglet)</span>}
              </a>
            ))}
          </div>
        </div>
        <div className="arch-frame hero-visual">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            priority
            sizes="(max-width: 820px) 80vw, 40vw"
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>
    </section>
  );
}
