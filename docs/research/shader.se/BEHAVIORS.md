# Shader.se Behavior Notes

Target: https://www.shader.se/

## Browser Capture

- Desktop reference: `docs/design-references/shader.se/desktop-full.png`
- Mobile reference: `docs/design-references/shader.se/mobile-full.png`
- Raw inspection data: `docs/research/shader.se/inspection.json`

## Observed Model

- The public page renders as a full-screen Three.js/WebGPU canvas.
- In headless Chromium, WebGPU falls back to WebGL2 and remains on the retro CRT boot/loading screen.
- Accessible HTML content is present in the DOM behind the canvas inside `#a11y-overlay`.
- The body uses `overflow-hidden`, a fixed `#scroll-container`, Lenis classes, and a full viewport canvas layer.
- Text content, navigation, portfolio list, and contact links were extracted from the accessible DOM.

## Visual Behaviors

- CRT boot screen: blue rounded monitor surface, black outer frame, noisy scanline overlay, chromatic red/cyan offsets, large italic serif `SHADER` wordmark, loading bar, copyright line.
- Navigation: fixed-feeling top navigation with Shader logo, section links, and `Book a call`.
- Hero and content: the original accessible content describes a hero, selected work carousel, about section, and contact section.
- Carousel: accessible DOM exposes previous/next controls and portfolio item labels. The clone presents the full selected-work set as project cards for stable static browsing.
- Hover states: clone cards lift slightly and brighten, matching the screen-like interactive affordance without recreating the original WebGL runtime.

## Responsive Notes

- Desktop reference is 1440px wide with a large centered boot lockup and broad rounded CRT frame.
- Mobile reference is 390px wide with the same boot elements stacked tighter in a tall rounded display.
- Clone switches from 3-column work cards to single-column content below 820px.
