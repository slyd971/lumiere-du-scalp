import Image from "next/image";
import { brand, hero } from "@/content/site";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-centered">
        <h1 className="sr-only">{brand.name} — {hero.eyebrow}</h1>
        <Image
          src={brand.logo.src}
          alt={`${brand.name}, ${hero.eyebrow.toLowerCase()}`}
          width={brand.logo.width}
          height={brand.logo.height}
          priority
          sizes="(max-width: 860px) 80vw, 460px"
          className="hero-logo"
        />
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
    </section>
  );
}
