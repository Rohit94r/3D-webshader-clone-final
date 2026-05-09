import { workItems } from "@/components/shader-data";
import { shaderLinks } from "@/components/shader-links";

export function SelectedWorkSection() {
  return (
    <section className="panel selected-work" id="selected-work" aria-labelledby="work-title">
      <div className="section-header">
        <div>
          <div className="section-kicker">Selected Work</div>
          <h2 id="work-title">Browse our project carousel to explore our selected work.</h2>
        </div>
        <div className="handshake-player" aria-hidden="true">
          <span className="handshake-sheet sheet-0" />
          <span className="handshake-sheet sheet-1" />
          <span className="handshake-sheet sheet-2" />
        </div>
      </div>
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
