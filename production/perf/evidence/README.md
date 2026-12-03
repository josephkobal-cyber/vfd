# Evidence: third-party scripts limit the mobile PageSpeed score

Collected Tuesday 1 December 2026, 22:00–23:30 CET, on the live site after the image/video/font/layout work.

## 1. PageSpeed Insights runs (Joe, mobile)
| Page | Before | After | Report links |
|---|---|---|---|
| /ai-receptionist | 71 (LCP 6.1 s) | 77–89 (LCP 3.3–6.3 s) | before: https://pagespeed.web.dev/analysis/https-virtualfrontdesk-com-ai-receptionist/wv1k8mfxsay8td2iqfkbbs?form_factor=mobile · after (89): https://pagespeed.web.dev/analysis/https-www-virtualfrontdesk-com-ai-receptionist/6ijxe4jjk89e8ed6b5rauy?form_factor=mobile |
| /video-reception | 48 (LCP 10.0 s, CLS 0.241, 26.3 MB) | 63–64 (CLS 0, 2.9 MB) | before: https://pagespeed.web.dev/analysis/https-www-virtualfrontdesk-com-video-reception/yj8330hasgo9lv6klrjdvz?form_factor=mobile · after: https://pagespeed.web.dev/analysis/https-www-virtualfrontdesk-com-video-reception/4tgf2osur09ke36jmmx03y?form_factor=mobile , https://pagespeed.web.dev/analysis/https-www-virtualfrontdesk-com-video-reception/ofoktuh2er6z3sjf0tpccx?form_factor=mobile |
| /solutions/healthcare | 70 (LCP 19.5 s, CLS 0.038) | 70 (LCP 11.9 s, CLS 0) | before: https://pagespeed.web.dev/analysis/https-www-virtualfrontdesk-com-solutions-healthcare/o4ljo9z50q2c4g7f4t3xu2?form_factor=mobile · after: https://pagespeed.web.dev/analysis/https-www-virtualfrontdesk-com-solutions-healthcare/ct6v0nqc5phvc1iynb591m?form_factor=mobile |

In every "after" report the render-blocking list contains only: CookieYes (~0.9 s, must stay), Microsoft Clarity (~0.74 s), reCAPTCHA (~0.75 s) and Webflow's own stylesheet.

