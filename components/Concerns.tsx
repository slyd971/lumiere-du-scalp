import { concerns } from "@/content/site";

export function Concerns() {
  return (
    <section className="concerns" aria-labelledby="concerns-heading">
      <div className="wrap">
        <h2 id="concerns-heading" className="eyebrow concerns-title">
          {concerns.eyebrow}
        </h2>
        <ul className="concerns-grid">
          {concerns.items.map((item, index) => (
            <li key={item.title}>
              <span className="concern-num display">0{index + 1}</span>
              <h3 className="display">{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
