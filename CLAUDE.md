# Working rules for virtualfrontdesk.com (Webflow + Figma + Bunny)

Joe set these rules. They apply to every session and every new page.

## Publishing
- Joe publishes. Never publish the Webflow site or CMS items.

## New pages: built for PageSpeed Insights, mobile first (rule added 19 Dec 2026)
Every new page is built with a PageSpeed Insights score in mind, **mobile first**. Use the practices proven on /ai-receptionist, /video-reception, /visitor-management, /solutions/healthcare and the homepage. The full record is in `production/perf/CHANGELOG.md` and `production/perf/speed-plan-2026-12-05.md`.

### Assets
- **Serve every asset through Bunny** (`https://cdn.virtualfrontdesk.com/`) as an optimized file. Don't upload page images to Webflow Assets.
  - Images go in `optimized/`. OG images go in `open graph images/`.
  - Never overwrite a file. Check for a 404 before uploading, use a new filename (`-v2`), and verify the sha256 through the CDN afterwards.
  - Show images and videos side by side and get Joe's OK before swapping them, unless Joe asked for the full pipeline.
- **Images:**
  - WebP (keep alpha where needed), no larger than about 2× the largest display size.
  - Responsive `srcset`/`sizes` for large images, for example 480/640/800/951w at q78.
- **Logos and icons:** use image files (svgo-optimised SVG or WebP) and `loading="lazy"` below the fold. **No large inline SVGs.**
  - On the homepage, 147 inline SVGs made the HTML 1 MB and pushed LCP late.
- **Videos:**
  - H.264 MP4, compressed (CRF 23–26).
  - Set `preload="metadata"` and start playback on scroll (IntersectionObserver).
  - Hidden or desktop-only video gets `<source media="(min-width: 992px)">`, so phones don't download it.
  - Never leave an empty `poster`.

### Loading order
- **The hero (LCP) image:**
  - Eager, with `fetchpriority="high"`.
  - Preloaded in the page head, with a `media` query when phone and desktop use different images, and an `imagesrcset` that matches the img exactly.
  - Small and found early in the HTML.
- Everything below the fold is lazy, including the CTA and footer images.
- Reserve space for media (width/height or aspect-ratio) to keep **CLS at 0**.
- Check which element is the phone LCP. A new hero image can become the LCP and lower the score. On the homepage, round 3 took it from 92 to 68.

### Mobile hero (rule added 25 Dec 2026, Joe/Jeff)
- On phones (≤767 px) the hero's main CTA is always full width.

### Fonts and scripts
- Self-hosted Manrope woff2 with `font-display: swap`. Preloads for Manrope 500/700 already exist site-wide. Don't add Google Fonts.
- No new render-blocking scripts.
  - Third-party tags go through Google Tag Manager, which loads on the first interaction.
  - Crisp is delayed.
  - The CookieYes banner stays first (legal).
- No duplicate libraries.
- Keep custom code minimal; use native Webflow first.

### Checks before handing a page to Joe
1. Webflow audits through the MCP:
   - `performance_audits_tool > audit_site_performance`: render-blocking scripts, Google Tag Manager, duplicate libraries.
   - `audit_tools`: `audit_accessibility` and `audit_page_settings` (meta title, description, schema) for the new page, and `audit_invalid_styles`.
2. Local Lighthouse / Playwright check at Pixel 7, 820 px and 1440 px: page weight, LCP element, CLS. These audits don't measure speed.
3. After Joe publishes, Joe runs PageSpeed Insights (mobile and desktop) and Claude reads the report.

## Compare every Webflow build with Figma (rule added 19 Dec 2026)
- After every Webflow build or change, screenshot each changed section (Pixel 7 and 1440 px) and put it next to its Figma frame **before** reporting to Joe.
- Check section by section: layout and alignment, copy, chips and tags, colors (card and image backgrounds match), button width, heading width and line breaks, image aspect ratio and cropping, spacing.
- Only build sections that exist in the Figma frame. Where Figma reuses a section from another live page (e.g. /ai-receptionist), copy that page's structure and classes; don't invent a new layout.
- Fix every difference first, then hand over. List anything that could not be matched, marked ⚠.

## Webflow structure
- The cookie banner stays first (legal). The Custom Code component is the first element on a page.
- Don't change global styles. Use combo classes or new classes.
- Never state unverified Webflow behaviour as fact; mark it ⚠.

## Native Webflow first; the Designer must never look broken (rule added 25 Dec 2026)
- Build with native Webflow elements, components and classes wherever possible. Custom code is OK only where native can't do it.
- When custom code is used, the Designer must still show every element **styled and readable**. Jeff reviews in the Designer and won't approve raw, unstyled elements.
  - Put all visual styles in native classes (pseudo states and breakpoints included). The embed only holds live-page state CSS and the script. Embed CSS is not rendered in the Designer.
  - Content that is hidden or collapsed on the live page (accordions, "i" explanations, toggled panels) stays **open and visible in the Designer**, so it can be edited. The script or embed state CSS hides it on the live page only.

## Facts and copy
- Base claims on the help center, the knowledge base or the live site. Mark anything unverified with ⚠.

## Figma
- Never overwrite Joe's changes or frame titles. Only create new nodes or edit your own, unless Joe asks.
- Read the current state first, because Joe edits at the same time.

## Website log: read before, write after (rule added 19 Dec 2026)
- **Before starting any website task**, read `production/WEBSITE-LOG.md`. Its "Current state" section has the latest context.
- **After every change or finished task**, do two things:
  - Add a dated entry (UTC) at the top of its Log section, with a short summary: what changed, where (ids/URLs), and what is still open.
  - Update "Current state" so it stays true.
- Commit and push the log with the work.

## Documentation
- Document every change with the date and UTC time.
  - Integrations work goes in `production/integrations-page/CHANGELOG.md` (newest at the top).
  - Speed work goes in `production/perf/CHANGELOG.md`.
- Commit and push to the session's working branch.

## Privacy
- Joe's email is private. Never put it in external requests.
