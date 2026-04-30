import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const targetUrl = "https://www.shader.se/";
const root = process.cwd();
const researchDir = path.join(root, "docs/research/shader.se");
const referenceDir = path.join(root, "docs/design-references/shader.se");

await fs.mkdir(researchDir, { recursive: true });
await fs.mkdir(referenceDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 1 });
await page.goto(targetUrl, { waitUntil: "networkidle", timeout: 60000 });

await page.screenshot({ path: path.join(referenceDir, "desktop-full.png"), fullPage: true });
await page.setViewportSize({ width: 390, height: 844 });
await page.reload({ waitUntil: "networkidle", timeout: 60000 });
await page.screenshot({ path: path.join(referenceDir, "mobile-full.png"), fullPage: true });
await page.setViewportSize({ width: 1440, height: 1100 });
await page.reload({ waitUntil: "networkidle", timeout: 60000 });

const data = await page.evaluate(async () => {
  const styleProps = [
    "fontSize",
    "fontWeight",
    "fontFamily",
    "lineHeight",
    "letterSpacing",
    "color",
    "backgroundColor",
    "background",
    "padding",
    "margin",
    "width",
    "height",
    "display",
    "flexDirection",
    "justifyContent",
    "alignItems",
    "gap",
    "gridTemplateColumns",
    "borderRadius",
    "border",
    "boxShadow",
    "position",
    "top",
    "zIndex",
    "opacity",
    "transform",
    "transition",
    "overflow",
  ];

  const pickStyle = (el) => {
    const computed = getComputedStyle(el);
    return Object.fromEntries(styleProps.map((prop) => [prop, computed[prop]]));
  };

  const summarize = (el, index) => ({
    index,
    tag: el.tagName.toLowerCase(),
    id: el.id,
    className: typeof el.className === "string" ? el.className : "",
    text: el.textContent?.trim().replace(/\s+/g, " ").slice(0, 1200) ?? "",
    rect: (() => {
      const rect = el.getBoundingClientRect();
      return {
        x: Math.round(rect.x),
        y: Math.round(rect.y + window.scrollY),
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      };
    })(),
    style: pickStyle(el),
    children: [...el.children].slice(0, 12).map((child) => ({
      tag: child.tagName.toLowerCase(),
      id: child.id,
      className: typeof child.className === "string" ? child.className : "",
      text: child.textContent?.trim().replace(/\s+/g, " ").slice(0, 300) ?? "",
      style: pickStyle(child),
    })),
  });

  const likelySections = [
    ...document.querySelectorAll("header, nav, main > *, section, footer, [class*='section'], [class*='hero']"),
  ];

  const sections = likelySections
    .filter((el) => {
      const rect = el.getBoundingClientRect();
      return rect.width > 200 && rect.height > 40;
    })
    .map(summarize);

  const allElements = [...document.querySelectorAll("body *")].slice(0, 500);
  const palette = [...new Set(allElements.flatMap((el) => {
    const styles = getComputedStyle(el);
    return [
      styles.color,
      styles.backgroundColor,
      styles.borderColor,
      styles.fill,
      styles.stroke,
    ];
  }).filter((value) => value && value !== "rgba(0, 0, 0, 0)" && value !== "none"))];

  const fonts = [...new Set(allElements.map((el) => getComputedStyle(el).fontFamily).filter(Boolean))];

  const images = [...document.querySelectorAll("img")].map((img) => ({
    src: img.currentSrc || img.src,
    alt: img.alt,
    width: img.naturalWidth,
    height: img.naturalHeight,
    className: img.className,
  }));

  const videos = [...document.querySelectorAll("video")].map((video) => ({
    src: video.currentSrc || video.src || video.querySelector("source")?.src || "",
    poster: video.poster,
    autoplay: video.autoplay,
    loop: video.loop,
    muted: video.muted,
  }));

  const backgroundImages = [...document.querySelectorAll("*")]
    .map((el) => ({ el, bg: getComputedStyle(el).backgroundImage }))
    .filter(({ bg }) => bg && bg !== "none")
    .map(({ el, bg }) => ({
      backgroundImage: bg,
      tag: el.tagName.toLowerCase(),
      className: typeof el.className === "string" ? el.className : "",
    }));

  const links = [...document.querySelectorAll("a")].map((link) => ({
    text: link.textContent?.trim().replace(/\s+/g, " ") ?? "",
    href: link.href,
    className: link.className,
  }));

  const buttons = [...document.querySelectorAll("button, [role='button']")].map((button) => ({
    text: button.textContent?.trim().replace(/\s+/g, " ") ?? "",
    className: typeof button.className === "string" ? button.className : "",
    style: pickStyle(button),
  }));

  const svgs = [...document.querySelectorAll("svg")].slice(0, 60).map((svg) => svg.outerHTML);
  const meta = {
    title: document.title,
    description: document.querySelector("meta[name='description']")?.content ?? "",
    favicons: [...document.querySelectorAll("link[rel*='icon'], link[rel='apple-touch-icon']")].map((link) => ({
      href: link.href,
      rel: link.rel,
      sizes: link.sizes?.toString() ?? "",
    })),
  };

  return { meta, sections, palette, fonts, images, videos, backgroundImages, links, buttons, svgs };
});

const scrollSnapshots = [];
for (const y of [0, 300, 800, 1400, 2200, 3200, 4600, 6200]) {
  await page.evaluate((nextY) => window.scrollTo(0, nextY), y);
  await page.waitForTimeout(450);
  scrollSnapshots.push(await page.evaluate(() => ({
    scrollY: Math.round(window.scrollY),
    header: document.querySelector("header, nav") ? {
      text: document.querySelector("header, nav").textContent?.trim().replace(/\s+/g, " ").slice(0, 300),
      rect: (() => {
        const rect = document.querySelector("header, nav").getBoundingClientRect();
        return { x: Math.round(rect.x), y: Math.round(rect.y), width: Math.round(rect.width), height: Math.round(rect.height) };
      })(),
      style: (() => {
        const styles = getComputedStyle(document.querySelector("header, nav"));
        return {
          position: styles.position,
          background: styles.background,
          transform: styles.transform,
          opacity: styles.opacity,
          boxShadow: styles.boxShadow,
          backdropFilter: styles.backdropFilter,
        };
      })(),
    } : null,
    visibleText: [...document.querySelectorAll("h1,h2,h3,p,a,button")]
      .filter((el) => {
        const rect = el.getBoundingClientRect();
        return rect.bottom > 0 && rect.top < window.innerHeight;
      })
      .map((el) => el.textContent?.trim().replace(/\s+/g, " "))
      .filter(Boolean)
      .slice(0, 30),
  })));
}

await fs.writeFile(path.join(researchDir, "inspection.json"), JSON.stringify({ ...data, scrollSnapshots }, null, 2));
await fs.writeFile(path.join(researchDir, "svgs.json"), JSON.stringify(data.svgs, null, 2));

await browser.close();
