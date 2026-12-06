import Image from "next/image";
import { bio } from "@/content/site";
import { ArrowIcon } from "./icons";

export function Bio() {
  return (
    <section className="bio" id="parcours">
      <div className="wrap bio-grid">
        <div className="arch-frame">
          <Image src={bio.photo.src} alt={bio.photo.alt} fill sizes="(max-width: 820px) 80vw, 40vw" style={{ objectFit: "cover", objectPosition: "50% 20%" }} />
        </div>
        <div className="bio-text">
          <span className="eyebrow" style={{ display: "block", marginBottom: "0.8rem" }}>
            {bio.eyebrow}
          </span>
          <h2 className="display section-title">{bio.title}</h2>
          {bio.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <p className="bio-signature display">{bio.signature}</p>
          <a className="btn ghost bio-more" href={bio.cta.href}>
            {bio.cta.label}
            <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
