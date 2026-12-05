# AI "Ask a question" popup (peek card + launcher)

Started 3 Dec 2026, ~18:40 CET (Budapest). Design: Figma "VFD | UX-UI Showcase 2026", node 3834:6298 (Agent floating card 3856:23295, Agent launcher 3854:1423).
Pages: homepage and /ai-receptionist only (for now). Replaces the hero "Try talking to our agent" buttons.

## Files
- `vfd-ask-peek.v1.js` — the whole widget (HTML+CSS in a shadow root, ES5). Planned URL: https://cdn.virtualfrontdesk.com/widgets/vfd-ask-peek.v1.js
- `vfd-ai-orb.webp` — 132×132 orb (4 KB), rendered from the site's existing ai-bubble.svg (the same "01" orb as the design). Planned URL: https://cdn.virtualfrontdesk.com/widgets/vfd-ai-orb.webp
- `preview/` — screenshots from the local test on copies of the live pages.

## Behaviour (design annotations)
- Launcher bottom-right, green online dot, tooltip "Ask our AI receptionist". Click opens the VFD agent.
- Card slides in above it after 8 s or 40 % scroll; waits while the CookieYes banner is open.
- 5 s loop: visitor types "Do you work with Microsoft Teams?", AI answers. No video file (pure CSS/JS). Static under reduced-motion.
- "Ask a question" → window.VfdAgent.open() (the agent's own public API; retries for 3 s if the agent script is still loading).
- × collapses to the launcher; not shown again in the same browser session (sessionStorage vfdAskPeekClosed).
- Hidden while the agent panel is open (agent opens bottom-left); fully hidden if the agent reports data-vfd-agent-state="off".
- Sits 100 px (desktop) / 92 px (phone) from the bottom so it clears Crisp's bubble; below 700 px screen height the animation area is dropped.
- dataLayer events: agent_peek_shown, agent_peek_click, agent_peek_close, agent_launcher_click.

## Agent findings (for the agent developers)
- Opening works: real clicks on the current buttons and VfdAgent.open() both open the panel.
- After opening, the panel shows "CONNECTING…" for ~13–14 s: the widget waits 8 s for its reCAPTCHA v3 token, times out ("recaptcha unavailable — continuing unverified"), then posts the session (~0.5 s), then the realtime call (~5 s). Same with Webflow's own reCAPTCHA blocked, so it is not caused by Webflow. Tested from a cloud browser; to confirm on a normal browser.

## Local test (3 Dec, ~18:50 CET) — copies of the live pages, widget injected
1440×900 AI page, 1366×768 homepage, 390×844 and 375×667 phones: card appears after 8 s, positioned bottom-right above the Crisp area; Ask a question opens the agent panel (state open), popup hides; events fired agent_peek_shown, agent_peek_click. Hero buttons hidden by `.btn_main_wrap:has(#ai-agent){display:none!important}`.
Status: waiting for Joe's approval before uploading to Bunny or changing Webflow.

## Deployed — 3 Dec 2026 (approved by Joe: "yes go ahead")
- 19:01:18 CET (18:01:18 UTC) exact — Bunny upload: widgets/vfd-ask-peek.v1.js and widgets/vfd-ai-orb.webp (both checked 404 first; CDN copies byte-identical; cache-control max-age 30 days, so changes ship as v2, v3…).
- 19:07 CET (18:07 UTC) exact — Webflow custom code, NOT published (Joe publishes). Only lines added, nothing else changed:
  - Homepage (67581630da28ae25cc79b084) and /ai-receptionist (6ab617b5e41add8af5e95f08), head, appended:
    <!-- AI popup replaces the hero "Try talking to our agent" button (3 Dec 2026) -->
    <style>.btn_main_wrap:has(#ai-agent){display:none!important}</style>
  - Same two pages, footer, appended:
    <!-- AI "Ask a question" popup + launcher (3 Dec 2026) -->
    <script src="https://cdn.virtualfrontdesk.com/widgets/vfd-ask-peek.v1.js" defer></script>
- Rollback: delete those two comment+line pairs on each page and republish. The Bunny files can stay.

## Staging check — 3 Dec 2026 ≈19:11 CET, https://virtualfrontdesk.webflow.io (Joe published to staging)
- Both pages carry the head style and footer script; agent loader uses the staging backend (vfd-staging.azurewebsites.net, config enabled).
- 1440×900 home + AI page, 390×844 home, 375×667 AI page: card appears after 8 s at the planned position (above the Crisp area), orb loads, old button hidden; × collapses to launcher and sets the session flag; launcher opens the agent panel (state open) and the popup hides; 45 % scroll shows the card at ~2.5 s; "Ask a question" opens the agent. Events: agent_peek_shown, agent_peek_close, agent_launcher_click (agent_peek_click checked in the earlier test).
- Layout shift: none from the popup (fixed position). Homepage CLS 0 on staging in a repeat run; production homepage has a separate pre-existing 0.152 hero shift (hero_image_wrap / hero_img_video) — homepage topic.
- CookieYes shows "website URL has changed" on webflow.io (banner registered for the production domain only) → no banner on staging, so the card did not have to wait for it there. Expected; not related to the popup.
- Not testable here: Crisp's real bubble (Crisp host not reachable from this environment).

## v2 — 3 Dec 2026, after Joe's staging review
Joe's feedback on staging v1: launcher visible right at page load; orb not centred in its ring; dot's black stroke not wanted; reference image for the launcher (orb with soft glow, mint dot on the ring's top-right edge); animation text overlapping the input ("glitch").
Changes in vfd-ask-peek.v2.js:
- Launcher appears together with the card (8 s / 40 % scroll), never at page load (verified: hidden 2 s after load even after a click).
- Orb centred with flex (v1 used 10 px offsets inside a 1 px border = 1 px off). Measured: launcher and orb centres identical.
- Soft green glow around the orb; dot = 12 px mint #6be3a0, no outline, on the ring's top-right edge.
- Chat answer shortened to one line ("Yes, calls ring right in Teams."); greeting and answer share one grid cell, so nothing can overlap the input (min gap 12 px over the loop); greeting fades out before the answer fades in (0 samples with both visible).
Deploy: 19:14:42 CET widgets/vfd-ask-peek.v2.js uploaded (404 checked, CDN byte-identical, 14,503 B); 19:15 CET both page footers switched from v1 to v2 (only that line). Not published — Joe publishes (staging first).
Rollback to v1: change the footer line back to vfd-ask-peek.v1.js (still on Bunny).

## Production check + v3 — 5 Dec 2026
- Joe published v2 to production; "not working" in incognito. Cause (tested live): v2 waited for the CookieYes banner, so with the banner open nothing appeared; after Accept/Reject it worked (Joe confirmed "working after cookie consent"). Many visitors never click the banner, so this was a real gap.
- v3 (vfd-ask-peek.v3.js): no longer waits for the banner; while the banner is open the launcher+card sit 16 px above it (banner is 115 px tall, full width, at every size), then return to the normal spot above Crisp when it closes. Title changed (Joe): "Have a question about Virtual Front Desk? Ask our AI receptionist".
- Tested on production with v3 swapped in: 1440×900, 1366×768, 390×844, 375×667 — appears at ~8 s with the banner open, gap to banner exactly 16 px, never overlapping; after Reject All moves to 100 px (desktop) / 92 px (phone) from the bottom. Hero button not covered; on large desktops the raised card overlaps the end of the hero sub-text while the banner is open.
- 21:33:07 CET widgets/vfd-ask-peek.v3.js uploaded (404 checked, CDN byte-identical, 15,142 B); 21:34 CET both page footers switched v2 → v3 (only that line). Not published — Joe publishes.
- Rollback: footer line back to v2 (or v1); all versions stay on Bunny.