## 2. Controlled test (Lighthouse 12, mobile, same live page, ≈23:25 CET)
`/solutions/healthcare` as live vs. the same page with reCAPTCHA, Google Analytics (Webflow gtag), Google Tag Manager, Clarity, Crisp, Ahrefs and FirstPromoter blocked (CookieYes kept). Raw reports in `lighthouse/` (gzipped JSON; open in https://googlechrome.github.io/lighthouse/viewer/).

| | Score | FCP | LCP | Total Blocking Time | Downloaded |
|---|---|---|---|---|---|
| As live (run 1 / 2) | 62 / 64 | 2.4 / 2.2 s | 4.4 / 4.2 s | 770 / 830 ms | 1,650 KB |
| Third-party blocked (run 1 / 2) | **88 / 81** | 2.1 / 2.4 s | 3.6 / 4.5 s | **50 / 70 ms** | 912 KB |

Largest downloads competing with the main (LCP) image in the first 1.5 s: reCAPTCHA 353 KB · Google Analytics gtag (Webflow integration) 212 KB · hero photo 171 KB · Google Tag Manager 170 KB.

## 3. Google Analytics is installed twice
- Webflow Google Analytics integration serves gtag.js for **G-L5SHC589JH** (+ AW-812663321) from `/nvhc9u4gx…` (212 KB).
- Google Tag Manager **GTM-57W9VM3** also contains a Google tag for **G-L5SHC589JH**, plus 8 GA4 event tags, 3 Google Ads conversion tags, 3 Bing UET tags. Snapshot: `gtm-57W9VM3-snapshot.js.gz` (fetched 1 Dec 2026).
- Likely effect: two page_view events per page load. Confirm in GA4 Realtime/DebugView or Google Tag Assistant.

## 4. Options (client decisions)
1. Turn off Webflow's Google Analytics integration, keep GTM (−212 KB/page, fixes double counting).
2. Turn off Webflow reCAPTCHA (−353 KB/page, −~0.75 s render blocking); forms then rely on Webflow's spam filtering.
3. Load GTM and Clarity after the page appears (first scroll/tap or a few seconds), or move Clarity into GTM (−~0.74 s render blocking).

## 5. Benchmark: envoy.com (competitor, also on Webflow) — PSI mobile, 1 Dec 2026 23:53 UTC, run by Joe
Report: https://pagespeed.web.dev/analysis/https-envoy-com/k1h1agq2rllu7kxbrq4iqc?form_factor=mobile · text copy: envoy-psi-2026-12-01.txt.gz
- Lab: Performance 51 · FCP 4.3 s · LCP 14.0 s · TBT 380 ms · CLS 0.044 · SI 7.0 s · 2.3 MB.
- Real users (28 days): LCP 3.0 s · INP 126 ms · CLS 0.04 · FCP 2.8 s · TTFB 1.2 s → Core Web Vitals "Failed".
- Third parties seen: Cookiebot (consent), Google Tag Manager / gtag, Marketo forms, Intellimize (personalisation), Clarity, Google Fonts.
- Their LCP breakdown: 1,650 ms "element render delay" (page waits on scripts before showing the headline) — same pattern as ours.
- For comparison, our site's real-user data (origin): LCP 3.3 s · CLS 0.01 · FCP 2.4 s · TTFB 1.1 s.

## 6. Third-party script audit — /visitor-management, live, 2 Dec 2026 (Playwright, phone, no consent clicked) + Joe's AI receptionist PSI report 6zn6hon22a3klfe2u7cqrj
Render-blocking (in <head>, no async): Webflow's reCAPTCHA api.js (added by Site settings → Apps & integrations), CookieYes script.js (legal, stays), Microsoft Clarity's Webflow-app loader (cdn.prod.website-files.com …652d31f3…).

| Tool | Purpose | Added by | PSI download / main-thread |
|---|---|---|---|
| reCAPTCHA | form spam check (validation switched off in Forms settings; widget only on /contact-us) | Webflow Apps | 353 KB / 77 ms |
| Google Analytics G-L5SHC589JH (copy 1) | analytics | Webflow integration (/nvhc9u4gx… proxy) | 212 KB / counted as 1st party |
| Google Tag Manager GTM-57W9VM3 | loads the tools below | site head code | 167 KB / 110 ms |
| Google Analytics G-L5SHC589JH (copy 2) | duplicate | GTM | — |
| Google Ads AW-812663321 / doubleclick | conversions, remarketing | GTM + Webflow gtag | — |
| OpenAI pixel (bzrcdn.openai.com/sdk/oaiq) | ChatGPT ads conversions — keep | GTM | 39 KB / 27 ms |
| Mixpanel | product analytics | GTM | 44 KB / 34 ms |
| Bing UET | Microsoft Ads | GTM | not in PSI window |
| G2 attribution | G2 reviews | GTM | not in PSI window |
| Apollo.io tracker | B2B visitor identification | GTM | not in PSI window |
| CookieYes | consent banner | site head code | 32 KB / 21 ms |
| Microsoft Clarity | session recordings | Webflow app | 28 KB / 53 ms |
| Ahrefs analytics | SEO/traffic | site head code | not in PSI window |
| FirstPromoter | affiliate tracking | site head code | not in PSI window |
| Crisp | chat | site head code, delayed to first interaction / 5 s | — |
| VFD Agent widget (agent.virtualfrontdesk.com/widget.js) | own web agent | site footer loader, defer after DOMContentLoaded | 16 KB, cache TTL 5 min (by design) |
| Lumi pageFunctions | inline helper | head + footer | negligible |

To check (possible compliance issue, not proven): with no consent given, GTM still started Mixpanel, Bing, Apollo, G2, OpenAI and Google Ads requests. Test ran from a cloud IP (not EU); CookieYes may apply region rules. Verify from an EU browser.

## 7. Webflow feasibility of the proposals (checked 2 Dec 2026)
1. Duplicate GA: clear GA ID in Site settings → Apps & integrations; keep GTM's Google tag after confirming Ads tracking is covered in GTM. Doable (Joe in Webflow, GTM owner checks).
2. reCAPTCHA: Webflow loads it site-wide; cannot be limited per page or delayed. Options: keep, or remove keys (Apps & integrations) + remove widget from /contact-us. Optional later: custom captcha (Cloudflare Turnstile or reCAPTCHA v3) on the two form pages, loaded on form focus, verified server-side by a Cloudflare Worker (free tier) set as the form's Action URL, sending email notifications via a free mail service (e.g. Resend) — ~1–2 days; those forms then no longer appear in Webflow's Forms panel. VFD has no CRM; submissions are handled by email notification today.
3. Clarity: remove Webflow app, add via GTM's official Clarity template; check CookieYes still blocks it before consent. Doable.
4. GTM after page appears: change the GTM snippet in site head custom code. Doable (Claude via API); trade-off: very early leavers / conversions may not be recorded.
Cookie banner: stays first for legal reasons — not proposed for change (Joe).
