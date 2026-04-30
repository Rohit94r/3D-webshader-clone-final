import { ShaderMarkIcon } from "@/components/icons";

const loaderBlocks = Array.from({ length: 18 }, (_, index) => index);

export function BootScreen() {
  return (
    <section className="boot-screen" id="home" aria-label="Hero">
      <div className="logo-lockup">
        <ShaderMarkIcon className="hero-mark" />
        <h1>Shader</h1>
      </div>
      <p className="version">
        Shader Development Studio, Website
        <br />
        Version 1.02
      </p>
      <div className="load-bar" aria-label="Loading progress">
        {loaderBlocks.map((index) => (
          <span key={index} />
        ))}
      </div>
      <p className="copyright">Copyright (c) Shader Development Studio AB, 2026. All Rights Reserved.</p>
    </section>
  );
}
