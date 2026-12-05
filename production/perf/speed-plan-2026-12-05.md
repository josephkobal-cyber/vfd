# Mobile speed plan — target 90+ on PageSpeed Insights (mobile and desktop)
5 Dec 2026 · after Jeff's go-ahead ("do whatever you think will improve loading speed … even if it's to remove the captcha")

## Where we are (re-checked 5 Dec on the live site)
Images, videos, fonts and layout shifts are done on the 4 ad pages. What is left is script work.

Lighthouse 13 (same engine as PageSpeed), /ai-receptionist, mobile:
| Scenario | Blocking time (TBT, 30 % of score) | Page weight |
|---|---|---|
| As live today | 1,550–1,600 ms | 1.35 MB |
| Steps 1–3 below (remove duplicates + reCAPTCHA) | 930–1,090 ms | 0.98 MB |
| Steps 1–4 (+ Tag Manager after first interaction) | 80–200 ms | 0.51 MB |
Google's "good" TBT is under 200 ms. (Absolute local scores are lower than PageSpeed's because of this test environment's network; the TBT and weight differences are what count.)

What each script costs on a phone (main-thread time, live page):
- Webflow's Google Analytics copy (/nvhc9u4gx…): ~805 ms — the single most expensive script. Jeff removed it in Webflow settings; goes live with the next publish.
- Google Tag Manager + the tools it loads (Mixpanel, Bing, OpenAI pixel, G2, Apollo, 2nd Clarity, Ads): ~460 ms for gtm.js itself plus its tags.
- Webflow's own scripts (jQuery + webflow.js): ~1 s — Webflow platform, cannot be removed.
- reCAPTCHA: ~200 ms + render-blocking ~0.85 s.

Render-blocking (delays first paint): Clarity's Webflow-app loader ~0.8 s, reCAPTCHA api.js ~0.85 s, CookieYes ~0.9 s (stays — legal), Webflow CSS.

New findings 5 Dec:
- Microsoft Clarity is installed twice: Webflow app (project a8qsc5kf7y) and Tag Manager (project m4qebrr57i) — two projects record every visit.
- Tag Manager already carries Google Ads (3 conversion tags, ID 812663321, conversion linker, Google tag with linked Ads) → removing Webflow's Analytics copy keeps ad tracking.
- Jeff's tag change is not live yet (live pages still load the Webflow Analytics copy; GTM still version 61).

## Plan (in order of impact)
| # | Change | Who / where | Gain | Trade-off |
|---|---|---|---|---|
| 1 | Publish Jeff's removal of Webflow's Google Analytics | Joe or Jeff: Webflow publish | −805 ms CPU, −212 KB | None (GTM has GA + Ads). Check Ads conversions next day. |
| 2 | Remove Webflow reCAPTCHA: keys in Site settings → Apps & integrations, and the widget on the /contact-us form | Joe in Webflow | −0.85 s render-blocking, −353 KB, −200 ms CPU | None today (validation is off; the agent loads its own). Watch form spam; custom captcha later if needed. |
| 3 | Remove the Clarity Webflow app (keep the Clarity inside Tag Manager) | Joe in Webflow (Apps) | −0.8 s render-blocking | Jeff to confirm which Clarity project the team uses; if it's a8qsc5kf7y, switch the GTM tag to that ID instead. |
| 4 | Load Tag Manager on the visitor's first scroll / tap / key press (same pattern Crisp already uses) | Claude: site head code | TBT −800 ms or more | Visitors who leave without any interaction are not recorded in GA / Ads / OpenAI / Bing / Mixpanel. Conversions (form, click, demo) all happen after interaction, so they are still tracked. |
| 5 | Ahrefs analytics loads with Tag Manager (same trigger) | Claude: site head code | small | Same as 4. FirstPromoter stays immediate (affiliate click tracking). |
| 6 | Connect early to the cookie-banner server (preconnect) | Claude: site head code | ~0.1–0.3 s off its 0.9 s | None — banner still loads first. |
| 7 | AI page hero orb (ai-bubble.svg, 247 KB with blur filters) → WebP at display size | Claude, side-by-side review first | faster main-content paint on /ai-receptionist | Visual check needed. |
| 8 | Test: PageSpeed mobile + desktop, 3 runs per page, median, all 4 ad pages | Joe runs PSI; Claude reads reports | — | Iterate on whatever is still red. |

Steps 1–3 are Webflow settings (only possible in the Webflow UI). Steps 4–6 are one change to the site-wide head code; rollback = restore the current block (backed up before editing).

## Expected result (honest)
- Desktop: green (90+) is very likely after steps 1–4.
- Mobile: steps 1–4 remove almost all blocking time, which is the biggest score factor left. Main-content time (LCP) is then the deciding metric; the cookie banner (legal) and Webflow's own CSS/JS still sit in front of it. Realistic target: median around 90 on the ad pages, with single runs varying ±5–10 points. The homepage stays separate (content decision).
- What would remain if a page still misses 90: the cookie banner loading first (legal, not changeable) and Webflow's platform scripts.

## Correction + Webflow settings walkthrough — 5 Dec 2026, ~22:00 CET
Joe's screenshot of Site settings → Apps & Integrations shows:
- Google tag ID G-L5SHC589JH still set (this is the "Webflow Analytics copy"; Jeff's removal had not happened in Webflow).
- **reCAPTCHA validation is ON for all forms** ("Forms that do not contain a reCAPTCHA field will fail to submit"). Earlier notes said validation was off (based on a Forms-settings screenshot) — that was wrong. Only /contact-us has a reCAPTCHA field, so other forms may currently fail to submit.
- Cloudflare Turnstile (Webflow-native) available but "Bots are not being blocked" is Off; spam filtering On.
- Microsoft Clarity is a connected Webflow app (the render-blocking loader).
Steps given to Joe (annotated: webflow-settings-steps-2026-12-05.png): 1 delete Google tag ID + Save; 2 remove Clarity app after Jeff confirms project; 3 Turnstile bot blocking ON; 4 reCAPTCHA OFF, clear both keys, Save; then delete the reCAPTCHA element from the /contact-us form in the Designer; 5 publish. Turnstile's own cost to be measured after publish.
