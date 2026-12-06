import { trichology } from "@/content/site";

export function Trichology() {
  return (
    <section className="trichology" id="trichologie">
      <div className="wrap trichology-grid">
        <div className="trichology-text">
          <span className="eyebrow" style={{ display: "block", marginBottom: "0.8rem" }}>
            {trichology.eyebrow}
          </span>
          <h2 className="display section-title">{trichology.title}</h2>
          {trichology.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <figure className="video-frame">
          <video
            controls
            playsInline
            preload="none"
            poster={trichology.video.poster}
            aria-label={trichology.video.caption}
          >
            <source src={trichology.video.src} type="video/mp4" />
          </video>
          <figcaption>{trichology.video.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
