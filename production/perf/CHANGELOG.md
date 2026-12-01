# VFD mobile performance — change log

Every change made to the Webflow site (67581630da28ae25cc79b080) and the Bunny storage zone
`website-images-and-video` during the mobile PageSpeed work. Newest first.
**Status** = whether it is live (published) or still waiting for the next Webflow publish.
**Rollback** says exactly how to undo it. Backups of every replaced code block are in this folder.

Nothing on Bunny was overwritten or deleted: all new files are in the new `optimized/` folder.

---

## Batch 4 — Dec 1 2026, evening · Status: NOT YET PUBLISHED

| # | Change | Where in Webflow | Scope | Before → After | Rollback |
|---|---|---|---|---|---|
| 4.1 | Video player styles no longer block the first paint | Component **Global / VideoPlayerV3 Script** → first Code Embed (`u-embed-css`) | Every page with a video player (home, /video-reception, /ai-receptionist) | `<link … video-js.css rel="stylesheet">` → same link with `media="print" onload="this.media='all'"` + a `<noscript>` fallback. The `<style>` block below it is unchanged. | Remove `media="print" onload="this.media='all'"` and the `<noscript>` line. |
| 4.2 | CTA background image loads on scroll | Component **• Section / CTA 2** → image `cta_2_img` | Every page using CTA 2 | added `loading="lazy"` (src/alt still bound to the component props) | Remove the `loading` attribute. |
| 4.3 | Footer badges load on scroll | Component **• Section / Footer** → images `footer_soc_badge` (SOC 2) and `footer_soc_badge cc_g2` (G2) | Every page | Image setting Loading: default → **Lazy** | Set Loading back to Auto/Eager. |
| 4.4 | Early connection to Bunny CDN | **Site settings → Custom code → Head**, new first lines | Every page | added `<link rel="preconnect" href="https://cdn.virtualfrontdesk.com">` | Delete the line. |
| 4.5 | Fonts used in the first screen (Manrope 500 and 700) start downloading immediately | Same place | Every page | added two `<link rel="preload" … as="font" crossorigin>` lines pointing at the Webflow-hosted Manrope 500/700 files | Delete the two lines. If the Manrope files are ever re-uploaded, these URLs must be updated. |
| 4.6 | Crisp chat loads after the visitor interacts (first scroll/tap/keypress) or 5 s after page load, instead of during page load | Same place, the `<!-- CrispChat -->` snippet | Every page | immediate load → delayed load. Crisp works the same once loaded. | Replace with the original snippet in `site-head-original.html`. |
| 4.7 | Hero image fetched as early as possible | **/ai-receptionist → Page settings → Custom code → Head** (was empty) | /ai-receptionist only | added `<link rel="preload" as="image" href="…ai-bubble.svg" fetchpriority="high">` | Empty the page head code. |

Backups: `site-head-original.html` (full site head code before 4.4–4.6).

Not changed on purpose: reCAPTCHA (client decision), CookieYes (must load first for consent), Google Tag Manager
and Ahrefs/FirstPromoter (tracking/attribution for ad traffic), Microsoft Clarity (Webflow app).

---

## Batch 3 — Dec 1 2026 · Status: LIVE (published, verified)

| # | Change | Where in Webflow / Bunny | Scope | Before → After | Rollback |
|---|---|---|---|---|---|
| 3.1 | AI Receptionist video compressed | Bunny: new file `optimized/virtual-front-desk-ai-receptionist.mp4` | — | 38.2 MB → 9.9 MB, same 1920×1080, H.264 (CRF 26), approved via side-by-side review | Original file untouched in Bunny root. |
| 3.2 | Page uses the compressed video | /ai-receptionist → **Global / VideoPlayerV3** instance → prop **Video URL** | /ai-receptionist | `…/Virtual%20Front%20Desk%20-%20AI%20Receptionist.mp4` → `…/optimized/virtual-front-desk-ai-receptionist.mp4` | Put the old URL back in the prop. |
| 3.3 | Video no longer pre-downloads fully | same instance → prop **Preload** | /ai-receptionist | `auto` → `metadata` | Set back to `auto`. |
| 3.4 | Autoplay videos start when scrolled into view (not on page load); player library loads with `defer` | Component **Global / VideoPlayerV3 Script** → second Code Embed (`u-embed-js`) | Every page with a video player | see diff below; click-to-play videos unchanged | Paste `videoplayer-script-original.html` back into the embed. |

3.4 diff: `<script src=…video.min.js>` → `<script defer src=…>`; player option `autoplay: 'muted'` → `autoplay: false`;
playback now started by an IntersectionObserver (200 px before the player enters the screen); `preload="auto"` lowered to
`metadata` for autoplay videos. Full before/after files: `videoplayer-script-original.html`, `videoplayer-script-new.html`.

---

## Batch 2 — Dec 1 2026 · Status: LIVE

| # | Change | Where | Scope | Before → After | Rollback |
|---|---|---|---|---|---|
| 2.1 | Self-hosted Manrope font | **Site settings → Fonts → Custom fonts**: Manrope 300/400/500/600/700 (woff2, latin + latin-ext, font-display: swap) uploaded by Claude | Every page | — | Delete the 5 custom fonts and re-add Manrope in Google Fonts. |
| 2.2 | Google Fonts Manrope removed (done by Joe) | Site settings → Fonts → Google Fonts | Every page | Google `webfont.js` loader (render-blocking) → gone | Re-add Manrope 300–700 under Google Fonts. |

Font files: `fonts/Manrope-300…700.woff2`.

---

## Batch 1 — Dec 1 2026 · Status: LIVE (published by Joe, verified)

| # | Change | Where | Scope | Before → After | Rollback |
|---|---|---|---|---|---|
| 1.1 | 15 images converted to WebP at original pixel size, approved via side-by-side review | Bunny: new folder `optimized/` (15 files) | — | 18.5 MB → 1.5 MB | Originals untouched in Bunny root. |
| 1.2 | 13 page images point to the WebP files | /ai-receptionist, image elements listed in `ai-receptionist-changes.md` | /ai-receptionist | `.png/.jpg` → `optimized/*.webp` | Original src values listed per element in `ai-receptionist-changes.md`. |
| 1.3 | ai.png / human.png → WebP + lazy | /ai-receptionist | /ai-receptionist | eager PNG → lazy WebP | same |
| 1.4 | 3 large section images lazy-loaded | /ai-receptionist (listen-understand-respond, from-conversation-to-action, your-front-desk-knowledge-2) | /ai-receptionist | eager → lazy | Remove `loading` attribute. |
| 1.5 | CTA background WebP on this page | /ai-receptionist → CTA 2 instance → prop **img_url** (page-only override) | /ai-receptionist | `cta-bg-virtual-front-desk.jpg` → `optimized/cta-bg-virtual-front-desk.webp` | Reset the prop override. |
| 1.6 | Hero image loads first | /ai-receptionist → hero Image `ai-bubble.svg` | /ai-receptionist | Loading lazy → **eager** + `fetchpriority="high"` | Set Loading back to Lazy, remove attribute. |

---

## Results so far (/ai-receptionist, PageSpeed mobile)

| | Before | After batch 1 | After batches 2–3 |
|---|---|---|---|
| Performance score | 71 | 56–70 | 77–88 |
| LCP | 6.1 s | 6.3–13.4 s | 3.6–5.2 s |
| FCP | 2.0 s | 2.0–4.2 s | 2.0 s |
| Phone download before scrolling | 14.4 MB | 0.8 MB | 0.8 MB |

Tested and not applied: converting the hero bubble SVG to WebP (would add 100–175 KB for ~50 ms less paint time).
