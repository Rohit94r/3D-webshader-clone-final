import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.shader.se/",
      lastModified: new Date("2026-04-30"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
