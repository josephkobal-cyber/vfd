# VFD mobile performance — change log

Every change made to the Webflow site (67581630da28ae25cc79b080) and the Bunny storage zone
`website-images-and-video` during the mobile PageSpeed work.

**Times:** CET (GMT+1, the time zone of the PageSpeed reports) with UTC in brackets.
Exact = recorded by the system (Bunny file timestamp, Webflow record, PageSpeed capture time).
≈ = reconstructed from the git commit made right after the change (accurate to a few minutes).

Nothing on Bunny was overwritten or deleted: all new files are in the new `optimized/` folder.
Backups of every replaced code block are in this folder.

## 28 Dec 2026 20:05 UTC: **Webflow + Bunny** — homepage marquee: 3 new client logos
- `logo-customer-fix-auto.svg` 3.0 KB, `logo-customer-ulb.svg` 5.7 KB, `logo-customer-london-borough-of-harrow.webp` 6.9 KB (2× of 164×40; the traced SVG was 70 KB). Lazy `<img>` with width/height like the rest, so CLS stays 0. Each file is used in both marquee rows from the same URL.

## 28 Dec 2026 19:40 UTC: **Webflow + Bunny** — client carousel logos now WebP
- The 3 new logos switched from SVG (3.1 / 5.8 / 70.5 KB) to lossless WebP, 680×379: 2.2 / 4.0 / 9.3 KB. Bunny `optimized/*.webp`, also imported into Webflow Assets for the card's image prop.
- Equal-height cards come from CSS grid on the slider mask (combo class); no script added.

## 28 Dec 2026 19:05 UTC: **Webflow + Bunny** — 3 client carousel logos (/pricing + homepage)
- Panel SVGs on Bunny `optimized/`: client-logo-fix-auto.svg (3.1 KB), client-logo-ulb.svg (5.8 KB), client-logo-london-borough-of-harrow.svg (70.5 KB, ~28 KB gzipped). Same files in Webflow Assets because the card's Image prop needs a Webflow asset.
- Below the fold, inside the existing lazy slider; no new scripts. Harrow is the heaviest (traced crest); the 16 existing logos go up to 124 KB (Palo Alto).

## 21 Dec 2026 20:20 UTC: **Webflow** — /video-reception Teams Displays image

- Page `6ae05237…c900`, img `427703c2-…d442` now uses Bunny `optimized/ms-teams-display-v2.webp` with the new alt (no width/height, which distort it at 1440). Not published.

## 21 Dec 2026 20:16 UTC: **Webflow + Bunny** — Teams Displays card image (Teams page + homepage)

- New file on Bunny `optimized/ms-teams-display-v2.webp` (1242×644, WebP q92, 46.9 KB), exported at 2× from Figma `4307:6580`: ThinkSmart View with the "Welcome to Acme Inc." screen. 404-checked, PUT 201, sha256 verified through the CDN; nothing overwritten.
- Teams page img `427703c2-…d442` and homepage img `f8b0cef9-…1cd5` now use it, with a new alt. Width/height 1242×644 only on the Teams page; on the homepage they distorted the image at 1440 (no height auto there), so they were removed. Not published.

## Timeline — Tuesday 1 December 2026

| Time CET (UTC) | Who | Event | Status |
|---|---|---|---|
| 19:27:10 (18:27:10) exact | Claude | Bunny: test upload `optimized/virtual-front-desk-ai-real-time-voice-listening.webp`, verified byte-identical on CDN | done |
| 19:27:18–19:27:25 (18:27:18–18:27:25) exact | Claude | Bunny: remaining 14 approved WebP images uploaded to `optimized/` | done |
| 19:28 (18:28) exact | Joe | PageSpeed baseline, /ai-receptionist mobile: **71**, LCP 6.1 s | — |
| ≈19:30 (≈18:30) | Claude | Webflow /ai-receptionist: 14 image src → WebP, lazy loading on 5 images, CTA 2 img_url override, hero bubble eager + fetchpriority high (changes 1.2–1.6) | live |
| ≈19:40 (≈18:40) | Joe | **Publish #1** (image changes) | — |
| 19:43:52 (18:43:52) exact | Claude | Webflow custom font uploaded: Manrope 400 | live |
| 19:44:49 (18:44:49) exact | Claude | Webflow custom fonts uploaded: Manrope 300, 500, 600, 700 | live |
| 19:44 / ≈19:48 / 19:50 (18:44 / ≈18:48 / 18:50) exact | Joe | PageSpeed after images: 60 / 56 / 69 | — |
| ≈19:50 (≈18:50) | Joe | Google Fonts Manrope removed in Site settings → Fonts, **Publish #2** | — |
| ≈19:53 (≈18:53) | Claude | Verified live: no Google font loader, Manrope served from Webflow | — |
| 19:55:22 (18:55:22) exact | Claude | Bunny: `optimized/virtual-front-desk-ai-receptionist.mp4` uploaded (9.9 MB, approved "Smaller" version) | done |
| ≈19:56 (≈18:56) | Claude | Webflow /ai-receptionist video: Video URL → compressed file, Preload auto → metadata (3.2, 3.3) | live |
| ≈20:01 (≈19:01) | Claude | Webflow component Global / VideoPlayerV3 Script: start-on-scroll + deferred library (3.4) | live |
| ≈20:15 (≈19:15) | Joe | **Publish #3** (video changes) | — |
| ≈20:20 (≈19:20) | Claude | Verified live: new video file, script identical to tested version, video plays only when scrolled to | — |
| 20:23 (19:23) exact | Joe | PageSpeed: **88**, LCP 3.6 s | — |
| 20:26:25 (19:26:25) exact | Joe | **Publish #4** (Webflow record). Includes the hero headline change to "AI Receptionist for Your Lobby" (not made by Claude) | — |
| 20:26 (19:26) exact | Joe | PageSpeed: **77**, LCP 5.2 s | — |
| ≈20:30 (≈19:30) | Claude | Batch 4 started: video player CSS non-blocking (4.1), CTA 2 image lazy (4.2), footer badges lazy (4.3) | live |
| ≈20:32 (≈19:32) | Claude | Site head code: preconnect Bunny (4.4), preload Manrope 500/700 (4.5), Crisp delayed (4.6); page head: preload hero image (4.7). Last Webflow edit recorded 20:35:01 (19:35:01) | live |
| 20:36:55 (19:36:55) exact | Joe | **Publish #5** (batch 4), Webflow record | — |
| 20:37:16 (19:37:16) exact | Claude | Verified live: all 7 batch-4 changes present; font preload URLs match the stylesheet | — |
| 20:39 / 20:41 (19:39 / 19:41) exact | Joe | PageSpeed after batch 4: 78 / **89** (FCP 1.8 s, LCP 3.3 s, TBT 160 ms) | — |
| ≈20:50 (≈19:50) | Claude | Local Lighthouse with all third-party hosts reachable (3 runs): LCP element confirmed = hero `ai-bubble.svg` (not the cookie banner) | — |
| 20:50 (19:50) | Claude | Batch 5: video player library now loads only when a player comes within 200 px of the screen (5.1) | not published |

---

## Batch 5 — changed 20:50 CET (19:50 UTC) · Status: NOT YET PUBLISHED

| # | Change | Where in Webflow | Scope | Before → After | Rollback |
|---|---|---|---|---|---|
| 5.1 | Video player library (video.js, ~200 KB) is downloaded only when a player comes within 200 px of the screen, then the players are set up as before | Component **Global / VideoPlayerV3 Script** → second Code Embed (`u-embed-js`) | Every page with a video player | `<script defer src=…video.min.js>` on every load → loaded on demand by an IntersectionObserver; init code moved into `vfdInitPlayers()` | Paste `videoplayer-script-new.html` (batch 3 version) or `videoplayer-script-original.html` (pre-project) back into the embed. New version: `videoplayer-script-v3.html`. |

Tested before applying (live pages with the new script swapped in, Pixel 7 + desktop 1440 px):
/ai-receptionist, / (2 players) and /video-reception: library not requested on load; each video starts when scrolled to; no new errors.

