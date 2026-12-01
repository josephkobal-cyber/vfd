# /ai-receptionist — mobile performance changes (Webflow page 6ab617b5e41add8af5e95f08)

New files live in Bunny storage zone `website-images-and-video`, folder `optimized/`
(served as https://cdn.virtualfrontdesk.com/optimized/...). Originals are untouched.

| Webflow element | Original src (rollback) | New src | Loading |
|---|---|---|---|
| b43de131-f150-ae51-fe55-b695de089d7a | virtual-front-desk-ai-agent-listen-understand-respond.png | optimized/virtual-front-desk-ai-agent-listen-understand-respond.webp | added lazy |
| 544f383f-e789-3c05-0b0c-c5dfec04efd7 | virtual-front-desk-ai-activates-on-approach.png | optimized/…activates-on-approach.webp | lazy (unchanged) |
| 544f383f-e789-3c05-0b0c-c5dfec04efe2 | virtual-front-desk-ai-real-time-voice-listening.png | optimized/…real-time-voice-listening.webp | lazy (unchanged) |
| 544f383f-e789-3c05-0b0c-c5dfec04efed | virtual-front-desk-ai-understands-natural-questions.png | optimized/…understands-natural-questions.webp | lazy (unchanged) |
| 9f8802b9-1f35-6f6b-8250-b7a917e01081 | virtual-front-desk-ai-receptionist-from-conversation-to-action.png | optimized/…from-conversation-to-action.webp | added lazy |
| 82ad6487-65ac-e35d-493c-085c50be972b | virtual-front-desk-ai-guided-check-in.png | optimized/…guided-check-in.webp | lazy (unchanged) |
| 82ad6487-65ac-e35d-493c-085c50be9736 | virtual-front-desk-ai-documents-and-signatures.png | optimized/…documents-and-signatures.webp | lazy (unchanged) |
| 82ad6487-65ac-e35d-493c-085c50be9741 | virtual-front-desk-ai-host-notifications-and-routing.png | optimized/…host-notifications-and-routing.webp | lazy (unchanged) |
| 00347d1c-e422-98aa-a13b-1015236dcc38 | virtual-front-desk-ai-receptionist-your-front-desk-knowledge-2.png | optimized/…your-front-desk-knowledge-2.webp | added lazy |
| 715e7c58-33f3-03ed-8227-08e03a59356a | virtual-front-desk-ai-custom-knowledge-base.png | optimized/…custom-knowledge-base.webp | lazy (unchanged) |
| 715e7c58-33f3-03ed-8227-08e03a593575 | virtual-front-desk-ai-directions-and-employee-guidance.png | optimized/…directions-and-employee-guidance.webp | lazy (unchanged) |
| 715e7c58-33f3-03ed-8227-08e03a593580 | virtual-front-desk-ai-video-call.png | optimized/…video-call.webp | lazy (unchanged) |
| d55376fc-3d5d-bb0d-5959-357339799f43 | ai.png | optimized/ai.webp | added lazy |
| ef738bb5-8a3e-77fe-4fc3-b34a1d8bfdd3 | human.png | optimized/human.webp | added lazy |
| CTA 2 instance 544f383f-e789-3c05-0b0c-c5dfec04f062, prop img_url | cta-bg-virtual-front-desk.jpg (component default, no override) | optimized/cta-bg-virtual-front-desk.webp (override on this page only) | — |
| Hero image db2a4149-8b59-a02b-91d7-64ccefcb35aa (ai-bubble.svg, Webflow asset) | loading lazy | — | eager + fetchpriority high |

All original src values are https://cdn.virtualfrontdesk.com/<file>.

## Baseline — PageSpeed Insights, mobile, Dec 1 2026 7:28 PM (before changes)
Report: https://pagespeed.web.dev/analysis/https-virtualfrontdesk-com-ai-receptionist/wv1k8mfxsay8td2iqfkbbs?form_factor=mobile

- Performance 71 · Accessibility 97 · Best Practices 96 · SEO 100
- FCP 2.0 s · LCP 6.1 s · TBT 230 ms · CLS 0 · Speed Index 3.7 s
- Total page weight 15,103 KiB; "Improve image delivery" est. savings 6,932 KiB
- LCP element: hero img ai-bubble.svg with loading="lazy", no fetchpriority
- Other flags (not yet addressed): render-blocking requests ~1,180 ms (Brightcove player JS/CSS,
  CookieYes, reCAPTCHA, Google Fonts); unused JS ~504 KiB (reCAPTCHA 352 KiB, Brightcove 196 KiB, GTM 165 KiB)

## After image publish — Dec 1 2026 7:44 PM (PageSpeed, mobile, single run, right after publish)
- Performance 60 · FCP 3.3 s · LCP 6.3 s · TBT 370 ms · SI 4.2 s · CLS 0
- Local Lighthouse 12 mobile, 3 runs on the live page: 60 / 62 / 66 (FCP 3.0 / 4.2 / 2.8 s) → run-to-run noise ±6 pts
- Phone download before scroll: 14.4 MB → 0.8 MB. LCP element still ai-bubble.svg, now eager + high priority.
- Remaining blockers in Lighthouse: webfont.js (~1.05 s), reCAPTCHA, video.js JS+CSS, CookieYes (~0.78 s each), Clarity.

## Self-hosted Manrope (uploaded to Webflow custom fonts, not live until Google font removed + publish)
Weights 300/400/500/600/700, latin + latin-ext subset, woff2, font-display: swap (files in production/perf/fonts/).

## PageSpeed runs after image publish (mobile)
| Run | Score | FCP | LCP | TBT | SI |
|---|---|---|---|---|---|
| 7:44 PM | 60 | 3.3 s | 6.3 s | 370 ms | 4.2 s |
| ~7:48 PM | 56 | 4.2 s | 13.4 s | 230 ms | 6.8 s |
| 7:50 PM | 69 | 2.0 s | 9.1 s | 200 ms | 3.7 s |
| later (after font publish?) | 70 | 3.1 s | 6.3 s | 130 ms | 3.1 s |

Finding: LCP element ai-bubble.svg is 247 KB uncompressed (42 KB gzipped) with 13 Gaussian-blur filters and ~190 gradients,
expensive to paint on a slow phone CPU. Candidate fix: a WebP of the bubble at 2x display size (needs side-by-side review).

## Self-hosted fonts live
Google Fonts removed in Site settings and site published; Manrope @font-face now in webflow.shared CSS, no webfont.js.

## AI Receptionist video — compression candidates (not uploaded)
Original 38.2 MB (1920x1080, 3.8 Mbps, 76.7 s). CRF 23: 14.1 MB. CRF 26: 9.9 MB. Same resolution, H.264 High, faststart, AAC 96 kbps.
Review page: https://claude.ai/artifact/BRNCYofttUc6aAmN7B6A6s

## Video swap (Webflow, unpublished at time of writing)
Video component instance 544f383f-e789-3c05-0b0c-c5dfec04ef8a:
- Video URL: https://cdn.virtualfrontdesk.com/Virtual%20Front%20Desk%20-%20AI%20Receptionist.mp4 (rollback)
  → https://cdn.virtualfrontdesk.com/optimized/virtual-front-desk-ai-receptionist.mp4 (CRF 26, 9.9 MB, byte-identical to approved file)
- Preload: auto (rollback) → metadata
Note: the shared video.js init script starts muted autoplay on page load, so the video still streams on load
wherever it is on the page. Proposed (not done): start playback only when the player scrolls into view.

## Video player script (shared component "Global / VideoPlayerV3 Script", embed a3adfd3c-…-abcb3) — unpublished
- video.min.js now loaded with `defer` (it was parser-blocking in <body>)
- jsautoplay videos no longer autoplay on load: they start (muted) when within 200px of the viewport (IntersectionObserver),
  and preload "auto" is lowered to "metadata". Click-to-play videos unchanged.
- Backup of original embed: production/perf/videoplayer-script-original.html; new: videoplayer-script-new.html
- Affects every page using the player (home x2, video-reception x1, ai-receptionist x1).

## Hero bubble WebP — tested and NOT applied
Rendered ai-bubble.svg to WebP: 1200px q85 = 217 KB, 1000px q75 = 138 KB (SVG transfers 42 KB gzipped).
Paint cost measured with 4x CPU throttle at Pixel-7 DPR: SVG ~100 ms vs WebP ~50 ms after load.
Saving ~50 ms of paint does not justify +100-175 KB on slow 4G (~0.5-0.9 s), so the SVG stays.

## Verified live after publish (video swap + player script)
- Live player embed is byte-identical to videoplayer-script-new.html; video.min.js has defer; video src = optimized file; preload=metadata.
- Pixel 7 emulation: video paused on load (no playback), plays muted at t≈5 s after scrolling into view.
- Phone first-screen download 0.8 MB in 15 requests (was 14.4 MB before any changes); fonts: 0 requests to Google.
