import Image from "next/image";

export function IntroSection() {
  return (
    <section className="hero-copy" aria-label="Introduction">
      <div className="hero-text">
        <p>A Creative Development Studio, Plugged into the Future</p>
        <span className="scroll-cue">
          Scroll to Inspect Our Closed Deals
          <span className="hand-trail" aria-hidden="true">
            <Image src="/www.shader.se/textures/icons/pointing_hand_light.svg" alt="" width={38} height={38} />
            <Image src="/www.shader.se/textures/icons/pointing_hand_light.svg" alt="" width={38} height={38} />
            <Image src="/www.shader.se/textures/icons/pointing_hand_light.svg" alt="" width={38} height={38} />
          </span>
        </span>
      </div>
      <div className="hero-scene" aria-hidden="true">
        <Image className="hero-smoke hero-smoke-a" src="/www.shader.se/textures/smoke.png" alt="" width={377} height={329} />
        <Image className="hero-smoke hero-smoke-b" src="/www.shader.se/textures/smoke.png" alt="" width={377} height={329} />
        <Image className="hero-computer" src="/www.shader.se/textures/computer_narrow.webp" alt="" width={1536} height={1120} priority />
      </div>
    </section>
  );
}