### Findings logged for later (nothing changed)
- **Google Analytics is installed twice — CONFIRMED 21:06 CET (20:06 UTC):**
  1. Webflow's Google Analytics integration (Site settings → Apps & Integrations) serves Google's tag (gtag.js) for
     **G-L5SHC589JH** (+ linked Google Ads AW-812663321) from the site's own domain, path `/nvhc9u4gx…`, **211 KB** transferred.
  2. Google Tag Manager **GTM-57W9VM3** (≈170 KB transferred, 515 KB unpacked) contains its own Google tag for the same
     **G-L5SHC589JH**, plus 8 GA4 event tags, 3 Google Ads conversion tags and 3 Bing UET tags.
  - Effect on speed: not render-blocking, but its 211 KB downloads at the same time as the LCP image (hero bubble) and its code
    runs on the main thread, adding to the LCP render delay.
  - Effect on data: the same GA4 property configured twice usually sends two page_view events per page load (inflated visits,
    distorted bounce/conversion data). Not verified in GA4 itself (no access).
  - How to confirm: GA4 Realtime/DebugView or Google Tag Assistant → load a page once → count page_view events.
  - Recommended fix (Jeff's decision, tracking): keep GTM, turn off the Google Analytics integration in Webflow Apps & Integrations.
    Nothing changed by Claude.
- **/video-reception video is HEVC (H.265) 10-bit** (`virtual-front-desk-video-reception.mp4`): Chrome without hardware
  support and Firefox cannot play it. It does not play in the test browser with the current live script either. To be
  re-encoded to H.264 (with side-by-side approval) in the /video-reception step.

---

## Batch 4 — changed ≈20:30–20:35 CET (≈19:30–19:35 UTC) · published 20:36:55 CET · Status: LIVE (verified 20:37 CET)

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

## Batch 3 — changed 19:55–≈20:01 CET (18:55–≈19:01 UTC) · published ≈20:15 CET · Status: LIVE (verified ≈20:20 CET)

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

## Batch 2 — fonts uploaded 19:43:52–19:44:49 CET (18:43:52–18:44:49 UTC) · Google font removed + published ≈19:50 CET · Status: LIVE

| # | Change | Where | Scope | Before → After | Rollback |
|---|---|---|---|---|---|
| 2.1 | Self-hosted Manrope font | **Site settings → Fonts → Custom fonts**: Manrope 300/400/500/600/700 (woff2, latin + latin-ext, font-display: swap) uploaded by Claude | Every page | — | Delete the 5 custom fonts and re-add Manrope in Google Fonts. |
| 2.2 | Google Fonts Manrope removed (done by Joe) | Site settings → Fonts → Google Fonts | Every page | Google `webfont.js` loader (render-blocking) → gone | Re-add Manrope 300–700 under Google Fonts. |

Font files: `fonts/Manrope-300…700.woff2`.

---

## Batch 1 — Bunny upload 19:27 CET (18:27 UTC), Webflow changes ≈19:30 CET · published ≈19:40 CET · Status: LIVE (verified)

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

| | Before (19:28 CET) | After batch 1 (19:44–19:50 CET) | After batches 2–3 (20:23–20:26 CET) |
|---|---|---|---|
| Performance score | 71 | 56–70 | 77–88 |
| LCP | 6.1 s | 6.3–13.4 s | 3.6–5.2 s |
| FCP | 2.0 s | 2.0–4.2 s | 2.0 s |
| Phone download before scrolling | 14.4 MB | 0.8 MB | 0.8 MB |

Tested and not applied: converting the hero bubble SVG to WebP (would add 100–175 KB for ~50 ms less paint time).

---

# /video-reception (page 6ae052371d91b879288ec900)

## Analysis — 21:12 CET (20:12 UTC), Tuesday 1 December 2026 · nothing changed yet
Phone (Pixel 7), first screen, all third-party hosts reachable: **25.5 MB in 44 requests**. Phone LCP element: `video-reception-mobile-image.png` (Webflow asset, 0.94 MB, loading=lazy).
- `Hero-video-2.mp4` 17.7 MB (1080×1920, 14 Mbps, 10 s, with sound track): desktop hero, hidden below 992 px but still downloaded on phones. Shown at most 333×591 px (262×466 on the homepage, which uses the same file).
- `neat-frame.png` 3.3 MB (2422×4880): desktop device frame, shown at most 378×762 px, hidden below 992 px but `loading="eager"` so phones download it.
- `virtual-front-desk-video-reception.mp4` 1.46 MB: **HEVC 10-bit** (Chrome without hardware support and Firefox cannot play it). Shown up to 1344×756.
- 21 Bunny images 14.0 MB in total.

## Prepared for review — 21:12 CET · not uploaded
Review page: https://claude.ai/artifact/LeQqUyeENFmpJBgZx3seoj
- 21 images → WebP, 14.0 MB → 1.04 MB. Same pixel size, except neat-frame 2422×4880 → 800×1612 (2.1× its largest display size).
- Hero-video-2: 720×1280 H.264, no sound track — CRF 23 2.7 MB (recommended) / CRF 26 1.8 MB.
- Reception video: 1920×1080 H.264 — CRF 23 0.79 MB / CRF 26 0.55 MB (recommended).

## Baseline — PageSpeed mobile, 21:54 CET (20:54 UTC) exact, Joe
Report: https://pagespeed.web.dev/analysis/https-www-virtualfrontdesk-com-video-reception/yj8330hasgo9lv6klrjdvz?form_factor=mobile
**48** · FCP 2.2 s · LCP 10.0 s · TBT 410 ms · **CLS 0.241** · SI 4.5 s · page weight 26.3 MB.
Note: site-wide batches 1–4 were already live; batch 5 (video library on demand) not yet published.

## Batch 6 — /video-reception · changed 21:13–22:08 CET (20:13–21:08 UTC) · published ≈22:09 CET together with batch 5 · Status: LIVE (verified 22:09–22:12 CET)

| Time CET (UTC) | # | Change | Where | Before (rollback) → After |
|---|---|---|---|---|
| 21:13:36 (20:13:36) exact | 6.1 | 21 approved WebP images uploaded, each verified byte-identical on the CDN, no existing file overwritten | Bunny `optimized/` | — |
| 21:13:45 (20:13:45) exact | 6.2 | Approved videos uploaded: `hero-video-2-720.mp4` (CRF 23, 2.7 MB) and `virtual-front-desk-video-reception.mp4` (H.264 CRF 26, 0.55 MB) | Bunny `optimized/` | — |
| ≈21:20 (≈20:20) | 6.3 | New prop **Media** (default `all`) on component **Global / Video / Native**, bound to the `<source media>` attribute. Default keeps every other page unchanged. | Component b140420f… | source attrs: src(prop Src), type → src(prop Src), type, media(prop Media). Rollback: remove the media attribute and the Media prop. |
| ≈21:21 (≈20:21) | 6.4 | Hero video: compressed file, and only loaded on screens ≥992 px (it is hidden below that) | /video-reception → Global / Video / Native instance → Src, Media | `Hero-video-2.mp4` → `optimized/hero-video-2-720.mp4`; Media `all` → `(min-width: 992px)` |
| ≈21:21 (≈20:21) | 6.5 | Section video: H.264 version that plays in every browser; preload lowered | VideoPlayerV3 instance (ID home_ai_vid) → Video URL, Preload | `virtual-front-desk-video-reception.mp4` (HEVC) → `optimized/virtual-front-desk-video-reception.mp4`; Preload auto → metadata |
| ≈21:21 (≈20:21) | 6.6 | CTA background WebP (page-only override) | CTA 2 instance → img_url | component default `cta-bg-virtual-front-desk.jpg` → `optimized/cta-bg-virtual-front-desk.webp` |
| ≈21:22 (≈20:22) | 6.7 | Desktop device frame: WebP (800 px) + lazy so phones skip it | hero `img` neat-frame | `neat-frame.png`, eager → `optimized/neat-frame.webp`, lazy |
| ≈21:22 (≈20:22) | 6.8 | 20 section images → WebP (all were already lazy) | DOM images listed in `vr-element-map.txt` | `<name>.jpg/.png` → `optimized/<name>.webp` (ai.png → existing `optimized/ai.webp`) |
| ≈21:25 (≈20:25) | 6.9 | Phone hero image (LCP below 992 px) gets high fetch priority | Image `mobile-image` → attributes | none → `fetchpriority="high"` (loading stays lazy so desktops do not download it) |
| 22:08 (21:08) | 6.10 | Page head code: phone-only preload of the phone hero image; desktop-only preloads of the hero pattern (desktop LCP) and device frame; reserved space for the phone hero image | /video-reception → Page settings → Custom code → Head | (empty) → see `video-reception-head.html`. Rollback: empty it. |

Tested before applying 6.10's layout fix (live page with the CSS injected, hero image delayed 2 s): CLS 0.217–0.484 → **0** at 360, 412, 767, 820, 991 px;
final layout pixel-identical at all widths incl. 992 and 1440 px.

Not possible: Webflow reserves the image `sizes` attribute, so phones still download the 941 KB 762w variant of the phone hero image where the
161 KB 500w variant would be sharp enough (needs a style-width change in the Designer, or a WebP replacement of that Webflow asset — follow-up).

### /ai-receptionist practices applied to /video-reception
| Practice | /video-reception |
|---|---|
| Images → WebP at original pixel size, reviewed side by side | ✅ 21 images (frame resized to 2× display size, reviewed) |
| Videos compressed, reviewed side by side | ✅ hero 17.7 → 2.7 MB; section video HEVC → H.264 0.55 MB |
| Below-the-fold images lazy | ✅ all; device frame now lazy too |
| Main image (LCP) fetched early with high priority | ✅ phone: preload (≤991 px) + fetchpriority; desktop: preload (≥992 px) |
| Hidden media not downloaded on phones | ✅ hero video via `<source media>`; frame + pattern lazy |
| Video player: preload metadata, start on scroll, library on demand | ✅ via shared component (batch 3 live, batch 5 pending publish) |
| Self-hosted fonts, font preloads, Bunny preconnect, delayed Crisp, lazy CTA/footer images, non-blocking player CSS | ✅ site-wide (batches 2 and 4, live) |
| New on this page: layout shift fix | ✅ reserved space for the phone hero image |

### Verified live — 22:09:39 CET (21:09:39 UTC) and following tests
- Batch 5 player script byte-identical on /ai-receptionist and /video-reception; /video-reception head code present exactly; 0 old Bunny image links left.
- Hero video source: `optimized/hero-video-2-720.mp4` with `media="(min-width: 992px)"`. Homepage hero videos unchanged (`media="all"`, still playing).
- Phone (Pixel 7): first screen 2.49 MB (was 25.5 MB), hero video not loaded, CLS 0, LCP = phone hero image at 0.74 s (unthrottled); section video now plays (H.264).
- Tablet 820 px: 2.41 MB, CLS 0, section video plays. Desktop 1440 px: 5.18 MB, hero video plays from the 720p file, CLS 0.002, LCP = hero pattern.

## /video-reception after batches 5+6 — PageSpeed mobile, 22:09 CET (21:09 UTC) exact, Joe
Report: https://pagespeed.web.dev/analysis/https-www-virtualfrontdesk-com-video-reception/4tgf2osur09ke36jmmx03y?form_factor=mobile

| | Before (21:54 CET) | After (22:09 CET) |
|---|---|---|
| Performance | 48 | **64** |
| FCP | 2.2 s | 2.2 s |
| LCP | 10.0 s | 9.0 s |
| TBT | 410 ms | 340 ms |
| CLS | 0.241 | **0** |
| Speed Index | 4.5 s | 3.6 s |
| Page weight | 26.3 MB | **2.9 MB** |

Remaining, from the report:
- LCP element = phone hero image `video-reception-mobile-image.png` (Webflow asset, 919 KiB; est. saving 892 KiB). Prepared as WebP: 941 KB → 89 KB,
  same 762×1168, alpha kept, SSIM 0.983 (q90). Added to the review page at 22:15 CET — awaiting approval. Not uploaded.
- Render-blocking Google Font **JetBrains Mono** (~750 ms) loaded by the /video-reception page Code Embed (`<link … fonts.googleapis.com/css2?family=JetBrains+Mono…>`);
  used only by the 3 hero pills, which are visible on desktop only. Also referenced on /visitor-management. Proposed: self-host like Manrope.
- Render-blocking also: CookieYes (900 ms, keep), Webflow site CSS (needed), Clarity (730 ms, Webflow app), reCAPTCHA (750 ms, client decision).

## Batch 7 — /video-reception · changed 22:23–22:26 CET (21:23–21:26 UTC) · published ≈22:27 CET · Status: LIVE (verified 22:27:55 CET)
Approved by Joe 22:20 CET (phone hero image side-by-side + self-hosting JetBrains Mono).

| Time CET (UTC) | # | Change | Where | Before (rollback) → After |
|---|---|---|---|---|
| 22:23:34 (21:23:34) exact | 7.1 | WebP of the phone hero image uploaded as a **new** Webflow asset (89 KB, 762×1168, byte-identical) | Webflow Assets: `6b0f3ad6bd031b78e47efc86_video-reception-mobile-image.webp` | original PNG asset `6aeba83823b9df2f15dc6b85` kept |
| ≈22:24 (≈21:24) | 7.2 | Phone hero image uses the WebP | Image `mobile-image` (35123bef…) → asset | asset 6aeba838… (PNG 941 KB, srcset 500w/762w) → 6b0f3ad6… (WebP 89 KB, single file) |
| ≈22:24 (≈21:24) | 7.3 | Page head preload updated to the WebP (must match the img) | /video-reception page head | PNG imagesrcset → WebP href (see `video-reception-head.html`) |
| 22:25:04 (21:25:04) exact | 7.4 | JetBrains Mono 400 + 500 uploaded as Webflow custom fonts (woff2, latin+latin-ext, swap, ~24 KB each) | Site settings → Fonts | — (files in `fonts/`) |
| 22:26 (21:26) | 7.5 | Render-blocking Google Fonts `<link>` for JetBrains Mono removed from the page style embed; all CSS unchanged | /video-reception Code Embed c42d8879… | backup `video-reception-embed-original.html` → `video-reception-embed-new.html` |

Note: /visitor-management also loads JetBrains Mono from Google; it now can use the self-hosted font too (to do in that page's step).

### Batch 7 verified live — 22:27:55 CET (21:27:55 UTC)
- No request to fonts.googleapis.com; page style embed byte-identical to `video-reception-embed-new.html`; head code exact.
- Phone hero image served as the 89 KB WebP (`6b0f3ad6…webp`), lazy + fetchpriority high; it is the phone LCP element.
- Phone (Pixel 7): first screen **1.64 MB** (2.49 MB before batch 7, 25.5 MB originally), CLS 0, JetBrains Mono not downloaded (pills hidden).
- Desktop 1440 px: pills render in self-hosted JetBrains Mono (500), CLS 0.002, LCP = hero pattern.

## /video-reception after batch 7 — PageSpeed mobile, 22:28 CET (21:28 UTC) exact, Joe (single run, right after publish)
Report: https://pagespeed.web.dev/analysis/https-www-virtualfrontdesk-com-video-reception/ofoktuh2er6z3sjf0tpccx?form_factor=mobile
63 · FCP 2.6 s · LCP 12.1 s · TBT 180 ms · CLS 0 · SI 6.3 s. Render-blocking now only Webflow CSS, Clarity, CookieYes, reCAPTCHA (JetBrains gone).
LCP breakdown: load delay 140 ms, load 240 ms (WebP), **render delay 1,940 ms** → lazy loading on the LCP image.

| Time CET (UTC) | # | Change | Where | Before → After | Status |
|---|---|---|---|---|---|
| ≈22:31 (≈21:31) | 7.6 | Phone hero image loads eagerly (now only 89 KB, so desktops downloading it unused costs little) | /video-reception Image `mobile-image` → Loading | lazy → eager (fetchpriority high kept) | not published |

---

# /solutions/healthcare (page 67bb54078fcfad38a50c0df2)

## Analysis — ≈22:35 CET (≈21:35 UTC) · nothing changed
Phone (Pixel 7) first screen: **12.0 MB in 56 requests**. Phone LCP = hero card `virtual-front-desk-healthcare-solution.jpg` (2.17 MB, 1724 px, shown 354–541 px, eager).
Tablet/desktop LCP = `solutions-bg-virtual-front-desk.svg` (eager). No Google fonts, no videos.
Almost all 26 Bunny images load eagerly (no loading attribute). CLS: 0.037 phone, 0.038 tablet, 0.092 desktop — hero `card_img_wrap` (image without reserved size).

## Prepared for review — 22:34 CET (21:34 UTC) · not uploaded
Review page: https://claude.ai/artifact/FtqXUmauQokD61dGNsJvAo
26 images → WebP, 11.02 MB → 1.60 MB, SSIM 0.968–0.997. 15 keep their pixel size; 11 that were >2.5× their largest display are reduced
to ~2.1× (healthcare-solution 1724→1200, six healthcare-* cards 1247→900, five industry cards →1000).

## Baseline — PageSpeed mobile, 22:31 CET (21:31 UTC) exact, Joe
Report: https://pagespeed.web.dev/analysis/https-www-virtualfrontdesk-com-solutions-healthcare/o4ljo9z50q2c4g7f4t3xu2?form_factor=mobile
**70** · FCP 1.9 s · **LCP 19.5 s** · TBT 210 ms · CLS 0.038 · SI 2.5 s · "Improve image delivery" est. 5,089 KiB. LCP element = hero photo (jpg, no fetchpriority).

## Batch 8 — /solutions/healthcare (+ shared components) · changed 23:13–23:19 CET (22:13–22:19 UTC) · Status: NOT YET PUBLISHED
Images approved by Joe ≈23:10 CET.

| Time CET (UTC) | # | Change | Where | Scope | Before (rollback) → After |
|---|---|---|---|---|---|
| 23:13:10 (22:13:10) exact | 8.1 | 26 approved WebP images uploaded, each verified byte-identical, no overwrite | Bunny `optimized/` | — | — |
| ≈23:16 (≈22:16) | 8.2 | Hero photo → WebP (1200 px), eager, fetchpriority high | page img 4d21ec6a…a719 | /solutions/healthcare | `virtual-front-desk-healthcare-solution.jpg` (no loading attr) → `optimized/…healthcare-solution.webp` |
| ≈23:16 (≈22:16) | 8.3 | 6 "Healthcare Solution" card images → WebP (900 px) + lazy | page imgs (staff-issues, forms, payments, id-screenshots, printing-documents-min, virtual-assistance) | /solutions/healthcare | `healthcare-*.jpg` eager → `optimized/healthcare-*.webp` lazy |
| ≈23:16 (≈22:16) | 8.4 | 10 images in **Features Section** → WebP + lazy | component 2192f926… (all-features + 9 feature cards) | **every page using Features Section** | `<name>.jpg/.png` → `optimized/<name>.webp` (`mobile%20application.jpg` → `mobile-application.webp`) |
| ≈23:16 (≈22:16) | 8.5 | 8 industry cards in **Section / Solutions by industry** → WebP (1000 px where oversized) + lazy; hidden healthcare card: lazy only | component 3abcb23e… | **every page using that section** | `<name>.jpg` → `optimized/<name>.webp`; `healthcare-virtual-front-desk.jpg` unchanged (not in review) |
| ≈23:16 (≈22:16) | 8.6 | CTA background → WebP (page override) | CTA 2 instance → img_url | /solutions/healthcare | `healthcare-call-to-action-virtual-front-desk.jpg` → `optimized/…call-to-action….webp` |
| 23:19 (22:19) | 8.7 | Reserve hero photo space (layout jump fix) | page head code (og:url meta kept) | /solutions/healthcare | `<meta og:url>` only → + `<style>.industry_hero_image_wrap_wrap .card_image{width:100%;aspect-ratio:1724/1936;height:auto}</style>` |

8.7 tested before applying (live page, CSS injected, photo delayed 2 s): CLS 0.035–0.143 → 0–0.007 at 360/412/767/820/991/1280/1440/1920 px; final layout identical at all widths.
Also pending publish: 7.6 (/video-reception phone hero eager).
Practices applied: WebP + review ✅ · lazy below the fold ✅ · LCP image eager + high priority ✅ · no layout jump ✅ · site-wide fonts/preloads/Crisp/CTA/footer/player ✅ (already live) · no Google fonts or video on this page.

### Batch 8 (+7.6) published ≈23:20 CET · verified live 23:20:27 CET (22:20:27 UTC)
- /solutions/healthcare: 26 optimized images, 0 old Bunny images; hero eager + fetchpriority high; head style present; CTA WebP.
- /video-reception: phone hero image now eager (no loading attr) + fetchpriority high.
- Phone first screen 2.20 MB (was 12.0 MB), CLS 0; tablet 2.26 MB, CLS 0.013; desktop 3.13 MB, CLS 0. No broken images.
- Industry slider (Webflow slider): card images are lazy and load as each slide comes into view (checked by clicking through all 8 slides on a phone).

## /solutions/healthcare after — PageSpeed mobile, 23:20 CET (22:20 UTC) exact, Joe
Report: https://pagespeed.web.dev/analysis/https-www-virtualfrontdesk-com-solutions-healthcare/ct6v0nqc5phvc1iynb591m?form_factor=mobile
| | Before (22:31) | After (23:20) |
|---|---|---|
| Performance | 70 | 70 |
| FCP | 1.9 s | 1.8 s |
| LCP | 19.5 s | **11.9 s** |
| TBT | 210 ms | 150 ms |
| CLS | 0.038 | **0** |
| Speed Index | 2.5 s | 4.5 s |
| Image savings flagged | 5,089 KiB | 305 KiB |
LCP breakdown in the trace: load delay 260 ms, load 800 ms, render delay 350 ms (≈1.4 s); the simulated 11.9 s counts everything downloading alongside the hero on slow 4G.

## What limits the score now — local Lighthouse 12 mobile, 23:25 CET, live /solutions/healthcare, 2 runs each
| | Score | FCP | LCP | TBT | Downloaded |
|---|---|---|---|---|---|
| As live | 62 / 64 | 2.4 / 2.2 s | 4.4 / 4.2 s | 770 / 830 ms | 1,650 KB |
| Same page with reCAPTCHA, Google Analytics (gtag), Tag Manager, Clarity, Crisp, Ahrefs, FirstPromoter blocked | **88 / 81** | 2.1 / 2.4 s | 3.6 / 4.5 s | **50 / 70 ms** | 912 KB |
Largest downloads competing with the hero photo in the first 1.5 s: reCAPTCHA 353 KB, Google Analytics gtag (Webflow integration, duplicate) 212 KB, hero photo 171 KB, Tag Manager 170 KB.
Conclusion: the remaining ~20 points are third-party scripts outside the agreed scope (client decisions), not images.

---
# Batch 9 — /visitor-management (started 2026-12-01)

## Baseline — PageSpeed mobile, 23:31 CET (22:31 UTC) exact, Joe
Report: https://pagespeed.web.dev/analysis/https-www-virtualfrontdesk-com-visitor-management/woni0cju7q7po23hluk1l3?form_factor=mobile
Performance 92 · FCP 2.2 s · LCP 2.2 s · TBT 240 ms · CLS 0 · Speed Index 2.2 s.
Render-blocking flagged: Webflow CSS, Clarity, CookieYes, JetBrains Mono from Google Fonts (≈750 ms), reCAPTCHA.

## Analysis — ≈23:00–23:35 CET (≈22:00–22:35 UTC), nothing changed
- Phone first screen downloads 5.3 MB. The LCP element on phones is the hero VIDEO vfd-sign-in-flow-safari.mp4 (3.12 MB, 1012×1388, 27.6 s, H.264 CRF 20). On tablet/desktop it is the background-pattern SVG.
- CLS bug found (not visible in PSI's run, reproduced locally on a slow connection): the November embed rule `:is(#vm-hero, #vm-page .hero_wrap) :is([data-vm='hero-visual'], .industry_hero_image_wrap_wrap) :is(.hero_img_video, .g_native_video){…aspect-ratio:auto}` also matches the hero video and beats the video's own aspect-ratio rule, so the video box is 352×150 until the file loads, then jumps (CLS 0.225 on phones). Tested fix: `[data-vm="hero-visual"] video.g_native_video{aspect-ratio:1012/1388 !important;height:auto}`. Result: CLS 0 at 360/412/767/820/991/1280/1440/1920 px, final layout identical.
- The page embed still loads JetBrains Mono from Google Fonts (render-blocking); the font is already self-hosted site-wide since batch 6.
- 12 Bunny images on the page: 9 already have approved WebP versions in Bunny optimized/ (6 device photos, ms-teams-connected-reception, live-video-calls, remote-coverage). 3 are new.

## Review prepared — 23:40 CET (22:40 UTC) exact; nothing uploaded or changed
Review page: https://claude.ai/artifact/LHmTisTTwNwizW2ZhoBR53
| File | Original | Candidate | Similarity | Notes |
|---|---|---|---|---|
| sign-in flow-step-10.png | 443,631 B, 2564×1342 | sign-in-flow-step-10.webp 35,570 B | 0.997 | q90; shown up to 1344 px, same pixel size |
| virtual-front-desk-api-card-1.png | 50,070 B | 24,060 B | 1.000 | lossless (q90 scored 0.985; text card) |
| virtual-front-desk-api-card-2.png | 71,847 B | 34,408 B | 1.000 | lossless (q90 scored 0.982) |
| Hero video vfd-sign-in-flow-safari.mp4 | 3,116,642 B, CRF 20 | CRF 24: 2,205,794 B / CRF 28: 1,573,047 B | 0.990–0.998 / 0.984–0.997 | from transparent master over #090909, 1012×1388, no audio, +faststart |
| Hero poster (new) | first frame | vfd-sign-in-flow-poster.webp 86,026 B | 0.973 | q90, lets phones paint the LCP before the video starts |
Rollback: none needed yet (no change made).

## Images approved by Joe — 23:42 CET (22:42 UTC) ≈
"images approved" (the 3 new images + poster; hero video option not yet chosen).

## Bunny upload — 23:41 CET (22:41:36 UTC) exact
Uploaded to website-images-and-video/optimized/ (each checked 404 first, nothing overwritten; each re-downloaded from cdn.virtualfrontdesk.com and byte-identical):
sign-in-flow-step-10.webp 35,570 B · virtual-front-desk-api-card-1.webp 24,060 B · virtual-front-desk-api-card-2.webp 34,408 B · vfd-sign-in-flow-poster.webp 86,026 B (poster not used on the site yet).
Originals on Bunny untouched.

## Webflow: 12 image src swapped on /visitor-management — 23:44 CET (22:44 UTC) exact; NOT published (Joe publishes)
Page 6aecf3b97b601a8155f14bc5, DOM img elements, only the src attribute changed (alt, width, height, loading=lazy unchanged; verified by re-reading all 12).
3 new WebP + 9 WebP already approved/used on /video-reception and /ai-receptionist (6 device images, ms-teams-connected-reception, live-video-calls, remote-coverage).
Full element map with rollback values: vm-element-map.txt. Rollback = set each src back to the "original src" column.
Bytes for these 12 images: 2,624,627 B → 333,912 B (−87%).
Hero video, CLS fix and JetBrains link: not changed yet.

## Hero video option chosen by Joe — ≈23:46 CET (≈22:46 UTC)
"lets go with smaller" → CRF 28, 1,573,047 B (was 3,116,642 B, −50%).

## Bunny upload (video) — 23:46 CET (22:46:37 UTC) exact
optimized/vfd-sign-in-flow-safari.mp4 1,573,047 B (404 checked first; re-downloaded from CDN byte-identical; video/mp4, accept-ranges bytes). Copy kept in repo: production/hero-video/vfd-sign-in-flow-safari-crf28.mp4. Original vfd-sign-in-flow-safari.mp4 on Bunny untouched.

## Local test before applying — ≈23:50 CET (≈22:50 UTC)
Live page vs. a copy with all 4 changes below, media delayed 1.5 s to expose shifts (Playwright, Chromium):
| Width | CLS before → after | LCP element / time before → after | Video box |
|---|---|---|---|
| 412 px phone | 0.217 → **0** | video 2,580 ms → poster 1,792 ms | 352×483 both |
| 820 px tablet | 0.012 → **0** | background SVG 816 → 728 ms | 289×396 both |
| 1440 px desktop | 0 → 0 | background SVG 852 → 856 ms | 460×631 both |
JetBrains Mono still renders (self-hosted @font-face 400/500 in the site CSS); no request to fonts.googleapis.com after the change.

## Webflow changes on /visitor-management — 23:51 CET (22:51 UTC) exact; NOT published (Joe publishes)
1. Hero video <source> (5176a877-0f08-cf6d-cfce-7bc1f929386f) src → https://cdn.virtualfrontdesk.com/optimized/vfd-sign-in-flow-safari.mp4
   Rollback: https://cdn.virtualfrontdesk.com/vfd-sign-in-flow-safari.mp4
2. Hero <video> (6bf9e6a6-9055-26b7-9dab-c83f4fd0bd3d) new attribute poster="https://cdn.virtualfrontdesk.com/optimized/vfd-sign-in-flow-poster.webp". Rollback: remove the poster attribute. Original markup: visitor-management-video-original.html
3. Page head code: two lines added ABOVE the unchanged JSON-LD:
   <link rel="preload" as="image" media="(max-width: 767px)" href="…/optimized/vfd-sign-in-flow-poster.webp" fetchpriority="high">
   <style>[data-vm="hero-visual"] video.g_native_video{aspect-ratio:1012/1388 !important;height:auto}</style>
   Why: the embed rule ":is(…) :is(.hero_img_video, .g_native_video){aspect-ratio:auto}" also hits the video and wins over the video's own 1012/1388 rule, so the box was 352×150 until the file loaded. Rollback: delete the two lines (original head: visitor-management-head-original.html).
4. Hero style embed (HtmlEmbed 14635ff3-4785-7979-a6cd-212e8585f6bd): removed only the first line
   <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap" />
   (render-blocking ≈750 ms in PSI; font already self-hosted since batch 6). Rest of the embed unchanged. Rollback: visitor-management-embed-original.html.

## /visitor-management published by Joe — 23:51:29 CET (22:51:29 UTC) exact (Webflow lastPublished)

## /visitor-management live verification — ≈23:58 CET (≈22:58 UTC)
- Live HTML vs backups: hero embed identical to visitor-management-embed-original.html minus the Google Fonts line; JSON-LD identical to visitor-management-head-original.html; poster preload + CLS style present; video has poster and the optimized/ source; no fonts.googleapis.com request; all Bunny media from optimized/ (only the og:image PNG remains, not loaded by browsers).
- Live test (media delayed 1.5 s): CLS 0 at 412 / 820 / 1440 px; phone LCP = poster; hero video plays; 0 broken images. Phone first screen ≈3.2 MB (was 5.3 MB).

---
# Batch 10 — /ai-receptionist product video loads only when scrolled near (2026-12-01)

## Finding — ≈00:00–00:10 CET (≈23:00–23:10 UTC)
- Joe's PSI reports 6zn6hon22a3klfe2u7cqrj (23:41) and 6ijxe4jjk89e8ed6b5rauy list optimized/virtual-front-desk-ai-receptionist.mp4 at 9,632 KiB of an 11,049 / 11,311 KiB total.
- The video.js library (video.min.js) does not appear in those reports, so the player never started: the bytes come from the plain <video preload="metadata"> request overshooting on Google's fast connection.
- Real phone (Playwright, 412×823, no scroll): 0.2–0.4 MB of the video. Local Lighthouse 12 and 13.6: 50 KB. Not reproducible outside PSI, but consistent in both PSI runs.

## Local test — ≈00:15 CET (≈23:15 UTC)
Live page vs copy with preload="none" + reserved 16:9 box: video bytes before scrolling 0.21 MB → 0 (phone) / 0 → 0 (desktop); after scrolling near, video plays in both; video box 375×211 (phone) and 1344×756 (desktop) in both; CLS 0 in both. Without the 16:9 style, preload="none" gave CLS 0.036 (phone) / 0.17 (desktop), so the style is required.

## Webflow changes — 00:08 CET (23:08 UTC) exact; NOT published (Joe publishes)
1. /ai-receptionist, component instance "Global / VideoPlayerV3" (544f383f-e789-3c05-0b0c-c5dfec04ef8a), prop Preload: "metadata" → "none". This instance only; the component default and other pages unchanged. Rollback: set Preload back to "metadata".
2. /ai-receptionist page head: added after the existing hero preload
   <!-- Product video loads only when scrolled near (preload none): keep its 16:9 space reserved before it loads -->
   <style>video.video-js{height:auto;aspect-ratio:16/9}</style>
   Rollback: delete those two lines (original head = the single hero-image preload line).

## /ai-receptionist published by Joe — 2026-12-02 00:09:55 CET (2026-12-01 23:09:55 UTC) exact (Webflow lastPublished)

## /ai-receptionist live verification — ≈00:14 CET 2 Dec (≈23:14 UTC 1 Dec)
- Live markup: <video … preload="none" …> and the 16:9 style present.
- Playwright: video bytes before scrolling 0 MB (phone 412 px and desktop 1440 px); plays after scrolling near; box 375×211 / 1344×756; CLS 0.
- Lighthouse 13.6.0 mobile (same major version as PSI): total 1,213 KiB, no .mp4 request at all, CLS 0 (score 63 in this environment; PSI score to be taken by Joe).
- Note: the earlier theory that PSI's full-page screenshot started the player was NOT confirmed; the PSI reports show video.js never loaded, so the cause was the preload="metadata" request.

## PSI after batches 9–10 — 2 Dec, Joe (screenshots, links not yet shared)
- /ai-receptionist (after the preload change, published 00:09:55): 79, 82, 82 → median 82. CLS 0.
- /visitor-management (after batch 9, published 23:51:29): 00:21 → 69 (FCP 2.1 s, LCP 11.6 s, TBT 230 ms, CLS 0, SI 2.5 s); 00:23 → 75 (FCP 2.0 s, LCP 6.4 s, TBT 80 ms, CLS 0, SI 3.2 s).
  Compare: before any change, Jeff's run 69 / LCP 4.7 s, our baseline 92 / LCP 2.2 s. LCP is worse in both post-change runs → treated as a regression from batch 9 until proven otherwise.
- Local Lighthouse 13.6 (≈00:30 CET): LCP element = hero video (poster) in all variants; real observed LCP 0.46–1.7 s. Local simulated LCP ≈5 s for every variant (as live / no poster / poster + video started after load), so the local environment does not reproduce PSI's 6.4–11.6 s. PSI report links needed to read PSI's own LCP breakdown before changing anything.

## /visitor-management: poster removed (test) — 2 Dec 00:33 CET (23:33 UTC) exact; NOT published (Joe publishes)
Joe: "lets remove the poster image and see".
1. Hero <video> (6bf9e6a6-9055-26b7-9dab-c83f4fd0bd3d): poster attribute removed (verified: attributes now autoplay, playsinline, muted, style, loop, alt).
2. Page head: removed the line <link rel="preload" as="image" media="(max-width: 767px)" href="…/optimized/vfd-sign-in-flow-poster.webp" fetchpriority="high">. Kept the CLS style line and the JSON-LD unchanged.
Still in place: optimized video (1.6 MB), CLS fix, Google Fonts link removed, 12 WebP images.
Poster file stays on Bunny (optimized/vfd-sign-in-flow-poster.webp) in case it is re-added. Rollback (= state published 23:51:29): re-add poster attribute and the preload line.

## /visitor-management poster removal published by Joe — 2 Dec 00:33:49 CET (1 Dec 23:33:49 UTC) exact
Live check ≈00:40 CET: no poster attribute and no poster preload; CLS style present; JSON-LD unchanged; no Google Fonts request; CLS 0 at 412/820/1440 px; video plays; 0 broken images; phone first screen ≈3.1 MB.
PSI (Joe, screenshots): 00:34 → 88 (FCP 2.8 s, LCP 2.8 s, TBT 110 ms, CLS 0, SI 4.3 s); next run → 95.
Conclusion: the poster made the hero video PSI's LCP element and pushed the simulated LCP to 6.4–11.6 s; without it the page is at 88–95. Poster stays off (file kept on Bunny).

## Documentation wrap-up — 3 Dec 2026
- evidence/README.md §6: third-party script audit (what each tool is, who adds it, size and phone processor time, render-blocking ones, consent check to do).
- evidence/README.md §7: Webflow feasibility of each proposal, incl. the optional custom captcha (Cloudflare Worker + free mail service, ~1–2 days).
- jeff-summary-2026-12-01.md: final message for Jeff (findings, Envoy benchmark, evidence with cookie banner kept, 5 decisions for the weekly). Not yet sent; two form pages not yet named.
No site changes in this step.

---
# Batch 11 — scripts (5 Dec 2026), Jeff: "do whatever you think will improve loading speed"
## Joe in Webflow settings, published ≈ before 22:30 CET (verified live)
- Google tag ID G-L5SHC589JH cleared (Webflow's Analytics copy /nvhc9u4gx… gone from all pages; GTM still sends GA + Ads).
- Microsoft Clarity Webflow app removed (render-blocking loader gone; Clarity in GTM, project m4qebrr57i, remains).
- reCAPTCHA validation off, keys cleared (api.js gone from all pages). Cloudflare Turnstile bot blocking on (loads challenges.cloudflare.com only on /contact-us, the form page).
- Leftover: invisible (0×0) reCAPTCHA element still in the /contact-us form — harmless, delete when convenient.
Lighthouse 13 after this publish (mobile): TBT still 890–1,330 ms on the 4 ad pages (GTM + its tags); AI page weight 1.35 → 0.99 MB.

## Site head code — 22:15 CET (21:15 UTC) exact; NOT published (Joe publishes)
Backup of the previous block: site-head-2026-12-05-before-gtm-delay.html. Changes:
1. Added <link rel="preconnect" href="https://cdn-cookieyes.com"> (banner still loads first, synchronously).
2. Crisp: removed the 5 s-after-load timer; loads on first scroll/tap/key/mouse move only.
3. Google Tag Manager: loads on first scroll/tap/key/mouse move (dataLayer created immediately; earlier pushes are queued). noscript iframe in footer unchanged.
Local test (Lighthouse 13, copies of live pages, 2 runs each): /ai-receptionist score 56 → 73–74, TBT 930–1,060 → 110–220 ms, weight 1.13 → 0.67 MB; /visitor-management 46–50 → 65–68, TBT 830–1,110 → 120–280 ms.
Functional test: nothing from GTM/Crisp before interaction; after one mouse move GTM, GA collect, Google Ads (viewthroughconversion, ccm), OpenAI pixel events, Mixpanel, G2 and Crisp all load; a dataLayer event pushed before GTM started was processed.
Trade-off (accepted per Jeff's go-ahead): visits with zero interaction are not recorded by GTM tools.
Rollback: paste the backup file back into Site settings → Custom code → Head and publish.

## Hardened first-interaction loader — 5 Dec ≈22:45 CET, site head (NOT published at the time of writing)
Chrome fires a synthetic mousemove on layout changes in phone emulation (observed: GTM started at 1.2 s with no interaction on /visitor-management 412 px). New helper vfdOnFirstInteraction ignores mousemove without movement and scroll at position 0; GTM and Crisp use it. Tested: phone + desktop with no action → nothing loads; tap / scroll / real mouse move → GTM + Crisp load immediately.

## PSI after the GTM change (Joe, 5 Dec ~22:21–22:56 CET)
- /ai-receptionist: 88 and 87 (FCP 1.8 s, LCP 3.8–3.9 s, TBT 0 ms, CLS 0, SI 1.8 s). Before batch 11: 80 (TBT 310 ms).
- /video-reception: 86 (FCP 2.0, LCP 3.9, TBT 10 ms, CLS 0, SI 2.0).
- /solutions/healthcare: 82 (FCP 1.8, LCP 4.6, TBT 0, CLS 0, SI 3.2); LCP = hero card image 170 KB (load 860 ms).
- Field (real users, origin, 28 days): LCP 3.1 s, CLS 0.01 → "Failed" until new data accumulates.
Remaining LCP blockers on every page: Webflow CSS (~1.05 s, platform) + CookieYes script (~0.75 s, legal, stays first).

## Small tweaks investigated (5 Dec ~23:00–23:40 CET)
- "Duplicate" video-js.css: not a duplicate — the 2nd link is inside <noscript>. No change.
- Generic lazy-image hold script: tested and REJECTED (healthcare slider images failed to load, 6–8 hidden images never loaded, CLS rose to 0.09).
- Width/height on lazy images: ~90 elements across shared components lack them; adding them is only safe where CSS height is auto — parked (risk of distorted images for ~1 point).
- Candidates prepared for review (review-2026-12-05/): healthcare hero q82 1200 px 97,590 B (live 174,614 B, SSIM 0.962 vs live); video-reception poster WebP q82 54,144 B (live JPG 82,797 B, SSIM 0.977; q90 WebP was 82,880 B = no gain). Not uploaded — waiting for Joe's approval.

## Image swaps approved by Joe ("images are good go ahead") — 5 Dec 2026
- 23:06:47 CET Bunny upload (404 checked, CDN byte-identical): optimized/virtual-front-desk-healthcare-solution-q82.webp 97,590 B; optimized/virtual-front-desk-video-reception-poster.webp 54,144 B. Originals untouched.
- 23:09 CET Webflow (NOT published):
  - /solutions/healthcare hero img (4d21ec6a-a007-3d09-2d16-45be3a41a719) src → …/optimized/virtual-front-desk-healthcare-solution-q82.webp (eager + fetchpriority high unchanged). Rollback: …/optimized/virtual-front-desk-healthcare-solution.webp
  - /video-reception VideoPlayerV3 (168ee060-02a1-44a9-70f5-b55c8f66ce42) prop Poster URL → …/optimized/virtual-front-desk-video-reception-poster.webp. Rollback: https://cdn.prod.website-files.com/67581630da28ae25cc79b080/6ae0d6522af2e3d2f6669f26_virtual-front-desk-video-reception-poster.jpg
- The homepage uses a different file (virtual-front-desk-healthcare-solution.jpg) — left for the homepage topic.

## /solutions/healthcare PSI after the hero swap — 5 Dec 2026 (Joe)
- 23:11 CET run: 78 (FCP 2.4, LCP 4.6, TBT 20 ms, SI 4.7) — hero download 490 ms (was 860), but render delay 1,660 ms; FCP/SI swing = run variance.
- 23:12 CET run: **87** (FCP 1.8, LCP 3.8, TBT 0 ms, CLS 0, SI 1.8). Previous best before the swap: 82 (LCP 4.6).
Hero swap kept.
Current mobile lab results: /ai-receptionist 87–88, /solutions/healthcare 87 (78 outlier), /video-reception 86 (before poster swap), /visitor-management 88–95 (before batch 11).
- 23:13 CET run: 84 (FCP 1.8, LCP 4.3, TBT 0 ms, CLS 0, SI 2.0). Three runs after the swap: 78 / 87 / 84 → median 84 (single run before the swap: 82).
- 23:15 CET run: 85 (FCP 1.9, LCP 4.2, TBT 20 ms, CLS 0, SI 2.0). Four runs after the swap: 78 / 87 / 84 / 85 → median 84.5, typical 84–87.

## /visitor-management PSI after batch 11 — 5 Dec 2026 23:16 CET (Joe)
**96** (FCP 2.3 s, LCP 2.3 s, TBT 10 ms, CLS 0, SI 2.3 s) — first green result. LCP element is the H1 text (hero video without poster is no longer the LCP element), so main content = first paint.

## /visitor-management + /video-reception PSI — 5 Dec 2026 ~23:18–23:20 CET (Joe)
- /visitor-management: 96 (23:16) and 93 (23:18; three links were the same cached analysis). FCP=LCP 2.3–2.6 s (H1), TBT 0–10 ms, CLS 0. Green.
- /video-reception after poster swap: 85 (23:19; three links = one cached analysis) and 84 (23:20). FCP 2.0, LCP 4.2, TBT 10–20 ms, CLS 0, SI 2.0. (Before: 86 single run.)
## Mobile status end of 5 Dec (median of real runs)
/visitor-management 93–96 · /ai-receptionist 87–88 · /solutions/healthcare 84–85 · /video-reception 84–85. TBT ≈ 0 and CLS 0 everywhere. Remaining gap on the three image-hero pages = LCP 3.8–4.3 s (Webflow CSS/JS + CookieYes ahead of the hero image). Desktop not yet measured.

## /visitor-management hero video black in PSI filmstrip — explained (5 Dec ~23:30 CET)
PSI's HeadlessChromium does not play the H.264 hero video, so the video box stays empty (black) in the filmstrip and the H1 becomes PSI's LCP. In a normal browser (Playwright Chromium, 412 px phone, live page) the video plays from ~1 s (readyState 4, canPlayType mp4 "probably", currentTime 1.1 → 3.1 s). Screenshot: review-2026-12-05/vm-live-phone-video-playing.png. Note: for real visitors the video's first frame is the LCP element, so field LCP on this page depends on the video, not the H1.

## Features page (/features) — 6 Dec 2026 (Webflow, NOT published)
Full details: production/features-page/README.md
- ~22:05 CET Page CSS embed (14635ff3-…) replaced: copied VM CSS → trimmed hero CSS + features CSS (`features-embed.min.html`).
- ~22:06 CET Section 4d09743d-…: removed broken aria-labelledby, set aria-label "All features by category".
- ~22:07 CET Page head: hero video aspect-ratio style. Page footer: tab script (replaced later, see below).
- ~22:09 CET JSON-LD (WebPage + BreadcrumbList + SoftwareApplication + ItemList of 41 features) via page schema field; OG image = homepage OG image (existing file, nothing uploaded).
- ~22:12 CET Navbar v2 component (site-wide): hidden "All Features" item under Product (94e7e39f-…d87e) unhidden (class is-hidden removed) and linked to /features (was "/"). **Correction 7 Dec:** this item is the MOBILE menu list only (classes nav_dropdown_item is-mobile).
- 7 Dec ~00:15 CET Navbar v2 component, DESKTOP mega menu (Joe: "All Features" missing under API on desktop). The desktop Product panel is a separate structure built from "Nav / Mega link" component instances. A placeholder instance "All Features" (5dc53919-b0e5-edb6-9297-84dc89b4d9de, description "Explore every Virtual Front Desk capability") already sat after API with Show row = false and Link = "/". Set Show row = true and Link = page /features. Mobile checked on staging (iPhone 13, Playwright): "All Features" shows under API in the Product dropdown (staging published 6 Dec 22:45 UTC).
- 7 Dec ~00:24 CET Dedicated OG image for /features (from Joe, 1200×630 WebP, saved as PNG with the same pixels to match the other OG files; PNG is safer than WebP for LinkedIn previews). Uploaded to Bunny storage zone website-images-and-video, folder "open graph images", as open-graph-virtual-front-desk-features.png (272 KB). Checked first that the name did not exist (404), so nothing was overwritten; PUT 201; CDN 200 image/png. Page Open Graph image URL set to https://cdn.virtualfrontdesk.com/open%20graph%20images/open-graph-virtual-front-desk-features.png (was open-graph-homepage.png). JSON-LD WebPage.primaryImageOfPage updated to the same URL with width/height (features-schema.json re-applied).
- 7 Dec ~00:33 CET Speed check /features (Joe: PSI mobile 83 / SEO 69 on staging, 00:27). Local Lighthouse 12.6.1 mobile, same container, 3 runs each: staging /features 82/74/82 (median 82); staging /visitor-management 78/73/73 (median 73); production www /visitor-management 80/81/79 (median 80, SEO 100). Same hero, same LCP element (hero video, ~4 s render delay on both). So /features is not slower than VM; the gap to VM's PSI 96 is staging vs production. SEO 69 = staging robots.txt "Disallow: /" (is-crawlable fails on webflow.io only); production is SEO 100. PSI API quota exhausted, so no API runs. No change made. Next: PSI on www.virtualfrontdesk.com/features after Joe publishes.
- ~22:13 CET Footer component (site-wide): new link "All Features" → /features after API in the Product column (63495efc-7d52-504e-82e9-6d411561ea00).
- ~22:16 CET Tabs grid bug found in the Designer snapshot (Webflow .w-tabs clearfix pseudo-elements took the first grid cell) — fixed in CSS.
- ~22:20 CET Joe: the category menu should be anchor links with a sticky nav and scrolling content, not tabs. Rebuild:
  - New `[data-ft=layout]` (7398ae04-…) with `<nav>` + 6 anchor links and `[data-ft=content]` (ab745b23-…).
  - The 6 category blocks moved out of the tab panes into the content column (cards untouched, 41 verified), turned into `<section id=slug aria-labelledby=slug-title>`, H2s got ids.
  - Native Tabs element (b3c5736e-…80222, then empty) removed.
  - CSS rewritten for sticky nav + stacked categories (mobile: sticky swipeable chip row). Footer script replaced by scroll-spy (`features-footer.html`).
  - 22:30 CET Local replica test (Playwright, 1440 px + 390 px): sticky ok, scroll-spy ok, click → smooth scroll + highlight + hash ok, no horizontal overflow.
- ~22:45 CET Joe: the left categories don't stick; anchors must keep the category title visible.
  - Cause: the site-wide `.u-container` class has `overflow: hidden` (confirmed on live /visitor-management), which disables `position: sticky` inside it. My first replica test didn't include that class.
  - Fix (page CSS embed only): `#ft-browse > .u-container { overflow-x: clip; overflow-y: visible }`. Mobile anchor offset raised to navbar + 5.5rem.
  - Replica re-test with real conditions (u-container overflow hidden, fixed 65 px navbar, --nav--height 4rem): nav sticks at 104 px (desktop) / 64 px (mobile); after a click the H2 sits 39 px under the navbar (desktop) and 23 px under the sticky chip row (mobile).
  - Note: the Designer preview does not run page custom code, so click-scrolling there uses Webflow's default jump. Judge the click behaviour on staging.
- ~22:55 CET Joe: menu still scrolls with the content. Test with the real site CSS (live /visitor-management page, features section + current CSS + script injected, Playwright 1440 px and 390 px): the nav stays fixed at 104 px / 64 px while scrolling 200 → 2,400 px into the section; scroll-spy follows (screenshot scratchpad inject-1440.png). Only ancestor with non-visible overflow is the u-container, now clip/visible. Likely Joe's Designer view still had the earlier CSS (needs a reload), or the Designer canvas differs; check on webflow.io staging.

---
# Homepage (/) mobile speed — started 8 Dec 2026

Trigger: Jeff reported the homepage loads very poorly on mobile.

## Baseline — PageSpeed mobile, 8 Dec, report time 7:28 PM as shown in the report (time zone not shown), Joe
Report: https://pagespeed.web.dev/analysis/https-virtualfrontdesk-com/9vggw6c6bypk3pznlh025g?form_factor=mobile
- Lab: Performance 92, FCP 3.4 s, LCP 3.4 s, TBT 60 ms, CLS 0.025, **Speed Index 24.2 s**. Accessibility 92, Best Practices 100.
- Field (real users): Core Web Vitals **failed** (LCP 3 s).
- Flagged: render-blocking 1,010 ms; image delivery could save about 20,506 KiB; total payload 100,170 KiB; images without width/height; more than 4 preconnects; 33 KiB unused CSS.
- Local Lighthouse 12 mobile, 3 runs: 57 / 42 / 60. CLS reached 0.279 in one run. LCP element is a text `<p>`.

## Analysis — 8 Dec, finished before 19:40 UTC (20:40 CET) · nothing changed
- A phone with no interaction downloads **165.6 MB** (194.3 MB after scrolling the whole page). Breakdown:
  - Hero videos: 92.5 MB. Hero-video-1.mp4 is 75 MB (1080×1920, 36 Mbps, shown 115/170/310 px wide); Hero-video-2.mp4 is 17 MB. Phones download both.
  - 6 device videos: 24.2 MB (1920×1080 with a near-empty audio track, shown 360–425 px).
  - About 50 images: about 49 MB, all eager, served at 1,180–2,880 px but shown at 360–440 px.
- The VideoPlayerV3 videos (home_ai_vid 38.2 MB, home_intro_vid 83.5 MB) have `preload="auto"` and `poster=""`, but they did not download in the headless test.
- CookieYes is render-blocking but stays first (legal).

## Review prepared — 8 Dec ≈19:40 UTC (≈20:40 CET) · nothing uploaded or changed (time corrected)
Review page: https://claude.ai/artifact/RmcmZVvT1UGVGbpc4T3AvM

| Item | Live | Candidate | Similarity |
|---|---|---|---|
| Hero-video-1 (recommended) | 77,034,029 B | 720 px CRF 23, no audio, faststart: 11,494,799 B | 0.961 |
| Hero-video-1 options | | 720 px CRF 20: 18,508,775 B / 540 px CRF 23: 6,652,998 B | 0.972 / 0.950 |
| Hero-video-2 | 17,672,815 B | already on Bunny: optimized/hero-video-2-720.mp4, 2,749,586 B | 0.979 |
| device-video-hero (shown up to 1440 px) | 6,200,787 B | 1920 px CRF 26, no audio: 1,164,113 B (1280 px option 656,585 B, 0.980) | 0.988 |
| device-video-1…6 | 3.02 / 6.13 / 3.19 / 2.18 / 2.44 / 7.81 MB | 1280 px CRF 26, no audio: 172 / 488 / 372 / 377 / 368 / 476 KB | 0.992 / 0.973 / 0.990 / 0.992 / 0.995 / 0.988 |
| 43 new images → WebP q90 (at most 2× largest display size) | 40.4 MB | 2.43 MB | 0.939–0.998 (3 grainy solution photos < 0.96) |
| 10 images with approved WebP already in optimized/ | 12.1 MB | 1.05 MB | approved earlier |

- open-graph-homepage.png stays PNG (it's the social preview).
- Expected phone first view: 165.6 MB → about 22 MB.
- Not in this review: player videos (option 5) and small cleanups (option 6).

## Device videos round 2 — 8 Dec ≈19:45 UTC (≈20:45 CET) · nothing uploaded or changed (time corrected)
Joe: "you can even more compress the device videos without the sound". The round-1 candidates were already audio-free, so the picture is now compressed harder too: H.264 CRF 30, veryslow preset, no audio, faststart. Review page updated (version 2, same link).
| Video | Live | Round 1 | Round 2 | Similarity (at candidate size) |
|---|---|---|---|---|
| device-video-hero (shown up to 1440 px) | 6,200,787 B | 1,164,113 B (1920 px CRF 26) | 1920 px: 740,715 B | 0.982 |
| device-video-1 | 3,024,087 B | 171,539 B | 960 px: 82,619 B | 0.994 |
| device-video-2 | 6,132,213 B | 488,430 B | 960 px: 159,956 B | 0.975 |
| device-video-3 | 3,194,208 B | 372,210 B | 960 px: 143,371 B | 0.990 |
| device-video-4 | 2,178,876 B | 377,214 B | 960 px: 184,075 B | 0.993 |
| device-video-5 | 2,443,128 B | 368,259 B | 960 px: 148,689 B | 0.994 |
| device-video-6 | 7,812,674 B | 476,428 B | 960 px: 166,125 B | 0.988 |
Round-2 total: 31.0 MB → 1.63 MB. Other options tried: 960 px CRF 28 (≈1.1 MB in total), 1440 px CRF 30 for the hero (503,131 B, 0.980).
Expected phone first view, all options approved: 165.6 MB → about 20 MB.

## Approved by Joe — 8 Dec ≈19:46 UTC (≈20:46 CET)
"hero 720, devices and images approved, go ahead" (hero-video-1 720 px CRF 23; device videos round 2; the 43 new WebP images).

## Batch 10 — homepage changes · 8 Dec 19:47–20:40 UTC (20:47–21:40 CET) · Status: NOT YET PUBLISHED (Joe publishes)
Element map with every before/after value (rollback): `home-element-map-2026-12-08.txt`. Head code backup: `home-head-original-2026-12-08.html`, new: `home-head-new-2026-12-08.html`.

| Time UTC (CET) | # | Change | Where | Scope | Before (rollback) → After |
|---|---|---|---|---|---|
| 19:47:01–19:47:38 (20:47) exact | 10.1 | 51 approved files uploaded to Bunny `optimized/`: hero-video-1-720.mp4, 7 device videos, 43 WebP. 404 checked before each PUT (none existed, nothing overwritten); all PUT 201; every CDN copy sha256-identical to the local file | Bunny storage zone website-images-and-video | — | — |
| ≈20:05 (21:05) | 10.2 | 2 hero videos → optimized | Global / Video / Native instances e48bf4fa… (Hero-video-2), 4470dba7… (Hero-video-1), prop Src | homepage only (instance overrides) | `Hero-video-2.mp4` → `optimized/hero-video-2-720.mp4`; `Hero-video-1.mp4` → `optimized/hero-video-1-720.mp4` |
| ≈20:05 (21:05) | 10.3 | 7 device videos → optimized (no audio, CRF 30) | Global / Video / Native instances (see map), prop Src | homepage only | `virtual-front-desk-device-video-{hero,1…6}.mp4` → `optimized/` same names |
| ≈20:38 (21:38) | 10.4 | Reserved image space: `<style>` with aspect-ratio rules (by optimized src, `!important` because `.card_image.cc-small-radius` etc. set aspect-ratio:auto) appended after the existing code | Homepage → Page settings → Custom code → Head | homepage only | original head (backup file) → original + style block |
| ≈20:39 (21:39) | 10.5 | 51 images → `optimized/*.webp`; `loading="lazy"` on 49 (not on the 2 Neat Frame hero images, first screen) | 51 DOM img elements on the page (none in components) | homepage only | old Bunny PNG/JPG src, no loading attribute → see map |

Not changed:
- width/height attributes. Tested: the site CSS sets only width (or fixed boxes), so height attributes stretched 5–47 images per breakpoint. The aspect-ratio style (10.4) reserves the space instead.
- cta-bg and profiles images (inside components, not on the review list); the open-graph image.
- VideoPlayerV3 videos (option 5).
- Found in the Designer, not by me: a new img `virtual-front-desk-platform-features.png` (4.1 MB, element f6825fe7-4225-2c36-1f3d-bdf19fea9774) that is not on the live site yet. It will go live with the next publish. Left untouched, flagged to Joe.
- Uploaded but not used on the page: optimized/neat-frame-bot-virtual-front-desk.webp (the image is not on the homepage; harmless).

Pre-change test (live page with the same src swap + lazy + style injected by Playwright, phone/tablet/desktop):
- Final layout identical (only 1–3 px rounding).
- With image downloads held back, every lazy image keeps its final height (0 unreserved, was 31–33 per breakpoint).
- Images in hidden tabs/slides load when their tab/slide is shown (expected with lazy).
Script: `evidence/home-layout-test-2026-12-08.js`.

### Batch 10 — published by Joe ≈20:49 UTC · verified live 2026-12-08 ≈21:10 UTC

Live "Last Published: Tue Dec 08 2026 20:49:08 GMT". Playwright on https://www.virtualfrontdesk.com/ (cache-busted), 6 s after load, then a full scroll:

| Viewport | First screen | After full scroll | CLS (load / total) | Broken images | Videos playing |
|---|---|---|---|---|---|
| Phone (Pixel 7) | **18.0 MB** (was 165.6 MB) | **24.2 MB** (was 194.3 MB) | 0.000 / 0.019 | 0 | 11 / 11 |
| Tablet 820×1180 | 18.5 MB | 22.8 MB | 0.015 / 0.018 | 0 | 11 / 11 |
| Desktop 1440×900 | 19.1 MB | 23.7 MB | 0.000 / 0.002 | 0 | 11 / 11 |

- 51 images now come from `/optimized/` WebP. No 4xx or failed requests for site media (the only failures are analytics and ad pixels that this test sandbox blocks).
- Images still unloaded after scrolling are lazy images inside hidden tabs or slider slides plus the duplicate logo-marquee set. They load when shown, as expected.
- `platform-features.png` (4.1 MB, Designer only) is not in the live HTML.
- Biggest remaining first-screen items on phone: hero-video-1-720 11.0 MB, hero-video-2-720 2.6 MB, the Webflow-hosted "virtual-front-desk-ai-pro…" image 1.8 MB.
- **New finding:** the two VideoPlayerV3 instances (`home_ai_vid`, `home_intro_vid`) render `poster=""`. An empty poster makes the browser request the homepage URL itself as an image, which wastes about 1.1 MB per visit (two requests of 1,047 KB and 116 KB, seen in CDP with type Image and URL `/`). Fix it as part of option 5 by giving each one a real poster. Not changed yet; waiting on Joe.

### Round 3 — videos · review prepared 2026-12-08 ≈21:30 UTC · NOTHING CHANGED YET

Joe: "lets optimize the videos, but on mobile in the hero I would use a static image (I will prepare the image)".
Review page: https://claude.ai/artifact/L8RSArxdqTKmFmx1794MJb

- **Measured on phone (Pixel 7), first view 18.0 MB:**
  - hero-video-1-720 11.0 MB (shows at 115×205 px)
  - hero-video-2-720 2.6 MB (shows at 97×172 px)
  - `virtual-front-desk-ai-promo.png` 1.9 MB: a CSS background on `neat_card_6_col.cc-clear_display.cc_size` in the shared CSS. WebP q90 test = 143 KB. Not part of this round.
- **Hero video display size:** at most 310×550 CSS px at 1440 and 1920 wide, 216×384 at 1024, and 166×295 at 800.
- **Proposed changes:**
  1. Phone hero:
     - Set the **Global / Video / Native** Media prop to `(min-width: 768px)` on both hero video instances (it is `all` today), so phones download no hero video.
     - Add Joe's static image, shown at 767 px and below. The Neat Frame + video composition is hidden there.
     - Waits on Joe's image, and both go in together.
  2. **VideoPlayerV3 players** `home_ai_vid` and `home_intro_vid`:
     - Poster = each video's first frame as a 1600×900 WebP (106 KB / 71 KB). Fixes the `poster=""` re-download of the page.
     - Preload auto → none (same as /ai-receptionist).
     - AI video → the already-approved `optimized/virtual-front-desk-ai-receptionist.mp4`.
  3. **Product feature video:** 83.5 MB → 25.5 MB candidate (1080p30 H.264, audio kept, SSIM 0.975 over the full 2:48).
  4. **Hero video 1 on desktop, optional:**

     | Version | Size | SSIM at 720p |
     |---|---|---|
     | Live (CRF 23) | 11.5 MB | 0.956 |
     | CRF 26 | 7.65 MB | 0.941 |
     | CRF 28 | 5.5 MB | 0.925 |

     I suggest keeping the live version.
- **Estimate:** phone first view 18.0 → ≈4.5 MB.

### Round 3 — approved by Joe ≈22:05 UTC ("2 and 3 approved, keep hero live, 767 is fine") · Designer changes · NOT YET PUBLISHED

| Time (UTC) | # | Change | Where | Before → after | Rollback |
|---|---|---|---|---|---|
| 22:11:23–22:11:25 | 11.1 | Uploaded 3 files to Bunny `optimized/`. 404 checked first; CDN bytes identical (sha256). | Bunny | `virtual-front-desk-ai-receptionist-poster.webp` (106 KB), `virtual-front-desk-product-feature-video-poster.webp` (71 KB), `virtual-front-desk-product-feature-video.mp4` (25.5 MB) | Files are new; originals untouched |
| ≈22:14 | 11.2 | AI Receptionist player | Homepage · Global / VideoPlayerV3 `38499124-679f-2383-7ecf-b456e262d64d` (ID home_ai_vid) | Poster URL `""` → `…/optimized/virtual-front-desk-ai-receptionist-poster.webp`; Preload auto → none; Video URL `…/Virtual%20Front%20Desk%20-%20AI%20Receptionist.mp4` → `…/optimized/virtual-front-desk-ai-receptionist.mp4` | Poster `""`, Preload `auto`, old URL |
| ≈22:14 | 11.3 | Product Feature player | Homepage · Global / VideoPlayerV3 `8797c093-091d-8506-13a8-f39127152173` (ID home_intro_vid) | Poster `""` → `…/optimized/virtual-front-desk-product-feature-video-poster.webp`; Preload auto → none; Video URL `…/Virtual Front Desk - Product Feature Video_6.mp4` → `…/optimized/virtual-front-desk-product-feature-video.mp4` | Poster `""`, Preload `auto`, old URL |

- Hero video 1 stays as it is live (Joe).
- Not touched: a third VideoPlayerV3 instance in the Designer (`dbbf6ead-…`, `home_neat_video.webm`). It is not in the live HTML.

### Round 3 — mobile hero image (Joe's design, Figma `4014:22785`) · prepared ≈22:40 UTC · waiting for Joe's OK

- **Source:** Joe's export frame "homepage-mobile-hero" `4014:33404` (317×388, transparent).
  - Rendered at 3× (951×1164) through a temporary scaled clone, which was deleted straight after. Joe's frames were not changed.
- **Fade:** the bottom fade from Joe's design (Rectangle 12 gradient) is baked into the alpha channel: opaque to 45% of the height, then linear to transparent at 98%.
  - It works on any dark background, with no CSS mask needed.
- **Encode:** WebP q90 with alpha = 280 KB (PSNR 44.8 dB vs lossless).
- **Plan for Webflow:**
  - Video / Native Media prop `all` → `(min-width: 768px)` on both hero video instances.
    - Tested: no requests at 767 px and below, normal playback at 768 px and above (needs the site's viewport meta, which is present).
  - A new `<img class="hero_mobile_img">` after `.hero_image_wrap_wrap`.
  - Page head CSS: `@media (max-width:767px){.hero_image_wrap_wrap{display:none!important}.hero_mobile_img{display:block!important;width:77%;max-width:340px;height:auto;aspect-ratio:951/1164;order:-1;margin:0 auto 33px}}.hero_mobile_img{display:none}`.
- **Mock on the live page:** Pixel 7 and iPhone SE look like Joe's frame. Tablet at 820 px is unchanged.

### Round 3 — mobile hero image · approved by Joe ("go ahead") · Designer changes 22:24–22:35 UTC · NOT YET PUBLISHED

| Time (UTC) | # | Change | Where | Before → after | Rollback |
|---|---|---|---|---|---|
| 22:24:31 | 12.1 | Uploaded `optimized/homepage-mobile-hero.webp` (280 KB, 951×1164, alpha). 404 checked first; CDN bytes identical. | Bunny | new file | — |
| ≈22:27 | 12.2 | Hero videos load only at 768 px and up | Homepage · Global / Video / Native `e48bf4fa-fe07-1001-4333-81dda5314d0c` (hero-video-2) and `4470dba7-5337-4e0e-d926-11b91dd157e3` (hero-video-1) → prop **Media** | `all` → `(min-width: 768px)` | Set Media back to `all` |
| ≈22:29 | 12.3 | Phone hero image added | Homepage · new DOM `<picture data-hero-mobile="1">` `a8e5bdae-1e43-df1c-4ada-679a7c38b877`, directly after `.hero_image_wrap_wrap` `8a58ed92-…` | `<source media="(max-width: 767px)" srcset="…/optimized/homepage-mobile-hero.webp">` + `<img>` with a 1×1 transparent placeholder src, width 951, height 1164, fetchpriority high. Desktop and tablet download nothing. | Delete the picture element |
| ≈22:33 | 12.4 | Phone-only style appended to the homepage head code (everything above it unchanged) | Homepage → Custom code → Head | `picture[data-hero-mobile]{display:none}` + at ≤767px: hide `.hero_image_wrap_wrap`, show the picture (order -1, 77% wide, max 340px, centred, 33px gap) | Paste `home-head-before-round3-2026-12-08.html` back. New version: `home-head-round3-2026-12-08.html` |

**Test before publish:** the live HTML with the exact new markup injected (`evidence/home-mobile-hero-test-2026-12-08.js`).

| Viewport | First view | Hero videos | Phone image | CLS | LCP |
|---|---|---|---|---|---|
| Pixel 7 | **5.4 MB** (was 18.0) | none | 273 KB | 0.000 | the hero image at 0.8 s |
| iPhone SE | 5.3 MB | none | yes | 0.000 | 0.5 s |
| 767 px | 5.3 MB | none | yes | 0.000 | 0.5 s |
| Tablet 820 px | unchanged | both play | not downloaded | 0.002 | — |
| Desktop 1440 | unchanged | both play | not downloaded | 0.000 | — |

- The phone figure does not yet include items 11.2–11.3 (player Preload none + posters). Those only show up once published.
- Still downloaded on phones but hidden: `neat-frame.webp` (83 KB, eager inside the hidden card). Left as is because it is small.


### Round 3 — published by Joe 22:30:27 UTC · verified live 22:36 UTC · PageSpeed mobile score DROPPED 92 → 68

**Live check (Playwright, 22:36 UTC):** all of 11.1–12.4 are in the published HTML.

| Viewport | First view | After scroll | LCP element | CLS | Notes |
|---|---|---|---|---|---|
| Pixel 7 | **4.67 MB** (was 18.0) | 8.39 MB | phone hero image | 0.000 / 0.019 | no hero video requests; image 289 px wide |
| iPhone SE | 4.67 MB | 8.39 MB | phone hero image | 0.000 / 0.027 | |
| Tablet 820 | 18.79 MB | 21.75 MB | neat-frame.webp | 0.029 / 0.033 | hero videos play; phone image not downloaded |
| Desktop 1440 | 19.11 MB | 22.36 MB | neat-frame.webp | 0.000 / 0.002 | unchanged |

No broken images, no failing site requests, the page is no longer fetched as an image (empty poster fixed).

**PageSpeed mobile (Joe's link, captured 22:31 UTC):** 68 (was 92). FCP 3.4 s (same), **LCP 7.7 s (was 3.4)**, TBT 60 ms, CLS 0, SI 3.4 s (was 24.2), payload 4,778 KiB (was 100,170).

**Why it dropped:** before, the largest element on the phone first screen was the headline text, which paints with the page (LCP = FCP = 3.4 s). The new hero image is now the LCP element, and Lighthouse waits for it.
- It is 274 KB at 951 px while shown at 505 px on the test phone.
- It sits 279 KB deep in the HTML, behind 208 KB of inline logo SVG, so it is found late.
- It downloads at the same time as 1.9 MB ai-promo.png and seven autoplay device videos (≈1.5 MB).

**Why the HTML is 1 MB:** 147 inline SVGs = 838 KB.
- The Microsoft partner logo SVG is 124 KB and appears 2×.
- The customer logo marquee is duplicated, with each logo 16–30 KB.
- The Neat logo is 18 KB and the App Store badge 14 KB.

**Lab tests (Lighthouse 12, mobile, real hostname mapped to a local server, 2 runs each):**

| Variant | Score | FCP | LCP | Bytes |
|---|---|---|---|---|
| A · live as is | 53–63 | 3.5 s | 7.3 s | 4.7 MB |
| P · + head preload of the hero only | 63–64 | 3.5 s | 7.3 s | 4.7 MB |
| S · responsive hero 480/640/800/951 w (q78, 46–166 KB) + preload | 67–72 | 3.5 s | 4.8–5.8 s | 4.5 MB |
| SV · S + ai-promo WebP + lazy device videos | 66–70 | 3.5 s | 5.1–6.1 s | **1.2 MB** |
| G · logos as image files instead of inline SVG | 68–70 | **2.2 s** | 6.1 s | 4.6 MB (HTML 319 → 65 KB) |
| SG · S + G | **78–81** | 2.2 s | 4.3–4.5 s | 4.4 MB |
| SVG · all of the above | 77–91 | 2.2 s | 2.7–4.9 s | **1.0 MB** |

Scripts: `evidence/lh-local-var2.js` (builds variants), `evidence/lh-local-srv.mjs`, `evidence/lh-local-run4.mjs`. Nothing changed in Webflow or on Bunny while testing. Next step waits for Joe's decision.


### Round 4 — fixes 1 + 2 · approved by Joe ("go ahead with 1 and 2") · Designer changes 23:00–23:20 UTC · published by Joe 23:35:55 UTC · verified live 23:36 UTC

Review page (side by side, before upload): https://claude.ai/artifact/S58aSvNBDJNbA8aNEYXPhN

| Time (UTC) | # | Change | Where | Before → after | Rollback |
|---|---|---|---|---|---|
| 23:00:26 | 13.1 | 23 new files on Bunny `optimized/`. 404 checked first, sha256 identical through the CDN, SVG served with brotli. Files: `homepage-mobile-hero-480/640/800/951.webp` (45/77/116/162 KB, q78, alpha) and 19 svgo-optimised logos (`logo-microsoft-partner`, `logo-neat`, `badge-app-store`, `badge-google-play`, `logo-customer-01…15`). Copies in `evidence/round4-logos/`. | Bunny | new files | — |
| ≈23:03 | 13.2 | Phone hero becomes responsive | Homepage · picture source `152dd796-4990-e7f8-9c6e-9102fdd78743` | `srcset` = the single 951 px file → 480w/640w/800w/951w; added `sizes="min(77vw, 340px)"` | Set `srcset` back to `https://cdn.virtualfrontdesk.com/optimized/homepage-mobile-hero.webp` and remove `sizes` |
| ≈23:05 | 13.3 | Phone-only preload of the hero, first line after og:url in the homepage head code | Homepage → Custom code → Head | `<link rel="preload" as="image" media="(max-width: 767px)" imagesrcset=… imagesizes=… fetchpriority="high">` | Paste `home-head-round3-2026-12-08.html` back. New version: `home-head-round4-2026-12-08.html` |
| ≈23:08 | 13.4 | Hero logos as image files: new DOM `<img class="logo_wrap_img cc_stretch_fix">` after the SVG, SVG set to **Hidden** (Webflow leaves hidden elements out of the published HTML) | Components: Logo / Microsoft `4cf38136…` (img `80dd6f18-1790-b097-6788-171ad5c91ae9`, svg `4cf38136-…-ad03`); Logo / Neat `0e516e03…` (img `bce21b61-9f89-9712-b690-eba176e2fb7c`, svg `…-4953`); Logo / Apple Store `61df78cb…` (img `85e11635-8614-ea56-9588-d3bc75e3408c`, svg `…-e7db`); Logo / Play Store `96863d1c…` (img `eda4fa1e-29c9-27bd-2a55-ffb6d7144ef2`, svg `03266280-49a2-d8a7-e486-a4f51c0805f7`) | inline SVG (124 / 18.5 / 15 / 8 KB) → `<img>` with alt text and width/height | Per component: set the SVG Visible, delete the img |
| ≈23:12–23:18 | 13.5 | Customer logo strip: 30 images (15 logos × 2 loop copies) with `loading="lazy"`, 30 SVGs set to Hidden. The Airlines for America Image was already an image and is untouched. | Component Global / Loop / Logos `d1b27f4c-ea0f-6985-0d6b-71321de2fe94` (used inside Partner Logos Element, 2 instances on the site). New img ids: copy A `a6b2f4eb, e8e38335, 4d3b5b0e, d0d4451b, bce4a738, 94c0aa10, a20495ac, f522eba4, ff9df08b, 3b2cd82e, 39a1cdde, 140baa7f, c88ec873, 70d5a467, 2d2b2254`; copy B `061c82b3, 63986fdf, 73a4cadd, 1123c89f, 0d22ea00, c2fbef48, cb324020, a57acab7, 0c7e2b53, 3e293a99, ec75f6e8, 6211ec0b, 2fe34ca6, 420d3011, bc33c815` (prefixes) | inline SVG ≈340 KB → img | Set the 30 SVGs Visible, delete the 30 imgs (query style `logo_wrap_img` + tag img inside the component) |

**Alt text added** (the SVGs had none, so the Microsoft and store links had no accessible name): Microsoft Solutions Partner · Neat Official Partner · Download on the App Store · Get it on Google Play · Los Angeles Metro · City of Tampa · Government of Canada · Ricoh · EmergeOrtho · Ports America · City of Palo Alto · Allstate · Siemens · Levi's · Grant Thornton · University of Kentucky · Neat · MasterCraft · CCM (each "… logo").

**Tests before publish:**
- Visual: svgo-only pixel difference mean ≤ 0.64/255 per logo; inline vs image differs only in edge anti-aliasing (checked by eye on the 4 highest).
- Layout (`evidence/home-logo-swap-test-2026-12-08.js`, live HTML with the exact new markup): every logo the same width × height at 1440, 820 and Pixel 7; same page height; no broken images.
- Lab score (local Lighthouse, see round 3 entry): fixes 1 + 2 = 78–81, LCP 4.3–4.5 s, vs 53–63 / 7.3 s live. Expected HTML ≈ 1034 → ≈ 390 KB raw.
- Also affects the other page that uses Partner Logos Element and wherever the 4 logo components appear (same visual result).

---

### Round 4 — live check + PageSpeed · 2026-12-08 23:36–23:50 UTC · nothing changed

Live check (curl + Playwright, 23:36 UTC): every round 4 change is present. Homepage HTML is down from 1,034 KB to 392 KB raw, and from 362 KB to 95 KB transferred.

| Device | First view | Hero file / LCP | CLS |
|---|---|---|---|
| Phone (Pixel 7) | 4.34 MB | homepage-mobile-hero-951.webp, LCP 1.73 s | 0 |
| iPhone SE | 4.26 MB | homepage-mobile-hero-640.webp | 0 |
| Tablet / desktop | 18.6 / 18.9 MB | unchanged (phone hero not fetched) | 0 |

There are no broken images and no failed requests.

PageSpeed mobile, three runs by Joe (Lighthouse 13.7, Moto G Power):

| Run (UTC) | Score | FCP | LCP | TBT | CLS | SI |
|---|---|---|---|---|---|---|
| 23:36 lft5pkjl88kziqw64rpfvn | 80 | 2.0 s | 4.9 s | 40 ms | 0 | 2.6 s |
| 23:39 ktbodne6yl0d21uicyalzb | 78 | 2.0 s | 5.5 s | 40 ms | 0 | 2.5 s |
| 23:40 qikil3vikpll1e5h5lq9yi | 77 | 2.0 s | 5.6 s | 40 ms | 0 | 2.6 s |

Compared with round 3 (68, FCP 3.4 s, LCP 7.7 s): the score is up 9–12 points, FCP is 1.4 s faster and LCP is 2–2.8 s faster.

Real-user data (CrUX, 28 days, includes days before these fixes): LCP 3 s, FCP 2.3 s, CLS 0, TTFB 1 s. Core Web Vitals assessment: failed, because LCP 3 s is above the 2.5 s limit.

LCP breakdown (run 3): TTFB 10 ms · load delay 120 ms · load duration 990 ms · render delay 10 ms. The hero is now found early. The simulated 5.6 s comes from Slow 4G bandwidth that is shared with:
- the 1.88 MB `virtual-front-desk-ai-promo.png`, a CSS background on `.neat_card_6_col.cc-clear_display.cc_size`; PSI estimates a 1,194 KiB saving
- about 1.5 MB of autoplay device videos.

The total page weight is 4,356 KiB.

Local Lighthouse 12 on the live HTML (3 runs each): live 89–93, ai-promo as WebP 88–91, lazy device videos 91, both 90–91, with LCP 3.0–3.6 s in every variant. The local harness doesn't reproduce PSI's bandwidth sharing on this page, so these numbers are not used as evidence for fix 3.

### Round 5 — AI promo WebP + Designer fix · 2026-12-08 23:54 – 2026-12-09 00:10 UTC · published by Joe 00:09:46 UTC · verified live 00:11 UTC

Joe approved: "go ahead, upload and add the CSS", after reviewing the images side by side (https://claude.ai/artifact/9dq4NbgRwiTwVon1JY3pnx).

| # | Time (UTC) | Change | Rollback |
|---|---|---|---|
| 14.1 | 23:54:10 | Bunny upload `optimized/virtual-front-desk-ai-promo.webp`: 143,270 B, 2752×1536, q90, from the live PNG (sha1 50fd0567…, 1,927,272 B), SSIM 0.992, no alpha. Name 404-checked first; sha256 30bd1422… matches on storage and CDN | Delete the file on Bunny |
| 14.2 | ≈00:07 | Homepage head code: appended one `<style>` that sets `.neat_card_6_col.cc-clear_display.cc_size{background-image:url(…webp)!important}`. The PNG stays in Webflow and in the shared CSS, but the browser no longer downloads it. Full head code: `home-head-round5-2026-12-09.html` | Paste `home-head-round4-2026-12-08.html` back |
| 14.3 | ≈00:02 | **Designer fix (Jeff, critical client feedback):** the phone hero `<picture>` from round 3 drew as a huge empty box on the desktop canvas. The Designer doesn't run head code CSS, and the `<img>` is a 1×1 placeholder with width 951 / height 1164. New class `hero_mobile_picture` (id 03affcc3-520c-9e13-8ff1-7a5740ca6b22) on Picture `a8e5bdae-1e43-df1c-4ada-679a7c38b877`: display none by default; at mobile landscape and below (≤767 px): block, order −1, width 77%, max-width 340px, margin 0 auto 33px. New class `hero_mobile_picture_img` (id 853bbba4-801c-fdfc-78b4-032c168bd0d4) on Img `0f55ce04-6b2b-4410-7ff9-b0e3c4b842af`: block, width 100%, height auto, aspect-ratio 951/1164. These rules match the head code CSS, so the live site doesn't change | Remove both classes from the two elements |

Test (Playwright, the live page plus these changes, 00:09 UTC):
- Phone: the picture shows at 289×353, the same as live.
- Tablet and desktop: the picture is display none.
- All three: the AI card uses the WebP and the PNG is no longer requested.

Live check (Playwright, 00:11 UTC, a fresh page load each time): no failed requests on any device; the 1.9 MB PNG is no longer requested anywhere.

| Device | Phone picture | Hero videos | AI card | LCP (local, no throttling) |
|---|---|---|---|---|
| Pixel 7 | shown, 289×353 | hidden | WebP | 1.80 s, homepage-mobile-hero-951.webp |
| iPhone SE | shown, 222×271 | hidden | WebP | 1.50 s, homepage-mobile-hero-640.webp |
| Tablet 900 px | hidden | shown | WebP | 1.61 s, neat-frame.webp |
| Desktop 1440 px | hidden | shown | WebP | 3.11 s, neat-frame.webp |

The desktop hero screenshot looks the same as before: there is no empty box.

PageSpeed mobile after round 5, run by Joe (y7nj25cnqcjc09awx8bpih, captured 00:11 UTC 9 Dec, Lighthouse 13.7, single run):

| Score | FCP | LCP | TBT | CLS | SI |
|---|---|---|---|---|---|
| **88** | 2.0 s | **3.6 s** | 30 ms | 0 | 2.7 s |

- Round 4 runs were 77–80 with LCP 4.9–5.6 s.
- LCP breakdown: TTFB 10 ms, load delay 360 ms, load duration 580 ms.
- "Avoid enormous network payloads" is no longer flagged.
- What PageSpeed still reports:
  - Render-blocking requests, 1,020 ms: the Webflow shared CSS, plus CookieYes, which must stay.
  - Image delivery, 136 KiB: AI receptionist poster 106 KiB (save 88); hero-640 77 KiB (save 29).

Not covered: in the Designer's phone view, the hero videos still show next to the phone picture, because hiding them is still done in head code CSS (`.hero_image_wrap_wrap`). The live site is correct.

## /features — MCP card hidden · 2026-12-08 20:59 UTC · NOT YET PUBLISHED

- Joe asked to hide the "MCP for AI assistants" card in Notifications & integrations. His class with `display: none` didn't work because the page style `#ft-browse [data-ft='card'] { display: flex }` uses an ID selector, which outranks any class.
- Change: Webflow element settings, **Visibility → Hidden** on the Link block `ce49d4be-98e9-daf6-677d-2aaed2530ec3` (page 6b15d074373379e3f208fec1, href /api). A hidden element is left out of the published HTML entirely, so no CSS fight.
- Rollback: select the card in the Navigator → Settings → Visibility → Visible (or set_visibility true on that element id).
- The /api page itself and the "API & webhooks" card are untouched.
