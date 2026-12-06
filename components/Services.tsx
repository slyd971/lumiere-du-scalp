import { services } from "@/content/site";

export function Services() {
  return (
    <section className="services" id="prestations">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">{services.eyebrow}</span>
          <h2 className="display section-title">{services.title}</h2>
          <p className="section-intro">{services.intro}</p>
        </div>

        <div className="service-grid">
          {services.items.map((item) => (
            <article className="service-card" key={item.title}>
              <span className="service-badge">{item.badge}</span>
              <h3 className="display">{item.title}</h3>
              <p className="service-desc">{item.description}</p>
              <div className="service-foot">
                <span className="service-duration">{item.duration}</span>
                <span className="service-price display">{item.price}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="services-book">
          <ul className="services-notes">
            {services.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <a className="btn primary" href={services.cta.href} target="_blank" rel="noopener noreferrer">
            {services.cta.label}
            <span className="sr-only"> (nouvel onglet)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
