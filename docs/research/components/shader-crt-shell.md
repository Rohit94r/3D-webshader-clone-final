# Component Spec: Shader CRT Shell

## Source

- Target URL: https://www.shader.se/
- Screenshots:
  - `docs/design-references/shader.se/desktop-full.png`
  - `docs/design-references/shader.se/mobile-full.png`

## Extracted Tokens

- Font: `"STIX Two Text", "STIX Two Text Fallback"`
- Foreground: `rgb(252, 249, 243)`
- Outer background: `rgb(0, 0, 0)`
- Screen blue: approximated from screenshot as `#1710a8` / `#1b16b2`
- Border/loader cream: `#fcf9f3`
- Chromatic offsets: red `#ea3b34`, cyan `#3de5ff`

## Requirements

- Full-screen black page with a rounded blue CRT surface.
- Screen should use inset shadows and heavy radial falloff.
- Add scanlines and noise overlays above all content.
- Text should use serif italic uppercase for the Shader lockup.
- Boot screen must include the Shader mark, version text, segmented load bar, and copyright text.
- Mobile layout keeps the same boot composition but tightens spacing and loader size.
