import { aboutParagraphs } from "@/components/shader-data";
import { shaderLinks } from "@/components/shader-links";
import Image from "next/image";

export function AboutSection() {
  return (
    <section className="panel about" id="about-us" aria-labelledby="about-title">
      <span className="anchor-alias" id="about" aria-hidden="true" />
      <div className="about-layout">
        <div>
          <div className="section-kicker">About Us</div>
          <h2 id="about-title">Making Digital Storytelling More Playful, Powerful, and Alive</h2>
        </div>
        <Image
          className="about-figure"
          src="/www.shader.se/textures/jake_computer.webp"
          alt=""
          aria-hidden="true"
          width={600}
          height={795}
        />
      </div>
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
