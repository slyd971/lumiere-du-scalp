import { testimonials } from "@/content/site";

export function Testimonials() {
  return (
    <section className="testi">
      <div className="wrap">
        <div className="section-head" style={{ textAlign: "center", alignItems: "center" }}>
          <span className="eyebrow">Avis</span>
          <h2 className="display section-title">Ce qu&apos;en disent les clientes</h2>
        </div>
        <div className="testi-list">
          {testimonials.map((testimonial) => (
            <figure className="testi-card" key={testimonial.author}>
              <div className="stars" role="img" aria-label={`${testimonial.rating} étoiles sur 5`}>
                {"★".repeat(testimonial.rating)}
                <span className="off">{"★".repeat(5 - testimonial.rating)}</span>
              </div>
              <blockquote className="display">{testimonial.quote}</blockquote>
              <figcaption>
                {testimonial.author}
                <span>{testimonial.source}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
