# 3D Web Shader Clone

A Next.js 16 recreation of the Shader Development Studio landing experience at
`https://www.shader.se/`.

The clone focuses on the site's visible CRT boot aesthetic, accessible content,
portfolio copy, contact details, and responsive layout. The original site uses a
heavy Three.js/WebGPU canvas, so this implementation recreates the look with
React components and CSS instead of shipping the original runtime.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript strict mode
- Tailwind CSS v4
- STIX Two Text via `next/font`

## Commands

```bash
npm install
npm run dev
npm run check
```

`npm run check` runs linting, TypeScript, and production build verification.

## Project Notes

- Main page: `src/app/page.tsx`
- Section components: `src/components/*-section.tsx`
- Shader content data: `src/components/shader-data.ts`
- Visual system: `src/app/globals.css`
- Research artifacts: `docs/research/shader.se/`
- Reference screenshots: `docs/design-references/shader.se/`

## Clone Scope

In scope:

- CRT screen frame, scanlines, noise, chromatic text treatment
- Shader boot screen lockup
- Navigation, selected work, about, and contact sections
- Responsive desktop and mobile layouts
- Sitemap, robots, manifest, and JSON-LD metadata

Out of scope:

- Recreating the original private Three.js/WebGPU scene graph
- Backend services or live booking integrations beyond external links
- Copying proprietary source code from the target
