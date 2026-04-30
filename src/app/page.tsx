import { ShaderMarkIcon } from "@/components/icons";
import { aboutParagraphs, contactGroups, navItems, workItems } from "@/components/shader-data";

export default function Home() {
  return (
    <main className="shader-shell">
      <div className="crt-frame" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />

      <nav className="site-nav" aria-label="Main navigation">
        <a className="brand-link" href="#home" aria-label="Shader home">
          <ShaderMarkIcon className="brand-mark" />
          <span>Shader</span>
        </a>
        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
        <a className="nav-cta" href="https://cal.com/simon-hedlund-kglzne">
          Book a call
        </a>
      </nav>

      <section className="boot-screen" id="home" aria-label="Hero">
        <div className="logo-lockup">
          <ShaderMarkIcon className="hero-mark" />
          <h1>Shader</h1>
        </div>
        <p className="version">Shader Development Studio, Website<br />Version 1.02</p>
        <div className="load-bar" aria-label="Loading progress">
          {Array.from({ length: 18 }).map((_, index) => (
            <span key={index} />
          ))}
        </div>
        <p className="copyright">Copyright (c) Shader Development Studio AB, 2026. All Rights Reserved.</p>
      </section>

      <section className="hero-copy" aria-label="Introduction">
        <p>A Creative Development Studio, Plugged into the Future</p>
        <span>Scroll to Inspect Our Closed Deals</span>
      </section>

      <section className="panel selected-work" id="selected-work" aria-labelledby="work-title">
        <div className="section-kicker">Selected Work</div>
        <h2 id="work-title">Browse our project carousel to explore our selected work.</h2>
        <div className="work-grid">
          {workItems.map((item, index) => (
            <a className="work-card" href={`https://www.shader.se/work/${item.slug}`} key={item.slug}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.name}</strong>
              <small>{item.description}</small>
            </a>
          ))}
        </div>
      </section>

      <section className="panel about" id="about" aria-labelledby="about-title">
        <div className="section-kicker">About Us</div>
        <h2 id="about-title">Making Digital Storytelling More Playful, Powerful, and Alive</h2>
        <div className="about-copy">
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <a className="terminal-button" href="https://cal.com/simon-hedlund-kglzne">
          Book a Call Today
        </a>
      </section>

      <section className="panel contact" id="contact" aria-labelledby="contact-title">
        <div>
          <div className="section-kicker">Contact</div>
          <h2 id="contact-title">Let&apos;s interface, call us today!</h2>
          <p>Contact us about your digital project idea or general enquiries.</p>
        </div>
        <div className="contact-grid">
          {contactGroups.map((group) => (
            <div className="contact-card" key={group.title}>
              <h3>{group.title}</h3>
              {group.href ? (
                <a href={group.href}>{group.lines.join(" / ")}</a>
              ) : (
                group.lines.map((line) => <span key={line}>{line}</span>)
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
