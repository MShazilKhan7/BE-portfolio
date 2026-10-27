# Fatima Ahsan — Portfolio

A calm, editorial portfolio built with Next.js App Router, TypeScript, Tailwind CSS 4, and lightweight CSS motion. No backend or contact service is needed.

## Run locally

Requires Node.js 20.9 or later.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Production checks:

```sh
npm run lint
npm run typecheck
npm run build
```

The build produces a fully static `out/` directory. `npm start` is not used with static export; serve `out/` with any static web server.

## Edit content

### Research papers and projects

Edit `research` in `data/content.ts` to add entries to the Research section. Each typed entry supports `title`, `kind` (`Research paper` or `Research project`), `summary`, `tags`, and optional `authors`, `venue`, `year`, `paperUrl`, and `codeUrl`. Paper and code links appear only when populated. Both remote URLs and local PDFs (for example `/papers/my-paper.pdf`, saved under `public/papers/`) work.

One clearly labeled placeholder is included. Replace its text, fill in the known fields, and set `isPlaceholder: false` to turn it into a real entry; duplicate it to add more. Leave unknown metadata null. The sample “Adaptive Dual Control: Learning While Acting” is a research software project summarized from the repository’s `PYTHON/wizard/WIZARD_GUIDE.md`; no publication, authorship details, or performance results are asserted.

The Mitacs internship is listed as completed in September 2026. The palette uses muted blue and slate, with corresponding dark-mode colors; the favicon and social sharing images match.

All personal information, section titles, projects, links, education, skills, and metadata are in `data/content.ts`. Repeated entries are rendered from typed arrays; add or edit an entry there without changing component markup. Shared interface controls use their labels inside their components.

`components/ui/` contains shared cards, buttons, links, tags and copy-email controls. `components/sections/` contains page sections and project cards. `lib/seo.ts` derives Person structured data from the same content source.

### Experience logos

The experience entries use locally hosted logos in `public/logos/`, downloaded from the organizations’ official websites. Each entry’s `logo` object in `data/content.ts` contains its path, descriptive alt text, natural dimensions, and original asset URL for provenance. Add the same optional object to future experience entries. The shared `OrganizationLogo` component reserves space, lazy-loads images, preserves their aspect ratios, and uses a white backing in both themes to keep the original marks legible.

- UNB: https://www.unb.ca/webcomps/_css/unb_logo.png
- BERC: https://berc.pshealthpunjab.gov.pk/FrontAssets/images/logo.png
- Shalamar Hospital: https://shalamarhospital.org.pk/wp-content/uploads/2022/10/cropped-cropped-cropped-sh-logo-1-e1668507609747.png

### Optional assets

- **Headshot:** add `public/headshot.jpg`, set `headshot: '/headshot.jpg'`, and update `headshotAlt` in the data file. The responsive layout works without a portrait. The component uses Next Image with explicit dimensions; use a portrait near 360 × 440 pixels or larger. Local static images are unoptimized for static hosting; compress them before adding.
- **CV:** add `public/cv.pdf`, set `cvUrl: '/cv.pdf'`. The link is hidden until populated.
- **FYP award photo:** add `public/fyp-photo.jpg`, set `image: '/fyp-photo.jpg'` on the second achievement. The photo link is hidden when null.
- **Social image:** `public/og-image.svg` is the supplied source. A ready-to-share 1200 × 630 PNG is already used in social metadata; regenerate it if you change the design.

### Accent and themes

Edit the CSS custom properties at the top of `app/globals.css`. `--accent` controls links, highlights, and buttons; `--accent-soft` controls pale backgrounds. Set corresponding values under `.dark` and check AA contrast in both themes. Tailwind utilities are available alongside the semantic shared styles. Geist is self-hosted by `next/font` after build; initial font retrieval requires network access.

Every page visit starts in the white/light theme, regardless of operating-system preference or previously stored theme settings. Visitors can switch to dark mode for the current visit using the theme toggle. Motion respects reduced-motion settings. Navigation supports Escape on mobile, active sections, visible focus, and keyboard access. Email copy failure shows a manual-copy instruction.

Subtle entrances use one shared IntersectionObserver and run once per element with short opacity/transform animations. Content remains visible without JavaScript. Hover effects apply to mouse/trackpad devices, and native smooth scrolling accounts for the sticky header. Reduced-motion preferences disable entrances, transitions, and animated scrolling. No animation or scrolling library is loaded.

## Deploy

Set `siteUrl` in `data/content.ts` to the final domain before deploying so canonical social URLs and structured data match the host.

### Netlify

Connect the repository, set build command `npm run build`, publish directory `out`, and Node version 22. `netlify.toml` includes these defaults. This is a static export and needs no Next server plugin.

### Vercel

Import the private GitHub repository into your Vercel account and choose Next.js. `vercel.json` sets `npm ci` and `npm run build`; Vercel’s Next.js adapter detects the build output automatically. Keep repository visibility private; the production Vercel site can be public independently. Subsequent pushes to a connected production branch trigger deployments once the Vercel GitHub app has access to the repository.

Metadata defaults to the requested production address, `https://fatimaahsan.vercel.app`. Set `NEXT_PUBLIC_SITE_URL` to your full HTTPS origin if you need an explicit custom-domain override. Production build output is separate from the development cache.

## Verification

### Workflow diagrams and readability

All five project cards and the dual-control research entry include a horizontal, illustrated four-stage workflow. The original 1942 × 809 PNGs live in `public/workflows/`; lightweight JPEG copies (about 125–145 KB each) are used on the page. The full-size link opens the original PNG. Assets were generated with the built-in image-generation tool; the final prompt set is saved in `docs/workflow-image-prompts.json`.

Each entry’s `workflow.image` in `data/content.ts` sets `src`, `originalSrc`, `width`, and `height`. To replace a diagram, save the new PNG/JPEG in `public/workflows/` and update those fields. Keep `workflow.steps` and `loopLabel` synchronized with the artwork: these supply the accessible text equivalent. Entries without an image retain the HTML workflow fallback. The shared component uses Next Image with explicit dimensions and lazy loading; no diagram rendering library is needed.

The diagrams summarize the repositories’ implementation paths, not independent clinical validation. Their source paths are kept in `workflow.sources`: MDD uses the README and analysis notebook; Hemo Scan, BTD, Low Vision Audio Reader, and Color Blind Friendly Image Converter use their `app.py`; dual control uses `PYTHON/extensions/dual_control/main_outer_control_loop.py` and the wizard guide. In the converter, contrast enhancement and hue shift are alternative modes. Hemo Scan’s Grad-CAM and estimates describe the model pipeline, retaining the original prototype caveat.

Body text is 18px and project descriptions are 16px. Project and research cards are centered at up to 960px wide, with illustrations capped at 760px and compact padding to reduce their height. On mobile, the full-size link provides a closer look without distorting or cropping the diagrams. Metadata and decorative section labels remain smaller to preserve hierarchy.

Review at 360, 768, 1024, and 1440 px; check mobile menu, theme persistence, section navigation, mail links, clipboard, and print preview. Run Lighthouse against the production export (not dev mode). Scores vary by hosting and device; 95+ is the target, not a guaranteed audited result. No external media or analytics are loaded.

Project graphics are illustrative workflow summaries; the depicted scans, heatmaps, and charts are generated artwork, not clinical images or model output. Reported results and prototype limitations come from the supplied portfolio content.
