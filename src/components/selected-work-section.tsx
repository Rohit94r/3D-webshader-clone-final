import { workItems } from "@/components/shader-data";
import { shaderLinks } from "@/components/shader-links";

export function SelectedWorkSection() {
  return (
    <section className="panel selected-work" id="selected-work" aria-labelledby="work-title">
      <div className="section-kicker">Selected Work</div>
      <h2 id="work-title">Browse our project carousel to explore our selected work.</h2>
      <div className="work-grid">
        {workItems.map((item, index) => (
          <a className="work-card" href={`${shaderLinks.site}/work/${item.slug}`} key={item.slug}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{item.name}</strong>
            <small>{item.description}</small>
          </a>
        ))}
      </div>
    </section>
  );
}
