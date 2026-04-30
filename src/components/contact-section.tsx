import { contactGroups } from "@/components/shader-data";

export function ContactSection() {
  return (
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
  );
}
