import { ShaderMarkIcon } from "@/components/icons";
import { navItems } from "@/components/shader-data";
import { shaderLinks } from "@/components/shader-links";

export function SiteNav() {
  return (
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
      <a className="nav-cta" href={shaderLinks.booking}>
        Book a call
      </a>
    </nav>
  );
}
