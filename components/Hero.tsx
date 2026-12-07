import Image from "next/image";
import { brand, hero } from "@/content/site";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-centered">
        <Image src="/assets/logo-mark.png" alt="" width={90} height={134} priority className="hero-mark" />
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
    </section>
  );
}
