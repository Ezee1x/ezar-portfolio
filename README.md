# Ezar’s Workshop

Local portfolio redesign on `codex/ezars-workshop`. Plain HTML, CSS and JavaScript are retained; no framework migration, runtime packages, database or service is required. Nothing has been deployed.

## Local preview

Node 20+ is sufficient. No dependency installation is needed.

```sh
npm run build
npm run lint
npm test
npm run dev
```

Open http://127.0.0.1:4173. The server binds to the local machine only, serves static pages, and supports range requests for video seeking. `PORT=4174 npm run dev` uses another port. Rebuild after editing templates, project data or artwork; refresh the browser after changes.

## Editing

- `src/index.html`: homepage template.
- `content/projects.json`: ordered project inventory, categories, date, role, featured flag, media and section references. Only entries with `status: "published"` are built. Original video paths are retained in `originalVideos`.
- `content/case-studies/*.html`: preserved, editable project narratives and media.
- `content/drafts.json`: projects without enough verified source material; never published by the build.
- `style.css`: design tokens, responsive layout and component styles.
- `script.js`: filtering, circuit switch, reduced-motion-aware optional hero video, gallery controls and image enlargement.
- `scripts/sections.mjs`: reusable static components for text, full-width image/diagram, text-image pairs, grids, accessible horizontal carousels, specs and video. Existing pages use HTML source sections to preserve their distinct narratives.
- `illustrations/config.json`: preferred artwork paths and SVG fallbacks. See `ASSET_GUIDE.md`.
- `index.html`, `projects/*/index.html`, `sitemap.xml`, `illustrations/resolved.js`, `content/legacy-routes.js`: generated output, committed with source when ready.

### Additional case-study sections

A project can mix `{ "source": "content/case-studies/example.html" }` with typed sections:

```json
{
  "type": "text-image",
  "title": "Building the first prototype",
  "paragraphs": ["Your verified project description."],
  "image": {
    "src": "/static/example.webp",
    "alt": "A meaningful description",
    "width": 1600,
    "height": 1200,
    "caption": "Prototype, with context."
  }
}
```

Other types: `text` (`paragraphs`); `image` or `diagram` (image properties directly); `gallery` or `carousel` (`images`); `specifications` (`items` with `label`/`value`); `video` (`src`, `poster`, `caption`). Optional project-level `technicalSpecifications` and `externalLinks` (`label`/`url`) are rendered when populated. Keep galleries concise; carousels also support touch scrolling, keyboard scrolling, and previous/next buttons. Visible, native video controls are always retained.

## Preservation and hosting

The original checkout had uncommitted QoreSites work in `index.html`, plus untracked styles, scripts, assets and hosting configuration. That content was included in the migration. Original images, videos, `qoresites.css`, `qoresites.js`, `mediaqueries.css`, `CNAME`, `_config.yml`, `.gitignore`, and the ignored `QoreSites-Codex/` package remain intact. Old stylesheet/script files are no longer loaded. A pre-redesign file backup is outside the repository at `/Users/ez/Documents/Codex/portfolio-backup-before-workshop/`.

Existing `#qoresites` and `#modal-project-*` links redirect to dedicated pages. `#projects`, `#about` and `#contact` still work. Direct project URLs are real static directories, so GitHub Pages does not need a client router or catch-all rewrite. The domain in `CNAME` is unchanged.

## Review before deployment

1. Review the local preview, project wording, original historical claims and final artwork.
2. Supply the missing résumé/links, dates and any additional project materials listed in `ASSET_GUIDE.md`.
3. Run build, lint and test after edits. Review the Git diff, including the pre-existing QoreSites changes; commit the intended files on the redesign branch.
4. Only after explicit approval, merge/push to the existing publishing branch and verify GitHub Pages settings, direct project links and the custom domain. No publishing command has been run.

The development server is local-only. Automated checks cover static output, local references, headings, metadata and required project media. Browser checks cover responsive widths, filters, keyboard circuit control and QoreSites dialog focus. Video captions/transcripts were not supplied; add accurate WebVTT captions if any project video contains speech. Existing content claims are preserved rather than newly substantiated.
