import { aboutParagraphs } from "@/components/shader-data";
import { shaderLinks } from "@/components/shader-links";

export function AboutSection() {
  return (
    <section className="panel about" id="about" aria-labelledby="about-title">
      <div className="section-kicker">About Us</div>
      <h2 id="about-title">Making Digital Storytelling More Playful, Powerful, and Alive</h2>
      <div className="about-copy">
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <a className="terminal-button" href={shaderLinks.booking}>
        Book a Call Today
      </a>
    </section>
  );
}
