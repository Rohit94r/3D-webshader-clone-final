import { AboutSection } from "@/components/about-section";
import { BootScreen } from "@/components/boot-screen";
import { ContactSection } from "@/components/contact-section";
import { IntroSection } from "@/components/intro-section";
import { SelectedWorkSection } from "@/components/selected-work-section";
import { SiteNav } from "@/components/site-nav";

export default function Home() {
  return (
    <main className="shader-shell">
      <div className="crt-frame" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />

      <SiteNav />
      <BootScreen />
      <IntroSection />
      <SelectedWorkSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
