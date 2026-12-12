## Interactive workshop update

The hero now embeds `illustrations/workshop-hero.svg` directly through `scripts/build.mjs`. Edit that SVG to preserve the panel interaction and local sketch variants. The former hero WebP/video overrides no longer control this interactive hero. Other illustration replacements still work as documented below.

The paper edge, shade and robot wire have three hand-authored path variants each. CSS cycles them at approximately 4.5–5.6 frames/second. Structural paths remain fixed. The solar button toggles one class; CSS runs the cells, clipped amber cone and twelve cube edges over 1.385 seconds, then holds. No interaction timers are used. Offscreen/background and user pause stop idle animation; reduced motion uses stable frame zero and immediate on/off rendering.

# Ezar’s Workshop — illustration guide

The site works today with original SVG placeholders. No final artwork is required to use the portfolio.

## Replacing artwork

1. Export your artwork from your iPad using the exact names below.
2. Put it in `illustrations/` at the repository root, alongside the SVG placeholders.
3. Run `npm run build`, then refresh the preview. No component edits are needed.
4. Keep the SVG files: the build uses them automatically whenever an optional WebP is absent.

The shared configuration is `illustrations/config.json`. Paths are relative to the website root. `illustrations/resolved.js` is generated; do not edit it. The static site resolves optional files during the build, avoiding requests for missing images. To use a different filename or SVG instead, change the preferred path in the configuration and rebuild.

| Exact final filename | Suggested canvas | Background | Target size | Use |
| --- | --- | --- | --- | --- |
| `workshop-hero.webp` | 2200 × 1020 px | Transparent | < 450 KB | Main workbench; keep the composition inside the canvas |
| `workshop-hero.mp4` | 1280 × 594 px | Warm paper #F8F6F0 | < 3 MB | Optional 6–12 second muted loop |
| `workshop-poster.webp` | 2200 × 1020 px | Same as video | < 350 KB | Static video poster; hero image is the fallback |
| `logo.webp` | 224 × 224 px | Transparent | < 25 KB | Navigation monogram |
| `scroll-arrow.webp` | 120 × 192 px | Transparent | < 15 KB | Scroll hint |
| `circuit-off.webp` | 1040 × 620 px | Transparent | < 100 KB | Contact circuit, open state |
| `circuit-on.webp` | 1040 × 620 px | Transparent | < 100 KB | Same drawing with the bulb illuminated |
| `caliper.webp` | 720 × 240 px | Transparent | < 50 KB | Gallery closing illustration |
| `circuit-board.webp` | 480 × 360 px | Transparent | < 50 KB | About-section sketch |

Optional decorative vocabulary, supplied as SVGs but not required in the initial layout: `project-annotations.svg`, `robot.svg`, and `solar-panel.svg`. If you want raster alternatives, export `project-annotations.webp` (720 × 320), `robot.webp` (540 × 480), and `solar-panel.webp` (480 × 420), all transparent and under 60 KB. Add them where desired; they are deliberately not loaded without a placement.

Navigation underlines use `nav-underline.svg` (120 × 8 viewBox). Keep this as vector artwork for crisp thin lines. An optional `nav-underline.webp` export should be 480 × 32 px, transparent and under 10 KB; update the one background-image path in `style.css` if choosing raster instead.

## Circuit alignment

Use the included `circuit-off.svg` as your tracing/layout reference. Both states must have identical geometry. The switch wire endpoints are at (208,145) and (278,145) in a 520 × 310 logical canvas. Leave the movable switch lever out of the artwork: HTML/CSS draws it and supplies the accessible button. The bulb center is approximately (376,110). This keeps the live button aligned on mobile and desktop.

## Optional hero video

Set `heroVideo.enabled` to `true` in `illustrations/config.json` and rebuild after adding the MP4. It plays muted, looping and inline, with a visible pause/play control. Reduced-motion users receive the static illustration. Playback failure returns to the static image. An absent video is ignored at build time. Use H.264 MP4 with fast-start metadata; the illustration must also be understandable without motion.

## Photography and project media

Original files remain in `static/`. Optimized WebP copies and fast-start H.264 video copies are in `static/optimized/`; the pages use these for playback. QoreSites screenshots retain their original WebP resolution so map labels remain readable. Full original video links are preserved.

For new projects, supply descriptive alt text and captions. Use landscape images at roughly 1600 px wide for case studies, and approximately 680 px thumbnails. Use `object-fit: contain` for technical drawings and interface screenshots to avoid cropping evidence. Keep native image dimensions in case-study markup.

## Missing content

- No résumé file or verified résumé/GitHub profile URL is present. Add those only once supplied.
- Dates are not supplied for the solar light, continued lamp, or radiator projects; no dates were invented.
- FTC 2026 and the continued solar lamp have video overviews but no substantial process narrative. The pages preserve what exists.
- `content/drafts.json` records PeakShift, Boyce Technologies, Jukbox, Phone Attendance Pressure Sensor, Smart Highlighter Pen, and interior/industrial design work. `static/PSensor.PNG` exists, but its supporting project description is missing. None of these drafts is displayed publicly.
- All final iPad illustrations are optional refinements. The site does not present missing artwork as broken images.
