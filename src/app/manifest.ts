import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shader Development Studio",
    short_name: "Shader",
    description: "Interactive 3D and AI studio website clone.",
    start_url: "/",
    display: "standalone",
    background_color: "#030303",
    theme_color: "#1710a8",
  };
}
