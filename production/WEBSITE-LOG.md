# virtualfrontdesk.com — website log

**Read this first before starting any task.** It is the one log for all website work: Webflow, Figma, Bunny, speed and SEO.
- **Current state** (below) is the short summary of where things stand. Keep it up to date.
- **Log** has one dated entry per change or task, newest first, with UTC times.
- Detailed records stay in the area logs:
  - `production/integrations-page/CHANGELOG.md`: integrations pages, MS Teams page, Figma
  - `production/perf/CHANGELOG.md`: PageSpeed work
  - `production/integrations-page/static-migration/CUTOVER.md`: CMS → static cutover steps

---

## Current state (updated 28 Dec 2026)

- **Homepage logo marquee (28 Dec 2026 20:05 UTC, not published):** Fix Auto, ULB and Harrow added to both rows of "Global / Loop / Logos" (19 logos per row), at the standard 40 px height, files on Bunny.
- **Client carousel (28 Dec 2026 19:05 UTC, not published):** Fix Auto, ULB and London Borough of Harrow cards added after SpacePlus on /pricing and the homepage (19 cards). Equal card heights via combo `cc_equal-height` on the slider masks (19:40). Logos are WebP on Bunny and in Webflow Assets ⚠ (the image prop needs a Webflow asset). Copy ⚠ unverified.
- **Hero 3D iPads in Figma (28 Dec 2026 18:25 UTC):** v4 visual `4654:2630` in Hero `4625:2480`, from `cfg-joe-v4.json`. Screens are edited in "Edit screen here · Left / Middle / Right iPad" (`4636:2508` / `2550` / `2586`). ⚠ Joe's "image 12" `4648:27262` (older pose) still sits behind it. Not on the website yet.

- **/pricing plans comparison table (25 Dec 2026, not published):** inline under the plan tabs (Figma 4587:3801). A pill opens a real HTML table: 7 groups, 37 rows, Jeff's final content and "i" texts. All styles are native Webflow classes, so the Designer shows it styled, with every group and explanation open for editing. On the live page the embed `3bdb7b2d-…` (state CSS + script) keeps the table hidden until the pill is clicked, closes groups 2–7 and shows explanations on click. Block `cmp_wrap` `51248cd7-…ee1b`; source in `production/pricing-page/comparison-table/`. Audits clean. ⚠ Station themes on Essential conflicts with Joe's 22 Dec note (the table follows Jeff's 23 Dec email: not on Essential). ⚠ Designer view not checked by me (snapshot tool failed). Joe to check it in the Designer and publish. Jeff's plan-card changes are a separate task.

- **Homepage H1 (23 Dec 2026, waiting for Joe to publish):** the hero title is now a Heading H1 `12e7f563-96fe-e783-f066-985a169270f0` with the same classes, replacing the bold-paragraph Rich Text. Jeff flagged it. The other 39 live pages each have one H1.
- **Station themes screen configurator (Figma only, 21:01 UTC):** on page "↳ NEW Station design themes" (`4454:21818`). This is for the new station themes launch; the landing page structure comes next.
  - Variable collection "Station theme" has 7 modes: Custom, Lobby, Urban, Clinic, Corporate, Studio, Glass.
  - Screen sets (each 7 themes × iPad Landscape, iPad Portrait, Neat Frame):
    - Home `4526:48`
    - Calling `4527:858`
    - In call `4527:1366`
    - Rating `4527:2219`
  - Devices:
    - "Device / iPad Pro 11 · Space Gray" `4529:170` (Orientation × Screen dropdown, 12 variants)
    - "Device / Neat Frame" set `4578:3244` (Screen dropdown; Home variant = `4529:205`)
    - The Screen layer is an exposed nested instance: change Theme and copy from the device, swap it for other screens.
  - "Station screen / Choices" `4537:2626` (added 22 Dec 2026 21:18 UTC): the "How can we help you today?" screen after Touch to begin. Up to 6 options with editable labels; options 2–6 can be switched on or off (4 are on by default). Lobby, Clinic and Corporate use list rows; Custom, Urban, Studio and Glass use tiles.
  - "Station screen / Languages" `4541:3022` (added 22 Dec 2026 21:26 UTC, at x=6000): the "Available languages" picker. It lists 23 languages without Russian, with English selected. Portrait uses 2 columns and landscape uses 4; the list area clips like the station's scrolling list. Properties: Title, names, logo, Back button, Background media.
  - The Calling, In call and Rating sets and the board moved right twice, 3000px each time, to make room.
  - Demo board `4532:150`.
  - Landing page wireframe `4548:1417` (/branded-check-in-kiosk). Themes are on every plan from Essential (Jeff, 22 Dec). **At launch (Joe said to wait):** add "Station themes" to the Essential card on /pricing, and update the help center article "Station themes", which still says Professional and Enterprise.
  - Punchline section proposal (25 Dec 20:50 UTC): desktop `4597:2524`, mobile `4597:3391`, note `4598:3626`, beside hi-fi `4570:4679`. Waiting for Joe to pick the line.
  - ⚠ Not in Joe's screenshots, so inferred: the Custom theme look (VFD green), all Neat Frame layouts (the portrait layout scaled), the Clock/Weather widget styling, the Choices option labels and the Choices portrait layouts.


- **Teams Displays card image (20:16 UTC, not published), MS Teams page and homepage:** both now show the ThinkSmart "Welcome to Acme Inc." image from Figma (`4489:37415`), Bunny `optimized/ms-teams-display-v2.webp`. /video-reception too; the card copy on the homepage and /video-reception now matches the Teams page (20:20 UTC). Joe publishes.

- **Setup Finder redesign (Figma only, 19:46 UTC):** all 25 screens of the current prototype are on page "↳ Setup finder (UX)" (`4454:21839`), in order and labelled, ready for Joe's UX/UI redesign for Jeff.

- **Pricing card type (19:25 UTC, not published), MS Teams page and /pricing:** plan titles 30 px, subtitles 16 px, feature list items 14 px (Joe). ⚠ Joe to check in the Designer.

- **MS Teams page pricing (19:02 UTC, not published):** Enterprise is now the green highlighted card on both tabs (Jeff: most popular plan); Professional is dark. The Enterprise chip reads "Popular" and Professional's "-20%" chip is gone (edited in the Designer, not by Claude). /pricing matches since 21:19 UTC (Enterprise green + "Popular" chip). ⚠ Figma still highlights Professional.

- **Pricing research for Jeff (18:10 UTC, no site change):** Claude Doc "VFD pricing page: competitor gaps and AI readiness" (https://claude.ai/artifact/WN8GQoQwgjv9TmSCjJnBTS). Compares /pricing with Envoy, Greetly, The Receptionist, Sine, Teamgo and ALICE, and tests 9 buying questions in AI search. Main fixes: publish the 12-FAQ update; resolve the "Annually" tab vs the KB's "no annual discount"; one name for the AI add-on; get Software Advice / Capterra CA listings updated. Joe to share the doc with Jeff.

- **Plans comparison modal (Figma only, 16:00 UTC):** designed in Joe's frame "PRICING 2.1 / PLANS COMPARISON TABLE MODAL" (`4465:25448`), inside his `modal-overlay`. Webflow-style table: Essential / Professional / Enterprise columns, 7 collapsible groups, info icon on every row; "Price per station / month" shows the info-open state. Full content spec below it (`4474:147`). Joe's rule: design only, no Webflow build yet. ⚠ Joe to review the rows and groups.

- **Integrations links shown again (13:20 UTC, not published):** header mega-menu row, mobile Product dropdown item and footer link are visible again (Joe: "we are ready to launch those pages"). They link to the overview page `6b19ccb2…` (/integrations). ⚠ www /integrations still returns 404 until Joe publishes to the custom domains.

- **Client stories slider redesign (13:20 UTC, not published), /pricing and homepage:** H2 title "Stories from the front desk" over the grey subtitle; 2 square arrow buttons bottom right (chevrons centred in the Designer too, via `u-margin-trim-off`); a 5-dot window bottom left that slides with the active dot (Joe's spec); "16 stories to read" counts the cards automatically. Endless loop from 12:16 kept. The homepage no longer clones the cards. Source: `production/pricing-page/client-slider-loop.js`. Joe to check in the Designer and publish.

- **/pricing AI agent add-on card (15:20 UTC, not published):** both cards (Annually and Monthly tabs) now match Figma `4455:22158`: an "Add on to any plan" header line over a #171717 panel; "AI Agent" title, the same description, and a "How AI agent works" button to /ai-receptionist (the Monthly card used to go to /free-demo-trial). The 2-cell price box is on the right and stacks under the text at ≤991 px. Old icons are hidden, not deleted. ⚠ Joe to check in the Designer. **25 Dec 13:22 UTC:** renamed to "AI Assistant" on both tabs, in the button texts and in the FAQ (Joe).

- **/pricing FAQ expanded (15:50 UTC, not published):** 12 questions instead of 4 (Envoy-style topics: stations vs locations, AI Agent billing, payment methods, hardware and where to buy, supported devices, emergency message, badges, visitor payments). Answers come from the help center; the 4 old answers now use the current KB prices. FAQPage JSON-LD (12 Qs) written with the SoftwareApplication node in one `@graph`. ⚠ Joe to read the ⚠ notes in the Log entry, check in the Designer and publish. **25 Dec 13:22 UTC:** the answers now follow Jeff's comparison table, and the schema is updated. ⚠ Only 6 questions are on the page now. Payment methods, hardware, devices, emergency message, badges and visitor payments were removed in the Designer, and were removed from the FAQPage schema at 14:55 UTC (Joe). Backup in `production/pricing-page/faq-removed-from-schema-2026-12-25.json`.

- **/pricing tabs (11:45 UTC, not published):** the toggle and the "*Save up to 20%" note now match the MS Teams page, and Annually shows as active when Webflow hasn't marked a tab current (Joe confirmed in the Designer, 21 Dec). Joe published staging at 07:49 UTC with the cards and FAQ; the tab change needs another publish.

- **/pricing (`675dbe2fdf9032dc756b426d`), 21 Dec 07:50 UTC, not published:** the plan cards use the Teams card design (label strip, Professional green, inner #171717 panel, CSS check icons). The Annually footnote now sits in each card's footer; the old footnote bar is removed. The FAQ uses the shared accordion FAQ from the Teams page, with the same 4 questions. CSS lives in `production/pricing-page/`. The check icon is centred on /pricing and on the Teams page. ⚠ Joe to OK the new Essential label "For simple visitor sign-in". Joe to check in the Designer and publish.

- **MS Teams page `/integrations/microsoft-teams` (`6b26f0018a4917192a1c0a34`) is no longer Draft and loads on staging (200, checked 20 Dec 22:26 UTC). Sharper -v2 images are live in the draft (Joe approved 20 Dec). Image bands fixed at 720 px tall at every width like /visitor-management (12:34), with the copy fitting inside. Industry cards match Figma and link to their solution pages; licensing cards match Figma; the setup guide is a native Webflow slider shown as a vertical card stack with the KB step copy (17:15, footer script `teams-setup-slider.js`; 17:30 a CSS-only blurred still of the stack shows in the Designer). 17:45: icon badges no longer clip; AI band is full-bleed with the /ai-receptionist knowledge photo. 18:10: hero cover is a `<picture>`: clean laptop on desktop, call cover on phones (Joe confirmed 18:50). 18:55: the walkthrough wizard is built in #overview (white section, 4 step screens from Bunny, HTML tooltips with Back/Next/Done, footer script `teams-walkthrough.js`); Joe to check it in the Designer and Preview. 19:10: overview intro shows 2 paragraphs with Figma's gap and type; the video reception band has an "Explore Video reception" CTA to /video-reception. 20:56: the trust bar is one bordered row: intro text cell plus three logo cells (updated Figma 4307:5452; Joe confirmed). 21:18: pricing has native Webflow tabs Annually ($39/$87) / Monthly ($49/$109). 21:31: the 4 pricing cards match the Figma card design (label strip + -20% chip on Annually, inner #171717 panel, CSS check icons, footnote row). 21:43: 6 empty Monthly list items removed (stacked icons), note 8 px under the toggle, pricing header matches Figma, all chips on the page in capitals. 21:51: the Annually tab shows as active even when no tab link carries Webflow's current class (CSS fallback; Joe confirmed in the Designer). Joe to check the tabs and cards in the Designer and Preview; ⚠ pricing intro copy differs from Figma (Joe to choose). 22:25: hero icon row has hover tooltips naming each of the 5 integrations (22:35: dark theme, text hotspots so the Designer shows no empty boxes; Joe to check); every Start Free Trial / Get Started / "Start a free trial" link points to https://app.virtualfrontdesk.com/register (new tab), same as the navbar Sign up. 22:26: OG images checked: the overview and all 12 integration pages use their own Bunny `open graph images/` file, and staging outputs them; the live site still has the old CMS pages (no og:image) until Joe publishes. 22:54: the setup guide has up/down buttons (Figma 4448:21809) that move one step per click and loop around (23:05, Joe); the script no longer uses Webflow's slider dots; Joe to check. Open (Joe, 20 Dec): hero preload.**

**Site:** Webflow site `67581630da28ae25cc79b080`. Custom domains last published 15 Dec 2026 21:56 UTC. The webflow.io staging domain was published 19 Dec 2026 20:40 UTC. Joe publishes; Claude never does.
- ⚠ Don't publish to the custom domains until the cutover is done: all `/integrations/*` URLs would 404 live.

**MS Teams integration page**
- Figma: page "↳ MS TEAMS PAGE" (`4289:4585`), frame `4307:5372`. Design approved for build: Jeff's review is done and his text edits are in.
- The FAQ pricing answer now shows the list price and the prepaid-effective price ($49/$39, $109/$87).
- Walkthrough component "Walkthrough / MS Teams video call" (`4344:1783`), 4 steps, has a click-through prototype for Jeff.
- Target URL: `/integrations/microsoft-teams`.
- **Webflow page `6b26f0018a4917192a1c0a34` (draft):**
  - Copy and structure are built to match the Figma frame: 17 sections, including a trust bar, the FAQ (13 items) and FAQPage + Breadcrumb JSON-LD.
  - Visuals are still the video-reception images or placeholders.
  - Next: Figma export → WebP/H.264 → Joe's OK → Bunny → hero preload.

**Integrations CMS → static migration**
- Folder `6b252c5c59ce6d0952cdfb63` is now "integrations", slug `integrations` (Joe, 19 Dec 20:43 UTC).
- 10 static pages and the overview `6b19ccb2b49873dccd47445c` are **un-drafted** (not published). MCP (`6b253042f291ce602d70d976`) stays a draft.
- The overview's Microsoft Teams card (`b30a8f90-…667d`) has no link yet. Link it to the new page once it exists.
- The CMS collection "Integrations" (`6b19b088ae44d27fbbc564f1`) and its template page are **deleted** (Joe, in the Designer, 19 Dec; verified via the API at 20:55 UTC).
  - Live `/integrations/*` still shows the old CMS pages until the next publish.
  - Rollback: backup `6b26e90a4c314ceb5b2cbd1a` (19 Dec 20:29 UTC).
- The empty static page `microsoft-teams-integration` is deleted. No redirect (Joe doesn't need that slug); it returns 404 after the next live publish.
- Remaining cutover: Joe publishes to staging, then www; then show the header/footer Integrations links. See CUTOVER.md.

**Speed (PageSpeed Insights, mobile first)**
- Rules for every new page are in `CLAUDE.md`.
- The Webflow MCP audits work and are part of every new page's checks: performance audit (scripts), accessibility, page settings, invalid styles.
- Site audit 19 Dec: one render-blocking script (CookieYes in the head; it stays, it's legal). Google Tag Manager GTM-57W9VM3 is 171 KB and its tags reference 3 more scripts (medium).

**Open / pending**
- Joe: publish to www when ready. Staging checked OK on 19 Dec 21:20 UTC. `/integrations/microsoft-teams` 404s until the new page is built; live currently still serves the old CMS version there.
- MS Teams page: tick "Decorative" on 2 background images (`d45e7d89-…`, `ebdd7c0d-…`).
- MS Teams page: Playwright check after a staging publish, then link the overview Teams card.
- Hero video: export with a transparent background and upload to Bunny `optimized/`.
- Unverified ⚠: the Teams toolbar button order and caller label in walkthrough step 4.

---

## Log

### 28 Dec 2026 20:05 UTC — Fix Auto, ULB and Harrow added to the homepage logo marquee (not published)
- Component "Global / Loop / Logos" `d1b27f4c-ea0f-6985-0d6b-71321de2fe94` (used by "Partner Logos Element" in the homepage hero). Added after Airlines for America in **both** rows, so the loop stays seamless: row 1 `91d82762-…784d`, `638a865c-…5672`, `5d54a8ec-…dbabd`; row 2 `215b47fd-…c516`, `d8b16361-…e842`, `61d80f41-…945c`.
  - Same markup as the other logos: `logo_wrap` > `<img class="logo_wrap_img cc_stretch_fix">` with src, alt, width, height, loading=lazy, decoding=async. No new classes.
- Size: standard `logo_wrap` height (40 px desktop, 33 px Pixel 7), like Levi's, UK and Grant Thornton. Their aspect ratios (1.8 / 3.3 / 4.1) don't need the 24 px combo that the very wide logos use. Compared side by side in `production/customer-logos/marquee/strip.png`, `check-1440.png` and `check-pixel7.png`.
- Files on Bunny `optimized/` (404 checked, sha256 verified): `logo-customer-fix-auto.svg` (3.0 KB), `logo-customer-ulb.svg` (5.7 KB, letters in #090909 so they read as cut out of the white box), `logo-customer-london-borough-of-harrow.webp` (328×80 lossless, 6.9 KB, instead of the 70 KB SVG). Copies in `production/customer-logos/marquee/`.
- The loop moves by a percentage of the row width, so it stays seamless. The rows are about 13% longer, so the marquee scrolls slightly faster at the same duration.

### 28 Dec 2026 19:40 UTC — Client carousel: equal card heights, logos switched to WebP (/pricing and homepage, not published)
- **Equal heights:** Joe saw cards of different heights. Nothing equalised them before: the 16 live cards were all 430 px only because their content happened to match. New combo class `slider-mask` + `cc_equal-height` (`display: grid; grid-auto-flow: column; grid-auto-columns: 100%`) on both masks: pricing `6727dec8-…413b8e`, homepage `95e9b41b-…dc9649`. Every slide row now takes the tallest card's height, and the card's existing `height: 100%` fills it. Slide widths are unchanged.
  - Tested by injecting the same CSS into the live /pricing at 1440, 820 and Pixel 7 with a two-line title: all cards matched the tallest, and after 18 arrow clicks the ring loop (`client-slider-loop.js`) was 2 cards on, as expected.
- **Logos:** the SVG assets from 19:05 never registered in Webflow (size 0, grey placeholder in the Designer). Replaced with lossless WebP, 680×379 (2× the largest display), rendered from the same panel SVGs: Fix Auto 2.2 KB, ULB 4.0 KB, Harrow 9.3 KB (the SVG was 70 KB).
  - Bunny `optimized/client-logo-{fix-auto,ulb,london-borough-of-harrow}.webp` (404 checked, sha256 verified). Imported into Webflow Assets (client logo folder, alt text set): `6b32ba1aea9f1d626f6800a5`, `6b32ba1b1efa98a2f16b12db`, `6b32ba1c24af18fff7358ab8`. Image prop swapped on all 6 cards.
  - The 3 size-0 SVG assets (`6b32b104…`) are no longer used. Left in Assets; delete them if you want (the MCP asks for confirmation to delete).
- ⚠ The MCP snapshot service failed for every element after the swap, so the Designer is not verified. The "16 stories to read" counter in Site preview is the static text; the script sets 19 on the published page.

### 28 Dec 2026 19:05 UTC — Fix Auto, ULB and Harrow added to the client carousel (/pricing and homepage, not published)
- Three new slides after SpacePlus in both client sliders. Each is a native SliderSlide (`slider-slide`) holding a "Global / Client review card" instance, with props set from the Figma cards (`4671:12279`, `4675:12315`, `4677:12442`).
  - /pricing `675dbe2fdf9032dc756b426d`: slides `c05f6022-…95de` (Fix Auto), `b762b807-…1fbc` (ULB), `9835d48c-…cce8` (Harrow). The slider now has 19 slides.
  - Homepage `67581630da28ae25cc79b084`: slides `8c500e0c-…8471`, `0c774a9c-…9b14`, `46823669-…b4ad`, after `4397a2de-…d39c`.
  - Method: the MCP has no "add slide", so a temporary native Slider was created for each slide, one slide moved into `slider-mask`, and the temporary slider removed. No temporary sliders remain.
- Logos: 278×155 panel SVGs (#252525 panel + white logo, same format as the other cards), in `production/customer-logos/carousel-panels/`.
  - Bunny: `optimized/client-logo-fix-auto.svg`, `client-logo-ulb.svg`, `client-logo-london-borough-of-harrow.svg` (404 checked first, sha256 verified through the CDN).
  - ⚠ Also uploaded to Webflow Assets (folder `69812176ab83063b7f3854f3`, same as the other 16 logos): the card's Image prop only accepts a Webflow asset. Ids `6b32b10400b070386c6e2236`, `6b32b104564b0df497694bff`, `6b32b104b998d2db2e0bebcf`, alt text set. Same bytes as Bunny (sha256 matched).
  - ⚠ Webflow reports these assets as size 0 and the MCP snapshot shows a grey placeholder. The files serve correctly from cdn.prod.website-files.com and render in the live card styles; Joe to confirm they show in the Designer.
- Checks: new descriptions are 5 lines at 1440 px and Pixel 7 (live cards go up to 6; `clamp-3` doesn't clamp on the live site). All chips fit on one row. ULB and Harrow titles wrap to 2 lines on narrow cards.
- Open: copy is ⚠ unverified (how each client uses VFD). Joe publishes.

### 28 Dec 2026 18:45 UTC — Harrow card copy for the client carousel
- Wrote the copy into Joe's Figma card "london-borough-of-harrow" `4677:12442`:
  - Tag "Government" (was the copied "Automotive"). Hidden label "Industry: Government".
  - Description `4677:12476`: "Harrow Council uses Virtual Front Desk to connect residents with the right council team by video, making local services easier to reach without adding counter staff."
  - Chips: "Video calls", "Department directory" (one row, about 230 of 253 px). "Live customer service" first wrapped onto a second row.
- The logo panel is still empty: Joe pastes the white SVG (`production/customer-logos/harrow/`).
- ⚠ How Harrow uses VFD is not documented on the site, help center, KB or the web. The use case is an assumption until Joe confirms it.

### 28 Dec 2026 18:45 UTC — London Borough of Harrow logo as white SVG
- Joe asked for a white SVG of the Harrow logo. Traced from his PNG into `production/customer-logos/harrow/`: a tonal all-white version (crest tones as white opacities) and a flat white version. Not uploaded to Bunny or Webflow.
- ⚠ harrow.gov.uk is blocked here, so it's traced from a small PNG; an official vector would be sharper.

### 28 Dec 2026 18:40 UTC — ULB card copy for the client carousel
- Wrote the copy into Joe's Figma card "université-lLibre-de-bruxelles" `4675:12315` (page "New client logos section (AEO task)"):
  - Tag "Education" (was the copied "Automotive"). Hidden label "Industry: Education".
  - Description `4675:12332`: "ULB uses Virtual Front Desk to welcome students and visitors on campus and connect them by video with the right office, without staffing every building."
  - Chips: "Department directory", "Video calls".
- ⚠ How ULB uses VFD is not documented on the site, help center, KB or the web. The use case is an assumption until Joe confirms it.

### 28 Dec 2026 18:30 UTC — Fix Auto card copy for the client carousel
- Wrote the copy into Joe's Figma card "fix auto" `4671:12279` (page "New client logos section (AEO task)"), using the pattern of the carousel on /pricing and the homepage: tag, title, one sentence of 15–27 words, two chips.
  - Description `4671:12300`: "Fix Auto uses Virtual Front Desk to check in customers and connect them by video with an estimator, keeping drop-offs and pickups moving at busy shops."
  - Chips: "Customer check-in", "Video calls". Tag "Automotive" unchanged. Hidden label set to "Industry: Automotive".
- ⚠ How Fix Auto uses VFD is not documented on the site, help center, KB or the web. The use case is an assumption until Joe confirms it.
- Not in Webflow yet (the carousel CMS item still needs creating).

### 28 Dec 2026 18:30 UTC — Fix Auto logo as SVG
- Joe asked for an SVG of the Fix Auto logo. Traced from his PNG into `production/customer-logos/fix-auto/` in three versions: on navy, white only, and navy only. It matches the source within 1 px. Not uploaded to Bunny or Webflow.

### 28 Dec 2026 18:25 UTC — Hero 3D iPads rebuilt in Figma with Joe's v4 settings; device screen-edge line fixed
- Joe's newest settings (`cfg-joe-v4.json`: ry −46, x 176/329/476, all y 156, Urban/Studio/Clinic, rough 0.34). The old visual `4636:2622` had been deleted, so I built a new one:
  - Visual `4654:2630` in Hero `4625:2480` (x 699, y 80, 741 × 740, cropped 240 px on the left). Layers: silhouette `4654:2631`, fade mask, and the iPads Right → Middle → Left (Left/Urban is in front in this pose).
  - Source components renamed: "Edit screen here · Left iPad" `4636:2508` (Urban), "· Middle iPad" `4636:2550` (Studio), "· Right iPad" `4636:2586` (Clinic).
  - Preview: `production/station-themes/hero-ipads-3d/figma-v4-visual.png`.
- ⚠ Joe's own "image 12" `4648:27262` (a flat render of the earlier pose, inside the Hero's "gradient" frame) shows behind my visual, so the Hero looks doubled. Not changed; waiting for Joe.
- Joe: a coloured line on the screen edge of the flat iPad (Sign in page hero `4652:36896`). Cause: the base mockup's light "Screen Outline" fill peeked past the screen slot. Set it to black in all 12 variants of "Device / iPad Pro 11 · Space Gray" `4529:170` and hid the unused wallpaper image. The edge pixel went from 39 to 15 (bezel colour).

### 26 Dec 2026 21:18 UTC — Hero 3D iPads placed in the Figma hero
- Joe: "place it here" (Hero frame `4625:2480`, 1440 × 839).
- Moved the visual `4636:2622` into the Hero. It's absolutely positioned at x 627, y 50, above the dashes and gradient and below the copy. Joe's old flat iPad groups (`4625:2505`, `4625:2507`) were already hidden; they're left as they were.
- Fix (Joe): the background dashes showed through the iPads, because the fade made them see-through. Added a locked black silhouette `4646:3322` under the faded group. The iPads now fade to black and the dashes stop at the device edges.
- Screenshot: `production/station-themes/hero-ipads-3d/figma-hero-placed.png`.
- Open: export the hero for Webflow (WebP via Bunny, LCP preload) after Joe's OK.

### 26 Dec 2026 21:11 UTC — Hero 3D iPads pasted into Figma with editable screens
- Joe asked for the exact setup in Figma, with a layer named "edit screen here" for swapping each screen.
- Figma page `4454:21818`, visual "Hero visual · 3D iPads (editable screens)" `4636:2622`.
  - Each iPad (bottom to top): black screen backing, the 3D screen (80 locked strips of instances), the device PNG with the screen cut out, and the glass reflections (Screen blend). A gradient mask gives the 0% → 86% fade.
- Source components: "Edit screen here · Back iPad" `4636:2508` (Urban), "· Middle iPad" `4636:2550` (Clinic), "· Front iPad" `4636:2586` (Studio). Each holds a swappable "Station screen" instance; an image can be dropped on it too.
- Tested: swapping Front to Calling updated the 3D screen; swapped back to Welcome.
- `render-layers.js` added; the tool got a layer-export mode (render mode only). README updated.
- ⚠ The visual frame is now 843 px wide (content offset −218 px); it was built at 1280. Not changed by me after the build, as far as I can tell.
- Open: a new pose needs a new device/glass export; placing it in the hero frame `4625:2480` waits for Joe.

### 26 Dec 2026 20:46 UTC — Hero 3D: far left edge no longer melts into the black
- Joe: the back iPad's left edge blended into the background.
- Fixes:
  - a thin polished aluminium lip around the cover glass, as on the real device;
  - a rim light from behind on the left.
- Before/after: `production/station-themes/hero-ipads-3d/render-left-edge-before-after.png`.
- Render redone with the same settings; artifact updated.

### 26 Dec 2026 20:44 UTC — Hero 3D iPad matched to Apple's iPad Air M4 photos
- istyle.hu and www.apple.com were added to the vfd environment's network (Joe approved).
- Measured on the gallery photos of istyle.hu MH304HC/A (Apple's images):
  - pill volume buttons 9.5 × 3.2 mm, 2.3 mm apart, 20 mm from the top, in a fine groove;
  - camera ring 11.8 mm;
  - bead-blasted grain and a lighter space grey.
- Model and artifact updated; Joe's v2 render was redone with the same settings. ⚠ The top button wasn't measured.

### 26 Dec 2026 20:40 UTC — Hero 3D tool: screen picker per theme, studio lighting
- Control page (artifact "iPad stack 3D set-up", same link) now has a Screen menu per iPad: Welcome, Calling, In call, Rating, Choices, Languages.
  - 35 new 2× WebP exports from the Figma "Station screen /" sets, in `production/station-themes/hero-ipads-3d/tool/screens/`. The settings JSON has a new `scr` field per device.
- Realism: studio softbox lighting for the metal rim, a separate cover-glass reflection, speaker holes and a USB-C port, neutral tone mapping. Joe's v2 render was redone (same settings).
- Open: istyle.hu and apple.com are blocked in this session, so the model isn't matched to the iPad Air M4 gallery yet (host access requested). Then place it in Figma `4625:2480`.

### 26 Dec 2026 20:32 UTC — Hero visual: real 3D iPad Air model (WebGL), Joe's settings rendered
- Joe found the CSS render too low on device detail and the silver rim wrong, and wanted the real thickness and volume buttons. He asked to keep his render settings unchanged.
- Rebuilt the control page in WebGL (three.js): iPad Air 11 at real proportions (6.1 mm thick).
  - Rounded anodised rim, glossy glass and a front camera on the long bezel.
  - Raised volume buttons plus the flush strip on the right rim, and a top button.
  - Body colours: space grey, space black, silver. Light and roughness controls.
  - The screens are now 2× Figma exports.
- Joe's settings are rendered unchanged: `production/station-themes/hero-ipads-3d/render-joe-v2-transparent.png` (2560 × 1480).
- The artifact is updated (same link). Render pipeline and README are in the same folder.
- Open: Joe's OK on the look → place it in the Figma hero copy `4625:2480` → WebP via Bunny.

### 26 Dec 2026 20:20 UTC — Hero visual: real 3D render and a control page for Joe (station themes LP)
- Joe found the Figma fan too flat, then sent a new reference angle: a row of devices turned so their side edges face the viewer, seen from slightly below, with the bottom fading out.
- I now render real 3D in the browser (CSS 3D with perspective and edge thickness). The screens are Figma exports of the 7 portrait themes.
- Control page (artifact "iPad stack 3D set-up", private to Joe): https://claude.ai/artifact/Ev8cNxqtgESp3Fq5hBJSQm
  - Per iPad: theme, position, depth, tilt, turn, rotation and size.
  - Scene: render size, bottom fade, edge thickness, perspective, camera and shadow.
  - Has presets, undo, drag to move, and "Copy settings".
- Source, render script and the default pose are in `production/station-themes/hero-ipads-3d/`.
- Open: Joe sends his settings → render at 2× transparent → place in the Figma hero copy `4625:2480` → later WebP via Bunny as the LCP image.

### 26 Dec 2026 20:11 UTC — Figma: hero visual, 3 stacked portrait iPads (station themes LP)
- Joe wants a fanned stack of tablets with 3 VFD themes, in portrait orientation.
- Built from our own components: 3 instances of iPad `4529:48` (Portrait, Home), silver body, with themes Lobby (back), Corporate (middle) and Glass (front).
  - They fan clockwise (-4°, -12°, -22°) and get bigger towards the front, with soft drop shadows.
- Shown in a copy of Joe's hero: `4625:2480` at x 4528, y 13000. Visual frame `4625:2509`; iPads `4625:2510`, `4625:2622`, `4625:2733`.
- Joe's hero `4570:4680` is unchanged; his two iPad groups are hidden only in the copy.
- ⚠ Figma can only rotate in 2D, so there's no 3D perspective tilt.
- Open: Joe's OK. Then export it as the hero LCP image: WebP with srcset, through Bunny, preloaded, plus a phone crop.

### 25 Dec 2026 21:38 UTC — Figma: benefit cards under the before/after iPad (station themes LP)
- In grid `4593:8641` (section `4593:7811`): Joe's titles kept; the 4th title "Lorem ipsum" is now "Effortless".
- Copy, based on the wireframe's First impressions section:
  - Recognisable: "Your logo, colours and welcome words greet every visitor from the first second, not a generic tablet screen."
  - Trusted: "Visitors are happier to sign in and share their details on a screen that is clearly yours."
  - Consistent: "The same look at every entrance, or a different one for each site, set station by station."
  - Effortless: "Pick a ready-made theme, add your logo and colours, and preview every screen before it goes live."
- Icons swapped to match (Phosphor regular style, same size and colour): Eye `4619:2`, ShieldCheck `4619:6`, Stack `4619:10`, Lightning `4619:15`.
- Card 2 is set to a fixed height, so all 4 cards are 195 px.

### 25 Dec 2026 21:35 UTC — Figma: location network, scroll-reveal states, before/after slider (station themes LP)
- In Joe's section `4592:3285` (hi-fi `4570:4679`):
  - Added a network layer `4603:3626` with lines between the 10 dots, plus faint stars.
  - Gave the dots location micro copy: HQ lobby, London office, Floor 12, Clinic reception, Warehouse gate, Branch office, Visitor entrance, Showroom, Campus desk, Coworking space.
  - Kept the label fade, softened so every name reads in full. Joe's blurred heading is unchanged.
- Scroll-reveal states beside the page (copies of the section):
  - Start `4607:2552`, middle `4617:2480`, end `4617:2643`, each with a caption.
  - "Your brand" is never blurred; the rest goes from fully blurred to sharp.
  - Build note `4617:2815`.
- Before/after slider on the iPad visual (panel `4593:8593` in section `4593:7811`):
  - Overlay `4613:2480`: the left half is a default (unbranded) screen, the right half is Joe's themed screen, with a handle line and knob at 50%.
  - Labels `4613:2502` and `4613:2504` sit beside the device.
  - ⚠ The default screen is drawn by Claude; swap it for the real default if it differs.
- Joe deleted the green focus ring `4593:8614` at the same time (it wasn't touched by Claude).
- Open: Joe to OK it; then the Webflow build (native H2 + span, range-input slider, WebP via Bunny).

### 25 Dec 2026 20:50 UTC — Figma: punchline section proposal for the station themes LP
- Joe wants a section like Profound's network-of-icons statement on the station themes page, with a global punchline. Built from our own station screens instead: 18 instances of "Station screen / Home" in all 7 themes (iPad landscape/portrait, Neat Frame), connected by faint lines and dots, far screens blurred, around a centred H2.
- Page `4454:21818`, beside Joe's hi-fi frame `4570:4679` (his frame is not changed):
  - Desktop 1440×800 `4597:2524`
  - Mobile 390×720 `4597:3391`
  - Note card `4598:3626` (6 punchline options and build notes)
- Punchline used: "Your brand is everywhere. / Your front desk / should be too." (Manrope Medium 48/58, mobile 27/34).
- Intended spot: after the logo row, before "Build the sign-in flow your site requires" (`4592:3285`).
- Open: Joe to pick the punchline and OK the visual; then insert it into the hi-fi frame.

### 25 Dec 2026 20:23 UTC — MS Teams page: all card copy wraps normally (fills the card width in Safari)
- CSS embed `c42d8879-…`: `.card_w_img .card_text_home_industry, [data-vr="industry-card"] .card_text_home_industry` get `text-wrap: wrap` (42 paragraphs). ⚠ Safari not checked here. Not published.

### 25 Dec 2026 20:19 UTC — MS Teams page: pricing chip, title and Annually/Monthly switch left-aligned on phones
- CSS embed `c42d8879-…` ≤767 px: `#teams-pricing .section_heading_centered` is left-aligned, `.w-tab-menu` has `margin-left: 0`, and the h2 has `text-wrap: wrap` instead of balance. Not published.

### 25 Dec 2026 20:13 UTC — MS Teams page: "Best replacement" tab left on phones; industry/licensing card copy fills the width
- CSS embed `c42d8879-…`: at ≤767 px `[data-vr="best-chip"]` is `left: 1.625rem; right: auto` (on the card text line).
- `#teams-industries` / `#teams-licensing .card_text_home_industry` are `text-wrap: wrap` (the global `text-wrap: pretty` made short lines in Safari). ⚠ Safari not checked here. Not published.

### 25 Dec 2026 19:58 UTC — MS Teams page: call-routing band cropped to its pattern on phones; device chips left on phones
- CSS embed `c42d8879-…`: `#vr-routing .section_img` at ≤767 px is `clip-path: inset(0 0 13rem 0); margin-bottom: -13rem`.
- `.teams_chip_row` small: `justify-content: flex-start`. Not published.

### 25 Dec 2026 19:52 UTC — MS Teams page: tablet centred in two bands on phones; routing band crop proposed
- CSS embed `c42d8879-…`: `#vr-live` and `#vr-workflow` images centre the tablet at ≤767 px (`calc(50% - 15.75rem)`), and use 100% at 768–991 px. Not published.
- `#vr-routing` crop on phones: approved by Joe and applied (see the next entry).

### 25 Dec 2026 19:41 UTC — MS Teams page: walkthrough tooltip on mobile has no shadow, grey background
- CSS embed `c42d8879-…`: at 991 px and below, the `wz-tip` card has no shadow (it was clipped and looked like a glitch) and the #edeff1 background of the tablet stage. Desktop is unchanged. Not published.

### 25 Dec 2026 19:28 UTC — /integrations overview: soft shadow under the mobile category bar
- `.int_nav` small: `box-shadow: 0 6px 16px -8px rgba(9,9,9,0.18)`. Not published.

### 25 Dec 2026 19:26 UTC — /integrations overview: no gap under the navbar for the sticky category bar
- On tablet and phone, `.int_nav` `top` is now 4rem (was 4.5rem), so the bar sits right under the 65 px navbar. Content no longer shows through the gap. Joe OK'd the mobile hero fixes. Not published.

### 25 Dec 2026 19:21 UTC — /integrations overview hero, mobile fixes (Jeff via Joe)
- Phones only (≤767 px):
  - Integration chips are 1.4× bigger, and all 5 now show below the navbar (new combo `int_art_ov`).
  - Start Free Trial is full width.
  - Chip→H1→description gaps are 16 px (were 32).
- The MS Teams page hero buttons were already full width. New CLAUDE.md rule: the mobile hero CTA is always full width.
- ⚠ Not published. Not checked in the Designer. The WhatsApp label runs past the screen edge at 360 px.

### 25 Dec 2026 19:10 UTC — /pricing audits (saved Designer state, not published)
- audit_accessibility 0, audit_page_settings 0, audit_invalid_styles 0.
- audit_site_performance found 2 site-wide items, both known and accepted:
  - The CookieYes script is synchronous in the head (it stays first, for legal reasons).
  - GTM-57W9VM3 is 171 KB and references Crisp, OpenAI and Bing. It is lazy-loaded on first interaction under the site rules. ⚠ This audit can't see that delay.
- Nothing new on /pricing.

### 25 Dec 2026 14:55 UTC — /pricing: FAQ schema matches the visible FAQ
- Removed the 6 FAQPage questions that are no longer on the page (Joe). The schema now has 6 questions, the same as the page. Backup: `production/pricing-page/faq-removed-from-schema-2026-12-25.json`. Not published.

### 25 Dec 2026 13:22 UTC — /pricing: "AI Assistant" naming + FAQ answers aligned with Jeff's table
- "AI Agent" is now "AI Assistant" across /pricing: the Monthly add-on card, the button texts and the FAQ.
- Cancel, per-station and prepaid answers updated from the comparison table. The JSON-LD FAQPage now matches.
- ⚠ Open: the schema has 6 FAQ questions that are not on the page (they predate this change). Not published.

### 25 Dec 2026 13:08 UTC — /pricing + MS Teams page: plan cards follow Jeff's table
- Customization / branding is now on the Essential card. Azure Employee Directory is now on the Professional card (it was on Enterprise). The groups line now says "(1 included)". Same Azure and groups fix on the Teams page draft.
- Still open: ⚠ AI add-on card typo "Assistnat", and the "AI Agent" vs "AI Assistant" naming between tabs (not changed). ⚠ Card heights not checked. Not published.

### 25 Dec 2026 12:58 UTC — /pricing comparison table: native styles, Designer-friendly
- Joe: the Designer showed the table unstyled (embed CSS isn't rendered there). All visual CSS moved to native `cmp_*` classes; the embed now has only live-page state CSS and the script.
- In the Designer every accordion and "i" text stays open for editing. On the live page only "Pricing & usage" starts open, and explanations show on click.
- Tick and dash centring fixed (Joe's screenshots).
- New CLAUDE.md rule: native Webflow first; the Designer must never show broken or unstyled elements.
- Still open: ⚠ Station themes on Essential; ⚠ raw class duplicates; Joe to review in the Designer and publish.

### 25 Dec 2026 11:55 UTC — /pricing: plans comparison table built inline (Figma 4587:3801)
- Joe's scope: the comparison table only (the free plan card is out of scope). Content is Jeff's final table from his two emails (23 Dec), with his corrections: Customization / branding on all plans; Station themes and "Add and import users" added.
- Webflow page `675dbe2fdf9032dc756b426d`, section `#pricing-plans`, after the plan tabs: block `cmp_wrap` `51248cd7-…ee1b` (`data-cmp`).
  - `cmp_frame#compare-plans` > `cmp_panel` > bar (H2 "Compare all pricing plans" + close button) and a real HTML `table` (thead + 7 tbody groups, 37 rows, `th scope=row` per feature, hidden "Included"/"Not included" text behind the icons, every "i" explanation in the HTML).
  - `cmp_foot`: "All prices in USD" + pill button "Compare all pricing plans" / "Hide comparison table".
  - All 46 controls are real `button` elements (built as `output`, then retagged; whtml turns `button` into Links).
  - HtmlEmbed `3bdb7b2d-…` (last child): CSS + a small script (open/close, close returns focus to the pill, group collapse, "i" toggles, opens on `#compare-plans`). Source: `production/pricing-page/comparison-table/` (`build.py` → `table.html`, `content.md`; `embed.html`).
  - Without JS, or in the Designer, the table shows open. ⚠ The Designer check relies on `html.wf-design-mode`.
- Audits: accessibility, page settings and invalid styles all 0 problems. Performance: only the 2 known site-wide items (CookieYes, GTM).
- Local preview (same markup and CSS) at 1440, 820 and 412 px matched Figma, with no horizontal scroll. The Designer snapshot failed (Designer probably not open).
- ⚠ The table's DOM elements also carry a raw `class` attribute equal to their Webflow class (258 elements). Check the published HTML for duplicate `class` attributes; remove them if Webflow outputs both.
- ⚠ Station themes conflict: Jeff's 23 Dec email says Not included on Essential (the table follows that), but on 22 Dec Joe said Jeff confirmed themes start from Essential (LP wireframe `4548:1417`, launch to-do).
- ⚠ Jeff's email groups (Integrations and employees; AI Assistant add-on and billing) are split into Figma's 7 groups. The button uses sentence case ("pricing plans"); Figma has "Pricing plans".
- Open: **Joe to check in the Designer and publish**, then a Playwright check of the live page (Pixel 7, 820, 1440). Jeff's plan-card changes (Essential + Professional bullets, both prices on cards, "AI Assistant" naming) are out of scope and still to do.

### 23 Dec 2026 23:53 UTC — Homepage: hero title is now a real H1 (flagged by Jeff)
- Problem: the live homepage had no H1. The hero title "AI Reception & Visitor Management Software with Live Video Built In" was a Rich Text block (`5a1665c8-…`) holding a bold paragraph.
- Fix (Webflow, home page `67581630da28ae25cc79b084`): added a Heading H1 `12e7f563-96fe-e783-f066-985a169270f0` with the same classes (`hero_title u-text-style-h1 cc_hero_home`) and the same text in the same place, then removed the old Rich Text. No style changes.
- The look should be the same: the classes already set weight 700, and the old paragraph had no margins (measured on the live page at 412 and 1440 px).
- Checked the other 39 live pages: each has exactly one H1.
- Open: **Joe to publish.** After that, check the live homepage has 1 H1 and the hero looks unchanged at Pixel 7 and 1440 px.


### 23 Dec 2026 21:02 UTC — Figma: Screen dropdown on the device components
- Joe's idea: keep each screen as its own component and let the device choose the screen.
- "Device / iPad Pro 11 · Space Gray" `4529:170` now has Orientation × Screen. Its 12 variants are Home, Choices, Languages, Calling, In call and Rating, each in Portrait and Landscape.
- "Device / Neat Frame" is now a component set `4578:3244` with Screen (6 variants). The original component `4529:205` is the Screen=Home variant, so existing instances stay linked.
- Every variant nests the matching screen set (Theme=Custom, same format) as the exposed "Screen" instance. Picking a device instance shows Orientation and Screen, plus that screen's own fields: Theme and its copy and toggles.
- Tested: Theme=Lobby on Calling, then Screen→Rating, keeps Lobby. The 21 device instances on the demo board are still linked.
- Both device sets moved above the screen sets: iPad at (0, −3200), Neat to its right.
- Old ids still valid: iPad variants `4529:48` (Portrait/Home) and `4529:109` (Landscape/Home).


### 23 Dec 2026 20:15 UTC — Figma: free trial card footer shortened
- Joe moved the idea copy into his own Basic card in PRICING 2.1 (`4482:29347`). The clone `4568:349` no longer exists.
- At Joe's request, the footer (`4482:29391`) is shortened from 2 lines to 1: "No charge for 30 days. Cancel any time."


### 23 Dec 2026 19:55 UTC — Figma: free trial plan card idea (pitch for Jeff)
- Cloned Joe's "Basic / Free 30 days" card (`4482:29347`, frame "PRICING 2.1" on page `4482:28497`). The clone, "IDEA · Free trial card (pitch for Jeff)" `4568:349`, sits to the right of PRICING 2.1. Joe's card is untouched.
- Copy:
  - Header: "Try before you choose a plan"
  - Name: "Free trial"
  - Subtitle: "Run every Enterprise feature on your own screen for 30 days"
  - Button: "Start free trial"
  - Features: Every Enterprise feature included · Unlimited calls, users and groups · All themes and video backgrounds · Pick your plan when the trial ends
  - Footer: "No charge during the trial. Add a payment method before you create your first station. Cancel any time."
  - The "-20%" badge is hidden.
- A yellow note beside the card lists the sources: the help article "Subscriptions, free trial, and pre paid credit" and /pricing.
- ⚠ Check what happens when the trial ends before using "Pick your plan when the trial ends".
- Figma only, no Webflow change.


### 22 Dec 2026 23:00 UTC — Station themes LP wireframe: dedicated video background section
- Joe asked for a section dedicated to background video, which he sees as unique to VFD. The old S6 band in wireframe `4548:1417` is replaced by a full section, "S6 · Video backgrounds (dedicated)":
  - Near-black, film-like layout.
  - H2: "Turn your entrance screen into a moving welcome".
  - A big landscape iPad and a portrait Neat Frame, each playing a loop.
  - A clickable built-in library strip, with "Your video +".
  - Six idea cards (H3): brand film, building/view, seasonal campaigns, showroom, ambient loop, after hours on the closed screen.
  - 3 spec cards from the help center: library or own MP4/WebM/OGG up to 100 MB; colour overlay; match orientation and resolution.
  - "Works with every theme" (a video replaces the theme gradient).
  - Buttons: Start free trial, See video settings.
- Build notes: H.264 720p, under 2 MB per clip, poster image, IntersectionObserver, portrait clip desktop-only.
- ⚠ Uniqueness: a quick look at the Envoy, Greetly, Sine and Teamgo product pages found no video background mention (SwipedOn and The Receptionist did not load). The copy stays soft: "Most check-in screens sit still".


### 22 Dec 2026 22:54 UTC — Station themes LP wireframe: themes on every plan (from Essential)
- Jeff confirmed to Joe that station themes are available from the Essential plan.
- Wireframe `4548:1417` updated:
  - S1 plan line now reads "Included on every plan, from Essential · 30-day free trial, no contracts".
  - S14 has 3 plan cards with monthly prices from /pricing on 22 Dec: Essential US$29, Professional US$49, Enterprise US$109 (Most popular).
  - FAQ Q9 is rewritten, and a new Q13 covers removing the VFD logo (Enterprise only, per /pricing).
  - The Glass "new stations" line and the existing-customers block no longer mention plans; the Essential case is marked ⚠.
  - ✓ glyphs (missing in Manrope) are now bullets.
- ⚠ Out of date before launch:
  - /pricing lists "Customization / Branding" under Professional only.
  - The help center article "Station themes" says "Professional and Enterprise".


### 22 Dec 2026 22:46 UTC — Figma: station themes landing page wireframe (/branded-check-in-kiosk)
- Frame "LP wireframe · /branded-check-in-kiosk" `4548:1417` on page `4454:21818` (x=0, y=13000). Greyscale wireframe with real copy. Each section has notes on the right: Purpose, SEO/AI, Links, Build, Idea, ⚠.
- Joe's briefing answers:
  - Audience: prospects first, plus a short "already a customer" block.
  - URL: /branded-check-in-kiosk.
  - Buttons: Start free trial (main) and See all themes (secondary); Book a demo only in the final CTA.
  - Evergreen page, no launch date.
  - Scope: themes, branding, the visitor options screen, languages, widgets and devices.
  - Proof: logos, real customer stations and a quote (Joe to provide).
  - Industry hints stay soft ("Popular with…", any theme works anywhere).
- Sections:
  - S0 SEO setup (title, meta, keywords, schema)
  - S1 Hero
  - S2 AI quick-answer box
  - S3 Before/after slider
  - S4 Interactive theme gallery (#themes) with "type your company name"
  - S5 Annotated "make it yours" screen
  - S6 Video backgrounds
  - S7 Journey storyboard (Welcome → Closed screen)
  - S8 Visitor options
  - S9 Languages
  - S10 Devices
  - S11 Multi-location
  - S12 How it works + existing customers
  - S13 Proof
  - S14 Plans
  - S15 FAQ (12 Qs, FAQPage)
  - S16 Final CTA + explore more
  - S17 Inbound internal link map
- Facts come from the help center: "Station themes" (Professional & Enterprise; per station; Owners/Admins/Managers; new stations start on Glass), "Customization, logo and backgrounds", "Video as background" (MP4/WebM/OGG up to 100 MB) and "Office hours and the closed screen".
- ⚠ Open:
  - Plan gating (help center says Pro & Enterprise; Joe "not decided").
  - Language count.
  - Android/Windows theme support.
  - Search volumes.
  - Customer photos and the quote.
  - Demo link.
- No Webflow change.


### 22 Dec 2026 21:26 UTC — Figma: station Languages screen set
- New component set "Station screen / Languages" `4541:3022` on page `4454:21818`, at x=6000, y=3000. It has 7 themes × iPad Landscape, iPad Portrait and Neat Frame, matched to Joe's 6 portrait screenshots.
- 23 languages; Russian removed at Joe's request. English is the selected item, with the accent fill and a check.
- Item styles by theme:
  - Lobby: cream rows with Poppins labels.
  - Urban: dark rows.
  - Clinic: pill outlines.
  - Corporate: white boxes.
  - Studio: thick black outlines, pink selected item.
  - Glass: frosted pills, white selected item.
- Script fonts: Arabic, Japanese, Korean and Chinese use Noto Sans fonts. Ukrainian and Vietnamese use Inter wherever the theme font lacks those glyphs.
- The Calling, In call and Rating sets and the demo board moved another 3000px right.
- ⚠ The landscape layout (4 columns) and the Custom/Neat layouts are inferred.


### 22 Dec 2026 21:18 UTC — Figma: station Choices screen set
- New component set "Station screen / Choices" `4537:2626` on page `4454:21818`, at x=3000, y=3000. It has 7 themes × iPad Landscape, iPad Portrait and Neat Frame.
- Matched to Joe's 6 landscape screenshots of the Choices screen:
  - Lobby: serif list rows.
  - Clinic: pill rows with a round green go button.
  - Corporate: the navy sidebar with clock and date, and flat rows.
  - Urban: a sky-blue tile.
  - Studio: a pink tile with a hard shadow.
  - Glass: frosted tiles.
- Custom uses green tiles. ⚠ That look is inferred.
- Options are more varied than the demo's single "Call Joe":
  1. Talk to reception
  2. I have an appointment
  3. Delivery or pickup
  4. Job interview
  5. Contractor sign-in (off by default)
  6. Check out (off by default)
- The first tile gets the accent colour.
- Properties: Location name, Station name, Question, Option 1–6 label, Show option 2–6, Location and station name, Logo, Back button, Background media.
- Fixed the invisible "English" label on Corporate portrait and Neat.
- The Calling, In call and Rating sets and the demo board moved 3000px right.
- ⚠ The portrait and Neat Choices layouts are inferred (options stacked under the question).


### 22 Dec 2026 21:01 UTC — Figma: station themes screen configurator
- Page `4454:21818` in file qK3KyrNBtBinTTvl8DsFYP. Joe asked for a component-based configurator so he can build station designs per theme quickly.
- Variables: collection "Station theme" `VariableCollectionId:4523:2`, 7 modes, colour vars + radius/button. Each screen variant sets its theme mode explicitly.
- Fonts ("similar fonts", per Joe):
  - Outfit: Custom, Urban, Glass
  - Instrument Serif: Lobby
  - Plus Jakarta Sans: Clinic
  - IBM Plex Sans: Corporate
  - Archivo Black / Archivo: Studio
- Screen sets, matched to Joe's 36 landscape and portrait screenshots of the app's theme preview:
  - "Station screen / Home" `4526:48`
    - Text props: location, station, welcome title, subtitle, button.
    - Toggles: names, logo, Widgets (Clock/Weather), Background media (an empty layer + scrim for Joe's own image or video).
  - "Station screen / Calling" `4527:858`
    - Text props: contact, messages, initials.
  - "Station screen / In call" `4527:1366`
    - Toggles: muted notice, self view, remote video.
  - "Station screen / Rating" `4527:2219`
    - Text props: question, skip.
- Devices:
  - "Device / iPad Pro 11 · Space Gray" `4529:170`: library iPad Pro 11 (Space Gray), scaled to an 834×1194 screen, with Portrait and Landscape (rotated).
  - "Device / Neat Frame" `4529:205`: the existing neat-frame mockup, scaled so its screen fits the 540×960 Neat screens.
  - Screen layer exposed.
- Demo board `4532:150`: 7 themes × iPad landscape (Home), iPad portrait (Calling), Neat (Rating).
- Temp iPad nodes removed.
- Open:
  - The Choices screen ("How can we help you today?") was not built; asking Joe.
  - ⚠ Neat layouts and the Custom theme are inferred.


### 22 Dec 2026 19:28 UTC — Verified: all 10 /solutions pages indexable

- Joe switched Sitemap indexing on for the 7 noindexed /solutions pages and published (Last Published 22 Dec 2026 19:28:08 UTC).
- Live check: professional-offices, manufacturing, hospitality, public-spaces, coworking, government, outdoor-stations, healthcare, retail and building-security-compliance all return 200, with no robots meta and no X-Robots-Tag, and are all in sitemap.xml (79 → 86 URLs). Closed.

### 22 Dec 2026 19:24 UTC — Check only: noindex on 7 /solutions pages

- Joe asked whether /solutions/professional-offices has noindex. Yes: production and staging both serve `meta name="robots" content="noindex"` (no X-Robots-Tag header; robots.txt allows everything; canonical points to itself).
- The same tag is on manufacturing, hospitality, public-spaces, coworking, government and outdoor-stations. healthcare, retail and building-security-compliance have none. The 7 noindexed pages are also missing from sitemap.xml (79 URLs; only those 3 solutions pages are listed).
- The tag sits in Webflow's own head output (right after the viewport meta, before the site CSS and custom code), and Joe's screenshot (22 Dec) confirms the cause: Page settings > SEO > "Sitemap indexing" is Off on professional-offices. The MCP page API has no field for this toggle (only title, slug, draft, folder, SEO title/description, OG, schema), so it has to be switched in the Designer.
- Nothing changed. Open: Joe to decide whether these pages should be indexed (the Teams page industry cards link to all 7).

### 21 Dec 2026 21:53 UTC — Enterprise label shortened: "For multiple locations" (/pricing + MS Teams page)

- Joe: "need shorter For..." (the label collided with the "Popular" chip).
- "For multi-location organizations" → "For multiple locations" on all 4 Enterprise cards: /pricing `a7ffe594-…17d8` (Annually), `b5eea18f-…aa6b` (Monthly); Teams page `22000d94-…5773`, `9e944219-…d54a`. Read back: new text on all 4, old text gone.
- Fit check (Playwright, /pricing with the change applied): one line at 1440/1280/1100/1024/992/991/768/412/360; smallest gap to the chip 34 px at 992. Not published.
- Open: the Figma pricing cards still use the old label.

### 21 Dec 2026 21:19 UTC — /pricing: Enterprise is the popular (green) plan

- Joe: "on /pricing page make the popular the enterprise plan".
- `data-plan="featured"` moved from the Professional cards (`a7387ef0-…d995` Annually, `40c22d7a-…9d37` Monthly) to the Enterprise cards (`a7387ef0-…d9cb`, `40c22d7a-…9d6d`). The "Popular" chip `a7387ef0-…d99b` moved to the Enterprise plan head `a7387ef0-…d9cc` (Annually; Monthly had no chip before, and still has none).
- CSS embed `76696481-…`: comment only (rules key off the attribute). Readback identical to `production/pricing-page/pricing-cards-css.html` (8,036 chars).
- Checked by applying the same change to staging /pricing in Playwright (1440 both tabs, Pixel 7): Enterprise green, black "Popular" chip, Professional dark. Not published.

### 21 Dec 2026 21:00 UTC — Teams Displays card copy matches the MS Teams page (homepage, /video-reception)

- Joe: "rewrite the copy everywhere to match the copy on MS teams page".
- Paragraph: "Microsoft stopped supporting Microsoft Teams Displays on September 3, 2025. No more software updates, so it's time to move to a new platform." → "Since September 3, 2025, Microsoft Teams Displays no longer receive software updates. Time to upgrade to a better solution."
- List title: "Microsoft Teams displays limitations:" → "Microsoft Teams Displays limitations:".
- Elements: homepage paragraph `f8b0cef9-…1cd9`, title `c7403701-…9301`; /video-reception paragraph `427703c2-…d448`, title `427703c2-…d44b`. Read back from the Designer: new text present, old text gone. The 5 limitation items were already identical.
- All 79 staging sitemap URLs checked: only these 3 pages have this card. Not published.

### 21 Dec 2026 20:20 UTC — /video-reception: same new Teams Displays image

- Joe: "Update video reception". Page `6ae052371d91b879288ec900`, img `427703c2-…d442`: src `optimized/ms-teams-display-v2.webp`, new alt, decoding async. No width/height: as on the homepage, they squash the image at 1440 (tested: 652×644 with them, 652×338 without).
- Checked on staging at 1440 and Pixel 7 with the new src patched in: correct ratio. Not published.
- Same trailing comma in this card's copy ("…move to a new platform,").

### 21 Dec 2026 20:16 UTC — Teams Displays card: new Acme ThinkSmart image (Teams page + homepage)

- Joe: "update this image on ms teams and the homepage pages with the one that is now in Figma on the MS teams tab".
- Source: Figma panel `4307:6580` (image `4489:37415`, MS Teams page frame `4307:5372`), exported at 2× (1242×644, same size and grey panel as the old file). WebP q92, 46.9 KB.
- Bunny: `optimized/ms-teams-display-v2.webp`. 404-checked first, PUT 201, sha256 identical through the CDN. The old `ms-teams-display.webp` is untouched.
- Webflow (not published):
  - MS Teams page `6b26f001…`, img `427703c2-…d442`: new src, alt, width/height 1242×644 (the page CSS sizes it with height auto), decoding async.
  - Homepage `67581630…b084`, img `f8b0cef9-…1cd5`: new src, alt, decoding async. No width/height there: at 1440 the homepage CSS doesn't set height auto, so a height attribute squashed the image. Removed after the check.
- Checked at 1440 and Pixel 7 on staging with the new src swapped in: correct ratio on both pages.
- Open: /video-reception still uses the old image (Joe to decide). The homepage card copy ends with a comma ("…move to a new platform,"); it predates this change.

### 21 Dec 2026 20:05 UTC — Neat welcome screen rebuilt in an Android tablet (Figma only)

- Joe's Neat Frame screenshot was rebuilt as editable layers at 1080×1920: the time, date, settings icon, title, side handle and the Dial Reception button. The frame is on page "↳ Setup finder (UX)", right of the board: `4493:2` (tablet), screen `4493:6`.
  - Joe asked for the title "Welcome to Acme Inc.".
- Wallpaper: cropped from Joe's image with the baked-in UI removed (inpainted), then upscaled from 743 px to 1080 px wide, so it is a little soft. Roboto, as on Android.
- The tablet is a generic Android tablet (no brand): uniform bezel, front camera, power and volume buttons.

### 21 Dec 2026 19:46 UTC — Setup Finder V5 prototype: every screen in Figma (no site change)

- Clicked through Joe's prototype (claude.ai/artifact/LdLuXxS2LPX1s6HUmxJatp) at 1440×900, choosing the first option at each question, and put 25 labelled screenshots on Figma page "↳ Setup finder (UX)" (`4454:21839`), board `4491:2`. This is the starting point for Joe's UX/UI redesign for Jeff.
  - Part 1: steps 01–09 (welcome, 6 questions, interstitial, loading).
  - Part 2: steps 10–19, the 10 demo scenes.
  - Part 3: steps 20–25: the full-length results page (1440×2326) plus copy link, station stepper, Learn more popup, email validation error, and "No thanks, just browsing".
- Not a screen in the prototype: "Ask any question now" opens setup.virtualfrontdesk.com. "Email me my demo" with valid details redirects to the demo booking link.
- Open: other answer branches (e.g. the Teams question path) and phone width weren't captured. Joe to say if he needs them.

### 21 Dec 2026 19:25 UTC — Pricing cards: 30 / 16 / 14 px type on the Teams page and /pricing

- Joe: titles 30 px, subtitles 16 px, feature items 14 px. Embeds `c42d8879-…` (Teams) and `76696481-…` (/pricing) updated; readbacks identical. Phone title override (32 px) removed so phones get 30 px too.
- Open: visual check in the Designer (snapshot tool did not respond). Joe publishes.

### 21 Dec 2026 19:02 UTC — MS Teams page: Enterprise highlighted green (Jeff)

- Page CSS embed `c42d8879-…` on `6b26f0018a4917192a1c0a34`: green outer card, label and chip colours moved from Professional (`:first-child`) to Enterprise (`:last-child`). Readback identical.
- Chips were changed in the Designer in parallel ("Popular" on Enterprise, Professional "-20%" removed); not touched.
- Open: Figma cards and /pricing still highlight Professional; Joe to say whether to change them. Joe publishes.

### 21 Dec 2026 18:10 UTC — Research: pricing page vs competitors, and AI answers

- Doc for Jeff: https://claude.ai/artifact/WN8GQoQwgjv9TmSCjJnBTS (private until Joe shares it).
- Read the live /pricing (published 15 Dec 21:56 UTC) and the pricing pages of Envoy, Greetly, The Receptionist, Sine, Teamgo, ALICE (21 Dec). SwipedOn skipped (redirects to a blocked host).
- 9 AI-search buying questions: list prices found, but stale $22 / $38 / $39 / $99 / $82 figures from the old page and review sites, an "Enterprise $29" misread, and no AI add-on price.
- 8 ranked fixes in the doc. Open: Jeff to decide the Annually wording and the add-on name; facts for discounts, volume, data location and support levels ⚠.

### 21 Dec 2026 16:10 UTC — Figma: comparison modal check icons smaller
- Joe: "lets make the check circles smaller a bit". Component Compare / Check `4474:30` scaled 22 → 18 px; the 37 check cells in both modals (`4475:220`, `4475:348`) re-centred (padding-top 23). Figma only.

### 21 Dec 2026 16:00 UTC — Figma: plans comparison table modal
- Joe: "next lets design a price plans comparison table modal / reference: webflow / Rule: for now just lets design the modal in Figma not build it in Webflow". Mid-task: "when user click on info icon it should expand like this, show an example".
- Figma page "↳ Pricing Update" (`3221:9326`):
  - Modal `4475:220` (1280×944, clipped like a scrolling modal) inside Joe's `modal-overlay` `4465:27904` (auto-layout, so the modal, close button `4474:143` and scrollbar `4474:146` are absolute).
  - Sticky header row: Features | Essential | Professional (green tint and top bar) | Enterprise, with each card's "For …" label.
  - Groups: Pricing & usage (open), Visitor sign-in, Video reception, Integrations, Employees, AI Agent add-on, Billing (collapsed, green +).
  - Info icon on every row. Example open row: "Price per station / month" → "You pay for each active station, including stations that are offline. All prices are in USD." (help center: Subscriptions, free trial and prepaid credit).
  - Spec frame `4474:147` (x 3292, y 1224): same modal with all groups open, for content review.
  - Local components in `4474:29`: Compare / Check, Compare / Not included, Compare / Category header (Open/Closed, Title property), Compare / Info icon (Default/Open).
- Content comes from the live /pricing cards and the help center (prices, users, groups, AI Agent prices, prepaid bonus).
- ⚠ Open for Joe:
  - Essential "Groups" shows "—": the help center gives no group count for Essential.
  - "Video calls" appears twice (pricing row and Video reception feature row).
  - Only one row has explanation copy; the other info texts still need to be written from the help center.
- Screenshots: `production/pricing-page/comparison-modal-figma.png`, `comparison-modal-all-open-figma.png`.

### 21 Dec 2026 15:50 UTC — /pricing: FAQ expanded to 12 questions
- Joe: "also I think we need expand on the pricing faq, see the expanded accordion items from Envoy as example".
- FAQ section `a3840050-e42c-f225-8322-4e61274d9fe7`, list `03258b94-3526-0db0-a25e-97e6bef396b8`. 8 new `.accordion` items, same classes and icons as the old ones, ids `faq-btn-5..12` / `faq-panel-5..12`. The page's accordion script binds to every `.accordion-item`, so no script change.
- Order: free trial · cancel · per station · **station vs location** · prepaid credit · **AI Agent billing** · **payment methods** · **hardware / where to buy** · **supported devices** · **emergency message** · **badge printing** · **visitor payments**.
- Old answers updated to the KB "FAQ Subscription and Plans": Enterprise example ($327 for 3 stations), $7 per additional group, Essential = check-in only (no video calls), prepaid credit also covers the AI Agent and never expires.
- JSON-LD on the page: one object, `@graph` = SoftwareApplication (offers 29/49/109, unchanged) + FAQPage (12 Qs, same text as the page). Source: `production/pricing-page/pricing-jsonld.json`. Read back OK.
- Sources: help center articles on devices, free trial and prepaid credit, subscription and plans, emergency message, creating stations, printing badges, Stripe Terminal, Neat Frame/Board; the live /pricing page for AI Agent prices.
- Checked: Designer snapshot (all items styled like the old ones), `production/pricing-page/pricing-faq-designer.png`. ⚠ The collapsed/open behaviour can only be checked on staging after Joe publishes.
- ⚠ Notes:
  - "Billing is based on stations, not locations" is inferred from "we charge per active station"; the KB names no location fee.
  - Emergency message: the KB doesn't say which plans have it, so no plan is named.
  - Payment methods: the KB only names credit card and Microsoft Marketplace billing; invoices/bank transfer are not claimed.
  - Envoy's "bookable resources" is skipped: VFD has no such feature.
  - The KB says "AI assistant"; the page keeps "AI Agent" like the rest of the site.
- Not published.

### 21 Dec 2026 15:20 UTC — /pricing: AI agent add-on card matches Figma
- Joe: "also adjust the AI agent add-on to this design" (Figma `3221:9326`, card `4455:22158`).
- Both add-on cards: Annually `69f2ad7b-8560-5185-0227-fed7aef30fc6` and Monthly `4d66b655-2940-ee91-737f-c2534c5ada9a`.
  - New header text "Add on to any plan" (`.add_on_head`) and a panel (`.add_on_panel`, #171717, radius 20, padding 24). The text column and the price box were moved into the panel.
  - `cc_addon` combos on add_on_wrap, inner_wrap, pricing_title, price_sub_title, btn_main_wrap, price_wrap, ai_price_one/two, ai_price_txt, ai_pricing_txt. No global style changed.
  - Title "AI Agent" in both cards. Button "How AI agent works" (screen-reader labels too) → /ai-receptionist in both cards; the Monthly card used to link /free-demo-trial.
  - Icons hidden (visibility off): SVG `c9618243-…`, image `1d6ee0a9-…`.
- Checked: Designer snapshot and staging emulation at 1440, 820 and Pixel 7, with no horizontal overflow. At 1440 the price box is 512×180 and the button is 49 px, the same as Figma. Side by side: `production/pricing-page/ai-agent-card-figma-vs-webflow.png`.
- ⚠ Differences from Figma:
  - "+ $0.10/min" is SemiBold like "$9.99/mo"; Figma has it Bold.
  - The "-20%" chip in the Figma layers is hidden there, so it is not built.
  - Tablet and phone layouts are mine (Figma is desktop only).
- Not published.

### 21 Dec 2026 13:20 UTC — Integrations links shown in header and footer
- Joe: "please unhide in the navbar and in the footer the Integrations link, as we are ready to launch those pages".
- Navbar component `be3ac062-41ae-7f6d-def6-50c7d50cd600`: mega-link `771d9207-…` prop Show row → on; mobile item `250d3444-…` Visibility → visible.
- Footer component `1f050495-5a7d-c09a-95b2-350eb40510cd`: link `13ad801c-…` Visibility → visible.
- All point to page `6b19ccb2b49873dccd47445c` (staging /integrations, 200). ⚠ www /integrations is 404 until the next custom-domain publish. Not published.

### 21 Dec 2026 13:20 UTC — Client stories slider: title, arrows, 5-dot window, live counter (/pricing and homepage)
- Joe's mock: title over the slider, arrows to click through, at most ~6 dots that scroll, counter that follows the card count.
- **Title:** H2 "Stories from the front desk" in a new `client_reviews_titles` wrapper with the existing grey h3 under it (/pricing `193ad754-…`, homepage `0aa56053-…`). Alternatives offered: "Trusted at the front desk", "Real lobbies, real results".
- **Layout (combo class `cc_stories`):** holder padding-bottom 4.5rem; native Webflow arrows shown as 32 px square buttons bottom right; dots bottom left (`.slider-dots.cc_stories` 3.75rem wide, overflow hidden, 5 px gap); counter 5.25rem from the left.
- **Arrows:** Joe saw the chevrons at the top of the boxes. Cause: the site-wide margin-trim rule sets margin-top 0 on a first child, cancelling Webflow's `margin:auto` centring of the icon. Fix: `u-margin-trim-off` added to the arrows (combo on both chains), so they're centred in the Designer and live.
- **Dots:** first version showed 6 dots with shrunk edge dots; Joe didn't like it. Now 5 dots in the site's normal dot style: the active dot moves right to the 4th place, then the strip slides along; at the last card it takes the 5th place (4 inactive + 1 active). Tested 16 clicks at 1440 and Pixel 7.
- **Counter:** the script sets the bold number to the number of cards.
- **Homepage:** removed the head script that cloned the 16 cards 3× and the `nth-child(n+17)` dot hiding, and the old dot-sync script in the footer (the 12:16 entry's notes about clones and dot sync are outdated). /pricing: the dot-sync script is removed from embed `414ec69f-…`.
- ⚠ The dot window scrolls only with the script, so the Designer shows the first 5 dots. Not published.

### 21 Dec 2026 12:16 UTC — Client stories slider: endless loop on /pricing and the homepage
- Joe: after the last slide the "trusted by businesses" slider didn't loop back; it showed blank space.
- Cause: the native slider's mask is one card wide, and the other cards show through overflow. At slides 14, 15 and 16 of 16 no cards follow, so the row shows 3, 2, then 1 card before it jumps back. The homepage hides this by repeating the 16 cards 4 times (64 slides), so it only runs out after about 3 minutes.
- Fix: a script (`production/pricing-page/client-slider-loop.js`, 2.7 KB, no library) leaves Webflow in charge of autoplay, swipe, arrows and dots. It switches off Webflow's per-slide transform and places each card on a ring with the CSS `translate` property, so a card that leaves on one side joins the other end. Cards slide normally; one that crosses the seam starts beside its new place, so nothing sweeps across the row.
- Installed:
  - /pricing: appended to the section script embed `414ec69f-cb44-d53a-0d05-7ef1c31267c5`. The two existing scripts (card-height equalizer, dot sync) are unchanged.
  - Homepage `67581630da28ae25cc79b084`: page footer code, after the dot-sync script.
  - Both read back identical.
- Tests on published staging with the script injected:
  - 1440: autoplay through 20 steps keeps a full row; at least 4 cards fully in view, and the last card is followed by cards 1, 2, 3.
  - Pixel 7: 18 steps, always 2 cards or more in view.
  - Frame sampling across the 15→16→1 wrap and one step back from 1 to 16: every visible card moves one card width smoothly.
  - Homepage (64 slides) works the same.
- Screenshots: `production/pricing-page/slider-loop-before-after.png`, `slider-loop-after-pixel7.png`.
- Open: Joe to publish and check on staging. ⚠ It needs the CSS `translate` property (Safari 14.1+, Chrome 104+). Older browsers keep the old behaviour.

### 21 Dec 2026 11:45 UTC — /pricing: tab switcher matches the MS Teams page
- Joe: the /pricing toggle was bigger than on the Teams page, and Annually sometimes showed as not active.
- Tabs wrapper `b7e4f831-…713f` now has `data-vr="price-tabs"`. The cards CSS embed `76696481-…` copies the Teams tab rules: a 158×36 pill, 75×30 tabs, 12 px text, the current tab #15b878. The "*Save up to 20%" note is no longer absolutely positioned: it sits 8 px under the toggle, right-aligned, 12 px Bold #ababab. The cards start 24 px below it, and the Monthly cards get the same offset.
- Active tab: the same CSS fallback as on Teams. Annually is green when no tab link carries Webflow's current class (Designer, before the tabs script runs), and the highlight follows the visible pane. On staging, Webflow did set the current class at load and after scrolling, so the problem showed only where that class is missing.
- Test on published staging /pricing with the new CSS injected, at 1440 and Pixel 7: measurements identical to the Teams page; Annually stays green with no current class and no active pane. Readback identical (7,929 chars).
- Also checked: the Teams page CSS on staging is byte-identical to `teams-page-css.html` (the 07:50 check-icon fix is live on staging). That resolves the ⚠ below.

### 21 Dec 2026 07:50 UTC — /pricing: Teams card design, footnote in card footer, shared FAQ, centred check icon
- Joe asked to restyle the /pricing plan cards like the MS Teams page, move the footnote into the card footer, switch the FAQ to the shared FAQ component, and centre the check mark in its circle on every pricing card.
- **Cards (page `675dbe2fdf9032dc756b426d`):** all 6 cards (Annually and Monthly tabs) were re-classed to the Teams structure. The existing elements were reused, so the Btn/Main instances, links and list content are unchanged.
  - The animated border wraps and the plan icons are removed.
  - Professional has `data-plan="featured"` (green).
  - New labels in the strip: Essential "For simple visitor sign-in" (⚠ new copy), Professional "For growing businesses", Enterprise "For multi-location organizations".
  - The Annually footnote "*Effective monthly price with $1,000+ prepaid credit (25% bonus)" now sits in each card's footer. The old footnote bar `274f1b3e-…` is removed. Monthly has no footnote, as before.
  - Typo fixed: "Whats included?" → "What's included?" (Annually).
  - The section's DOM id is `pricing-plans`. The CSS is in the new embed `76696481-…` (file `production/pricing-page/pricing-cards-css.html`; readback identical).
- **FAQ:** the new section `a3840050-…` (`#pricing-faq`) copies the Teams FAQ structure (badge, h5 title, +/− icon, ARIA button/region), with the same 4 questions and answers word for word. The style embed `02a04fdf-…` holds the Teams accordion CSS plus list spacing (file `pricing-faq-css.html`). The page footer code holds the Teams "Accordion Code" script (readback identical). The old FAQ section (4 Card/FAQ instances) is removed; the component itself is untouched.
- **Check icon:** the tick sat 1 px right of and 0.2–0.4 px above the circle centre. It is now `left:.25rem; translateY(-70%) rotate(-45deg)`, which measures as centred at DPR 2/3/8. The fix is applied on /pricing and in the Teams CSS embed `c42d8879-…` (47,320 chars). The site-wide comparison cards use a centred SVG asset and were not changed.
- Mock test on staging /pricing (CSS and DOM injected) at 1440 and Pixel 7: cards 437 px wide, Professional green, the accordion opens and closes one item at a time.
- Open: Joe checks in the Designer and publishes. ⚠ The Teams embed readback was not compared in full; check it against the file on staging after the publish. Option: add FAQPage JSON-LD to /pricing. The old list-image embed `6e47a345-…` on /pricing no longer matches anything and could be removed.

### 20 Dec 2026 23:05 UTC — MS Teams page: setup guide buttons loop
- Joe chose "Loop around": up on step 1 goes to step 5, and down on step 5 goes to step 1, the same as the stack and the autoplay. Both buttons stay at full opacity at all times, including in the Designer.
- `teams-setup-slider.js`: removed the end stops, `data-at` and `aria-disabled`. CSS embed: removed the two dimming rules. ⚠ Figma `4448:21809` shows the up button at 50%; that state no longer applies.
- Local test at 1440, 820 and Pixel 7: 8 clicks each, including both wrap-arounds and the Enter key, all PASS. The footer readback matches, and the CSS embed readback is identical (47,314 chars).

### 20 Dec 2026 22:54 UTC — MS Teams page: setup guide up/down buttons
- Joe: add up/down navigation buttons to the setup guide, one card per click. Built from Joe's Figma frame `slider-buttons` `4448:21809`: 30px squares, radius 10, #232323 with a 1px #2a2a2a border, white caret, 8px apart, 12px right of the cards, centred on the stage.
- Uses the slider's native arrows (`33c9ff68-…383d` up, `…383f` down), restyled in the page CSS embed (`c42d8879-…`). The slider column is 787px (745px cards + 42px for the buttons), as in Figma `4448:21817`.
- `teams-setup-slider.js` (page footer) handles the clicks and Enter/Space itself. It stops at step 1 and step 5: the up button is at 50% opacity on step 1, as in Figma, and the down button on step 5. A click stops the autoplay.
- Webflow builds 3 or 5 dots depending on the width, because the stacked slides share one x position. So the script no longer syncs through Webflow's dots, and the hidden dot row is now display:none. That flaw was there before this change; it's fixed now.
- Phones (767px and below): the two buttons sit side by side, centred under the card stack.
- Local test at 1440, 820 and Pixel 7: 10 clicks each, plus the end stops and the Enter key: all PASS. Autoplay stays stopped after a click. At 1440 the buttons are at the Figma position (x +12 from the cards, y 258–326 in the 584px stage).
- Readbacks identical: the footer code and the CSS embed (47,803 chars). Review images are in `production/integrations-page/review-2026-12-20/`: `setup-arrows-figma-vs-build-1440.png` and `setup-arrows-pixel7-steps-1-2-5.png`.
- ⚠ Clicking a blurred neighbour card still wraps around (step 1 → step 5), and so does the autoplay. Only the buttons stop at the ends. ⚠ There is no mobile Figma frame for the buttons. ⚠ The 48px vs 80px side margin at 1440 comes from the site container and predates this change.

### 20 Dec 2026 22:35 UTC — MS Teams page: hero tooltips fixed in the Designer, dark theme
- Joe's Designer screenshot: the 5 empty tooltip spans showed as large dashed placeholder boxes over the icons and H1 ("Jeff will request to fix it").
- Removed the empty spans; added 5 TextBlocks in the wrapper `b34ec6c8-…` holding the names (`dd70b047-…`, `7e0f3853-…`, `3ec43f9d-…`, `06ac82ba-…`, `805512d2-…`; `data-tip`, aria-hidden). The text is hidden by CSS (font-size 0, transparent), so the elements aren't empty and the Designer draws no placeholder.
- Selectors are descendant (not `>`) in case the canvas wraps elements.
- Joe: dark theme tooltip: #171717 pill, white 12px SemiBold text, 1px #2a2a2a border, matching arrow, darker shadow.
- Local render at 1440 and Pixel 7: all 5 tooltips show over the right icon, hidden names invisible. Embed readback identical (45,175 chars). Review image `production/integrations-page/review-2026-12-20/hero-icon-tooltips-dark.png`.
- ⚠ The Designer canvas can't be screenshotted through the API; Joe to confirm the boxes are gone.

### 20 Dec 2026 22:26 UTC — Integration pages: OG images checked (no change needed)
- Joe: "for all the integration pages use open graph images that we uploaded to bunny".
- All 12 Bunny files `open graph images/open-graph-virtual-front-desk-integration-<slug>.png` return 200 image/png.
- Page settings already point at them: overview (`open-graph-virtual-front-desk-integrations.png`), Teams, Slack, WhatsApp, Outlook Calendar, Google Calendar, Okta, Entra ID, Stripe Terminal, Neat, REST API, Webhooks, MCP (draft). Set on 18 Dec 13:44 and 19 Dec.
- Staging (webflow.io) outputs the Bunny og:image on /integrations, /integrations/slack, /integrations/neat and /integrations/microsoft-teams.
- Live www: /integrations/slack still serves the old CMS page with no og:image; it updates when Joe publishes the custom domains (cutover).

### 20 Dec 2026 22:25 UTC — MS Teams page: hero icon tooltips; trial links go to Sign up
- Hero icon row: the image `71e78fb1-…` now sits in a wrapper `b34ec6c8-cb5b-c6c5-d03a-7e64bc856a44` (`data-vr="hero-logo-wrap"`) with 5 hover spans (`data-tip`, aria-hidden). Tooltips: Virtual Front Desk, Microsoft Teams, Microsoft Entra ID, Microsoft Azure, Microsoft Marketplace. Positions follow Figma 4307:5389. The img alt now says "Microsoft Marketplace".
- Page CSS: white pill tooltip above the icon with an arrow, fade in on hover; the first one is left-aligned so it doesn't run off a phone screen. Checked in a local render at 1440 and Pixel 7 (tap). Embed readback identical (44,742 chars). Review image `production/integrations-page/review-2026-12-20/hero-icon-tooltips.png`.
- Joe: Start Free Trial and pricing Get Started go where the navbar Sign up goes: `https://app.virtualfrontdesk.com/register`, new tab (live navbar link has target _blank).
  - Changed: hero Start Free Trial `b994f65e-…fcb18b`, pricing links `…574f`, `…577f`, `e11d9008-…474f`, `c3430415-…2e4e`, FAQ "Start a free trial" links `a0d5d6ae-…965c`, `ecc18afa-…161e`. Removed stale custom `href="/free-demo-trial"` attributes on `…574f` / `…577f`.
  - Unchanged: "Book a demo" links (hero and FAQ) still go to /free-demo-trial.
  - ⚠ The API readback doesn't show the new-tab flag; Joe to check one link in the Designer.

### 20 Dec 2026 21:51 UTC — MS Teams page: Annually tab highlighted when nothing is current
- Joe: "the annually tab is not active if out of scroll". Neither tab link had `w--current`, so the pill showed no active tab.
- Page CSS (embed `c42d8879-…`): when no link in the tab menu is current, the first link (Annually) gets the active style. The highlight also follows whichever pane has `w--tab-active`.
- Checked in the local mock: default, current class removed, nothing set, and Monthly clicked all show the right tab. Embed readback identical (42,215 chars).
- Joe confirmed in the Designer: "Tab looks right".

### 20 Dec 2026 21:43 UTC — MS Teams page: pricing glitch, toggle gap, header, capital chips
- Removed 6 empty list items in the Monthly lists that showed as stacked check icons.
- Note now 8 px under the toggle.
- Pricing header matches Figma 4307:6978: 12 px gaps, one-line 36 px title, 64 px to the toggle.
- Every chip on this page is uppercase. ⚠ Site-wide would mean changing the shared `tag_1` class; waiting for Joe to confirm.
- Embed readback identical.
- Open: ⚠ the pricing intro copy differs from Figma.

### 20 Dec 2026 21:31 UTC — MS Teams page: pricing cards restyled to Figma
- All 4 cards (Annually + Monthly) got a `plan-head` row: the "For …" label, plus a "-20%" chip on the Annually cards only. New price blocks ("$" + number + unit, no asterisk) replace the old ones. Enterprise lists start with "Everything in Professional +".
- Page CSS: Professional outer #15b878 / Enterprise #0f0f0f, inner #171717 panel, CSS-only check icons, footnote row. Embed readback identical. Details in the integrations CHANGELOG.
- Open: Joe checks in the Designer and Preview. ⚠ Figma's underlined "Everything in Professional" link is not built.

### 20 Dec 2026 21:18 UTC — MS Teams page: pricing tabs
- Native Webflow Tabs `701228aa-…7667`: the Annually pane holds the existing cards and note; the Monthly pane is a new grid at $49/$109 (live /pricing). Pill toggle CSS per Figma 4307:6986. Embed readback identical. Joe confirmed the trust bar.
- Open: hero icon tooltips, hero preload, ⚠ pricing card style vs Figma.

### 20 Dec 2026 20:56 UTC — MS Teams page: trust bar matches the new Figma layout
- Heading and text moved into a new first cell (`47097ad4-…ff56`) beside the three logo cells. The new copy is from Figma `4435:21122`. Page CSS embed updated; the readback is identical.
- Open: pricing tabs (Annually/Monthly; the live /pricing has $49/$109 monthly and $39/$87 annual), hero icon tooltips, hero preload.

### 20 Dec 2026 19:10 UTC — Teams page: overview intro split like Figma, video band CTA
- **Intro text** (Joe: "two separate text elements like in Figma"):
  - Webflow already had 2 Paragraph elements, but they showed no gap.
  - Figma `4307:5497` has one empty line between them, 18px Manrope Regular at 150%, #3d3f41, in a 546px column.
  - Matched with page-scoped CSS on `#overview .section_head_wrap > .section_text` (paragraph gap 1.6875rem). Embed readback is identical.
  - Local mock: 546 px wide, 400 weight, 27 px gap.
- **CTA "Explore Video reception"** (Joe): added to the Microsoft Teams video reception band (`cta_text_wrap` `c7101e89-…6001`).
  - New `btn_main_wrap` `f71c6acc-5378-2aa2-b8a1-94706ad4fcc5` links to `/video-reception`.
  - Same structure and classes as the "Explore Visitor Management" button: secondary, sr-only link text, aria-hidden label.
  - ⚠ The Figma band `4307:5536` has no button.
- 19:15 UTC: Joe confirmed both in the Designer: "Both look right".

### 20 Dec 2026 18:55 UTC — Teams page: walkthrough wizard built in #overview
- Joe: "Build walkthrough wizard". Figma section `4307:5492`, component `4344:1783`.
- **Images:** the 4 step screens were exported at 2× without tooltips from my Figma frame `4428:1515` and uploaded to Bunny `optimized/virtual-front-desk-teams-walkthrough-step-{1..4}-{960,1440,1920,2564}.webp` (18:34 UTC). 16 files: 404-checked first, PUT 201, sha256 verified through the CDN.
- **Webflow (draft page `6b26f0018a4917192a1c0a34`):**
  - The old video-reception video card in #overview was removed.
  - The wizard root `47776428-…` holds a stage with 4 lazy, srcset images and 4 HTML tooltips. Each tooltip has an h3, body text, an n/4 counter and real buttons.
  - CSS is appended to embed `c42d8879-…`; the readback is identical to `teams-page-css.html`.
  - The script is appended to the page footer after the Accordion and setup-guide scripts (readback OK). The source is `production/integrations-page/teams-walkthrough.js`.
  - Without the script (Designer), step 1 shows. Below 992 px the tooltip sits under the screen.
- **Joe, mid-task:**
  - The section is now white: page-scoped `#overview.section_light_contrast { background-color: #fff }`. The shared class is unchanged, and Figma has this section white too.
  - Step 3 now has a Back button, so steps 2–4 all have Back. ⚠ This differs from Figma, which hides Back on step 3.
  - Step 2 copy now says "The visitor finds their host" / "The visitor searches the employee directory, imported from Microsoft Entra ID, and taps the person they're visiting." Steps 1, 3 and 4 had no "they" phrasing. ⚠ The Figma tooltip copy has not been updated.
- **Local Playwright mock (1440 / 820 / Pixel 7):**
  - Next, Back and Done cycle through 1→4→1, and focus moves to the next button.
  - The no-script default shows step 1 only.
  - The tooltip is 340 px wide at 1440, as in Figma (box-sizing fixed).
  - Comparison: `production/integrations-page/review-2026-12-20/wizard-figma-vs-build.png`.
- ⚠ Not yet seen in the real Designer or Preview; element snapshots still fail.

### 20 Dec 2026 18:40 UTC — Teams hero still broken in the Designer: the whole page CSS was off
- Joe: "Still broken". In his screenshot the icon row was ~540 px wide instead of 219 and the buttons were stacked, so none of the page CSS was applying in the Designer, not only the poster rule.
- Likely cause (⚠ inferred): the 18:10 CSS comment contained the text `<picture>`. Inside a style tag a browser ignores it, but the Designer's embed parser most likely read it as a tag and dropped the stylesheet.
- Fix: the comment now says "picture element"; no `<` is left in the CSS except the style tags. Embed read back, identical to the file.
- **Rule for next time:** never write HTML tag names with angle brackets inside CSS or JS comments in a Webflow embed.
- 18:50 UTC: Joe confirmed in the Designer: "Hero looks right".

### 20 Dec 2026 18:25 UTC — Teams hero: Designer showed the laptop at full size
- Joe's screenshot ("something went wrong with the hero"): in the Designer at 1626 px the laptop rendered at its natural size, with a small empty box beside it. The text column was squeezed, so the buttons stacked.
- Likely cause (⚠ unverified, the snapshot tool still fails): the poster rules used child selectors (`.hero_img_live > picture > img`), and the Designer canvas probably wraps DOM elements, so they didn't match. The empty box is probably the `<source>`.
- Fix (page CSS embed, read back identical): rules now target `[data-vr="hero-poster"]` and `[data-vr="hero-poster"] img` (descendant), img gets `max-width: 100%`, and `source` gets `display: none`.
- Checked in Chromium with a wrapped variant at 1626: 614×567, as designed. Not yet confirmed in Joe's Designer.

### 20 Dec 2026 18:10 UTC — Teams page: clean hero cover on desktop, call cover kept on phones
- Joe: "Clean on desktop only".
- Bunny: `optimized/virtual-front-desk-teams-hero-laptop-clean-v2{,-960,-640}.webp` (1228/960/640 wide, q90). 404 checked on storage and the CDN, PUT 201 at 18:03 UTC, sha256 3/3 through the CDN.
- Webflow: the poster img `4e904d6e-…2300` now sits inside a new DOM `<picture data-vr="hero-poster">` (`cba6917e-37d6-e6d3-66a6-04eb6c1b98bf`), in `hero_img_live` `…22ff`.
  - Its first child is a DOM `<source media="(min-width: 992px)">` (`1a5fc976-ace7-1447-2092-d9ef92ee91a4`) with the clean srcset, sizes 38.375rem.
  - The img is unchanged (call cover, eager, fetchpriority high), so phones and tablets (≤991, where the video is hidden) keep the cover with the call.
- Page CSS: the poster rules moved from `.hero_img_live > img` to `> picture`; `mix-blend-mode: lighten` is now on the picture. Embed read back, identical to the file.
- Checked locally (Chromium): 1440 loads only the clean file; 820 and Pixel 7 load only the call cover. One image per viewport, same 1228×1136 box, so CLS is unchanged.
- ⚠ Designer snapshot tool still fails (`status:false`). ⚠ Not yet checked on staging that Webflow writes the DOM `<source>` tag cleanly (it's a void element).

### 20 Dec 2026 17:45 UTC — Teams page: icon badges no longer clip, AI band full-bleed, clean hero cover staged
- **Cropped icons** (Joe: "the icons in this section are cropped", then "icons are still cropped"):
  - Cause: the grey circle was `border-radius: 50%` on the img itself. With 19.5 px padding, browsers clip the image content to the inner curve, a 24 px circle, which cut off icon corners (stethoscope ear, factory corners).
  - Fix (page CSS embed `c42d8879-…`): the circle is now a radial-gradient background with `border-radius: 0`, on the industry (9) and licensing (4) badges. Reproduced and verified in Chromium.
  - Also swapped all 13 icon srcs to `optimized/virtual-front-desk-teams-icon-*-v2.svg`: the original Figma paths with `viewBox` (svgo had stripped it). Bunny: 404 before upload, PUT 201 at 17:32 UTC, sha256 13/13 through the CDN.
- **AI band `#vr-ai`** (Joe: fill the section instead of sitting right, and use the photo from /ai-receptionist "Answers specific to your building"):
  - img `77662c1e-…017f`: srcset `virtual-front-desk-teams-band-ai-knowledge-{960,1440,2160}-v2.webp` (q92, new, PUT 201 at 17:37 UTC, sha256 verified) plus the existing 2880 `virtual-front-desk-ai-receptionist-your-front-desk-knowledge-2.webp`. New alt text.
  - CSS: `object-fit: cover`, centred at every width (62% on phones); the contain rule above 1440 is removed for #vr-ai. The photo's dark left and bottom fade keeps the copy readable.
  - Checked with Playwright at 1440, 1920, 2560, 820 and Pixel 7.
- **Hero cover without the Teams pop-up** (Joe): clean laptop frame (t = 0 s of the hero scene) encoded as `virtual-front-desk-teams-hero-laptop-clean-v2{,-960,-640}.webp` (26/18/9 KB, q90, no banding at 1:1). **Not uploaded or swapped; waiting for Joe's OK.** Open question: phones don't play the video, so with this cover they would never see the Teams call.

### 20 Dec 2026 17:30 UTC — Teams page: setup guide shows the blurred stack in the Designer
- Joe saw an empty right column in the Designer and in Preview with custom code off. The Designer doesn't run page scripts, and the CSS hid every slide until the script ran.
- Page CSS (embed `c42d8879-…`) now has a CSS-only still of the stack for when the script isn't running: step 1 in the centre, step 5 peeking above, step 2 below, both blurred and faded. The mask fades top and bottom, and the stage is 584 px (same geometry as the script at 1440: section 784, card y255). Steps 3–4 and the dots are hidden in that state.
- The script sets `data-stack="on"` on the slider; every animated-stack rule is scoped to `[data-stack]`.
- The last slide is matched with `:nth-last-child(1 of .w-slide)`, because Webflow adds an aria-live div as the last child of the slider mask.
- Checked: Playwright at 1440/820/Pixel 7 with and without the script; Designer snapshot shows the three cards. ⚠ The MCP snapshot leaves out the blur and the mask fade; check them in the real canvas.
- Trade-off: with no script running, steps 3–4 can't be seen on the canvas (edit them via the Navigator ⚠).

### 20 Dec 2026 17:15 UTC — Teams page: setup guide rebuilt to Figma as a native Webflow slider
- Joe: the setup guide did not match Figma `4307:6860`; his annotation on `4307:6867` asks for "native webflow slider + custom code to make the cards switch"; step copy from the KB article.
- Webflow `#teams-setup` (`e489530c-…defbd17`):
  - new wrapper `[data-vr="setup-grid"]` (`a7587198-…`) holding the existing heading block (moved in, copy unchanged) and a native Slider `[data-vr="setup-slider"]` (`33c9ff68-…839`) with 5 slides;
  - each slide holds a card: green "0N" pill, h3 "Step N. …", bullet list with the KB copy (Enterprise Voice and the Step 4 setting names in bold);
  - the old `ol.teams_steps` (`…defbd0c`) and the "Read the full setup guide" button (`…defbd15`) are hidden, not deleted (neither is in Figma ⚠).
- Page CSS (embed `c42d8879-…`): copy column left (chip, 36/45 heading on 3 lines, 16/24 text); card stack right in a 584 px stage. Card #171717, 1 px border, radius 20, padding 20; 8 px green bullet dots. The previous and next cards sit 24 px above and below, blurred and faded. Black background, 100 px padding.
- Page footer code: new script (`production/integrations-page/teams-setup-slider.js`) after the accordion script.
  - It stacks the slides vertically and centres the active card.
  - Clicking a blurred card opens that step; Webflow's dots stay in sync.
  - Autoplay every 6 s while in view, paused on hover or focus. It stops after the first click and is off with reduced motion.
- Checked locally (Playwright, slider markup on staging /video-reception): matches Figma at 1440 (section 784, chip y264, heading y302, card y255 vs 256). 820 and Pixel 7 stack the copy above the cards; card switching and dot sync work.
- ⚠ Not verifiable until Draft is off: the published slider markup and the Webflow runtime on the real page. The 32 px container inset vs Figma 80 is a site-wide difference.
- Open: walkthrough wizard, hero icon tooltips, pricing tabs, hero preload.

### 20 Dec 2026 15:54 UTC — Teams page: licensing cards matched to Figma
- Joe: the licensing section did not match Figma `4307:6925` (centered 3-column cards without icons).
- Webflow `#teams-licensing` (`cf8e98af-…eecf1`): Figma icon badges (Bunny SVG, lazy) added at the top of the 4 cards: users-three, magnifying-glass, files, export. Copy unchanged; it already matched Figma.
- Page CSS (embed `c42d8879-…`):
  - background #EDEFF1; 100 px top and bottom padding;
  - left-aligned 36/49 heading in 616 px, breaking after "licensing" like Figma;
  - 18 px #676767 intro in 672 px, 16 px under the heading, 80 px above the grid;
  - 4 columns with 16 px gaps (2 below 992 px, 1 below 480);
  - white cards 236 px tall, radius and padding 20, 63 px badge, 12/10 px inner gaps, 21 px bold titles, 14 px grey text.
- Checked by Chromium render at 1440, 820 and Pixel 7: every measurement matches Figma at 1440. ⚠ Cards are 324 px wide instead of 308 (site-wide 48 px container inset).

### 20 Dec 2026 15:49 UTC — Teams page: industry cards rebuilt to Figma, each links to its solution page
- Joe: the industry section looked nothing like Figma, and each card should open its solution page.
- Webflow `#teams-industries` (`5e025b7a-…2331bb`): the 9 cards are now Link Blocks (`card_w_img cc-4col`, `data-vr="industry-card"`) linking to /solutions/professional-offices, healthcare, public-spaces, manufacturing, coworking, hospitality, retail, government and outdoor-stations. Each has its Figma icon (Bunny SVG, lazy, 24×24) above the existing title and text. The old div cards were removed after their text was moved.
- Page CSS (embed `c42d8879-…`), matching Figma `4307:6741`:
  - background #EDEFF1; 50 px top and 100 px bottom padding;
  - left-aligned 36/49 heading, 80 px above the grid;
  - 4 columns with 16 px gaps (2 columns below 992 px, 1 below 480);
  - white cards, 20 px radius and padding, 10 px gaps inside; 63 px #EDEFF1 icon badge;
  - title 16 px bold black; text 14/1.5 #676767;
  - a light hover lift and a green focus ring.
- Checked by Chromium render at 1440, 820 and Pixel 7: every measurement matches Figma (cards 208 px tall, heading line break the same). ⚠ Cards are 324 px wide instead of 308 because of the site-wide 48 px container inset (Figma 80).

### 20 Dec 2026 12:34 UTC — Teams page: bands back to a fixed height, copy fits (third pass)
- Joe rejected the growing band height (12:21): at wide screens the band no longer fit the viewport and the CTA needed a scroll. He asked for the /visitor-management approach.
- /visitor-management measured on staging: dark band `min-height: 720px` at 1280, 1440 and 2240 px wide, copy bottom-left in the 1344 px container, product image kept inside the container.
- Page CSS (embed `c42d8879-…`), ≥992px: the four bands are `height: 45rem` (720 px, Figma 721) with a black background. The 50vw min-height, flex stretch and `height: auto` overrides are removed. Up to 1440 px the image covers the band, pinned right. Above 1440 px it stays at its designed size (`object-fit: contain`): the tablet bands are centred, and the AI photo is pinned right so its black left edge blends in. Typography, text widths, 12px gaps, uppercase chip and left alignment are unchanged.
- Checked by Chromium render at 1000/1280/1440/1920/2240/2560 and Pixel 7: every band is 720 px tall, the copy sits 80 px above the bottom, titles are 2 lines, nothing overflows, and the tablets and AI chat card are fully visible. Phones are unchanged.
- ⚠ Between 992 and ~1180 px the title runs onto the tablet's left edge (the scrim keeps it readable). /visitor-management overlaps the same way at that width.
- Call-routing band: its image has only the background pattern, which matches Figma `4307:5679`.

### 20 Dec 2026 12:21 UTC — Teams page: band overflow on wide screens fixed (second pass)
- Joe's Designer (≈1700–2000 px wide) still showed copy spilling out of the bands, and the copy sat mid-band instead of at the left edge.
- Cause 1: the site style `.img_section_heading { height: 100vh; max-height: 60rem }`. My min-height (50 vw) passed that 960 px cap above 1918 px, so the copy overflowed. Fix: `max-height: none` on the four bands (≥992px).
- Cause 2: my flex column centered `.cta_wrap` (885 px wide) in the container. Fix: `align-items: stretch`, `width: 100%`. Copy now starts at the container edge, like Figma (x≈80).
- Band chips now 10px bold uppercase, like Figma.
- Checked by Chromium render at 1440/2000/2560: bands 721/1001/1282 px, copy 80 px above the band bottom, titles 2 lines, gaps 12. ⚠ Container inset is 48 px (site-wide) vs 80 in Figma.

### 20 Dec 2026 11:57 UTC — Teams page: band copy overflow and trust gap fixed
- Joe saw band copy spilling below the AI, visitor-management, call-routing and video-call bands after the image swap. Cause: the fixed band height from 11:46 plus the 48px site heading wrapping to 3–4 lines.
- Page CSS (embed `c42d8879-…`): bands use `min-height: max(50.07vw, 38rem)` (they grow with longer copy), Figma typography (36px/45 title, per-band text widths 507–598 px), 12px gaps, copy kept at the band bottom with flex.
- Trust section: heading 18px with 12px to the paragraph (Figma 4307:5452).
- Checked locally at 1000/1200/1440/1920 and Pixel 7 (titles 2 lines on desktop, gaps 12). ⚠ Re-check on the Teams page at ~1000px once Draft is off.

### 20 Dec 2026 11:46 UTC — Teams page: sharper images swapped in (Joe approved)
- 58 `-v2` WebPs uploaded to Bunny `optimized/` (404-checked first, sha256 verified through the CDN, 58/58).
- 18 images on `6b26f0018a4917192a1c0a34` now use them with srcset/sizes sized to how they display: 4 bands, 12 cards, 2 multi-location cards. No old file reference is left.
- Page CSS: desktop bands now follow the Figma 1440×721 aspect (721 px tall at 1440), so the image shows at real size and the tablet isn't cropped. On phones the video-call and visitor-management bands use `object-position: 90%` so the whole tablet is in view.
- Checked with a local render on staging /video-reception at 1440 and Pixel 7. Open: verify on the Teams page itself once Draft is off; hero icon tooltips.

### 20 Dec 2026 11:30 UTC — Teams page: AI section rebuilt, trust logos fixed, sharper images staged
- AI section `#vr-ai` (`b47629e4-…0e0`) rebuilt from Figma `4307:6315` with the /ai-receptionist structure and 3 cards. Band height follows the 1440×721 image on desktop.
- Trust logos (`#teams-trust`) were 0×0 (viewBox-only SVGs under the global `height: 100%`). Now a 3-cell bordered grid like Figma `4307:5452`, white logos. CSS only.
- Images (Joe: pixelated, banding): re-exported 4 bands at 2×, 12 cards at 3×, 2 multi-location cards at 2× from Figma. Encoded as WebP: bands q95 at 960/1440/2160/2880, cards q92 at 590/786/1179, multi-location lossless at 624/936/1248 (lossy WebP stripped Figma's dither and caused the stripes). Comparison sheets in `production/integrations-page/image-review-2026-12-20/` (not committed).
- Open: Joe's OK → Bunny upload (`-v2`) → swap src/srcset/sizes and lock desktop band height to 1440:721. Hero icon tooltips not started.

### 20 Dec 2026 10:17 UTC — Teams hero matched to Figma; chip as a tab
- Hero: Figma icon row replaces the text pills (Bunny SVG). H1 46px with the Figma line breaks. Laptop 614px beside the copy, at the Figma position.
- "Best replacement" chip is now a top tab with black text. The multi-location heading stays on one line (Joe).
- Open: AI section, pricing tabs, setup slider, hero preload. The page is still Draft, so staging 404s.

### 19 Dec 2026 22:56 UTC — Teams page: multi-location image inset, Best replacement chip
- CSS: multi-location image inset 20px from the left and top, bleeding off the right edge, as in Figma. New "Best replacement" chip `d9b5b396-…` on the Teams Displays VFD card.
- Joe is switching Draft off himself, which fixes the staging 404.

### 19 Dec 2026 22:50 UTC — Teams page: visuals, Figma fixes, staging 404 cause
- Staging 404: page `6b26f0018a4917192a1c0a34` is still Draft. Switching Draft off + Joe publishing fixes it (same on production).
- Visuals uploaded to Bunny and swapped in; hero poster/video; CSS fixes for cards, bands, multi-location, hero buttons + pulsing dot.
- Rule added to CLAUDE.md: compare every Webflow build with Figma before handing over.
- Open: AI section rebuild, pricing tabs, setup slider, Best replacement chip, hero preload. Details in production/integrations-page/CHANGELOG.md.

### 19 Dec 2026 22:11 UTC — MS Teams page built in Webflow (copy and structure, draft)
- Page `6b26f0018a4917192a1c0a34`, `/integrations/microsoft-teams`, is still a draft and not published.
- All sections are rewritten from the Figma frame `4307:5372`. New sections: trust bar, multi-location, industries, setup guide, licensing, pricing.
- FAQ: 13 items in Jeff's order, with real buttons. FAQPage + BreadcrumbList JSON-LD added.
- Page CSS embed re-scoped:
  - dark cards for the new dark sections;
  - pricing shows the check icon on both plans.
- Webflow audits: page settings 0, invalid styles 0. Accessibility: 2 decorative background images need "Decorative" ticked. Performance: only the known site-level CookieYes/GTM findings.
- Open:
  - visuals (needs Joe's OK before Bunny);
  - hero LCP preload;
  - Playwright on staging;
  - link the overview Teams card.
- ⚠ The pricing intro is my text. Not verified that the trust-bar logos (Siemens, Ricoh, Allstate) use Teams for reception.
- Details: `production/integrations-page/CHANGELOG.md`.

### 19 Dec 2026 21:20 UTC — Staging check after the cutover publish (20:47 UTC)
- 200: `/integrations` and all 10 pages under `/integrations/`. 404 (expected): `/integrations/mcp` (draft) and `/integrations/microsoft-teams` (not built yet).
- On each page:
  - Titles, OG images (Bunny) and canonicals (`https://www.virtualfrontdesk.com/integrations/...`) are correct.
  - No links to `/untitled`, `/microsoft-teams-integration` or the old CMS template.
- All 26 Bunny images used on these pages return 200. The Stripe Terminal slider markup is present.
- Playwright check at Pixel 7 and 1440: no horizontal overflow, no broken eager images.
  - The only JS error is the CookieYes "website URL has changed" warning, which only appears on the webflow.io domain.
- The "More integrations" Teams card on the Slack, WhatsApp and Neat pages links to `/integrations/microsoft-teams`. That's correct once the page exists; until then it is a 404.
- ⚠ To eyeball: the overview hero chips look cut off ("Slac", "Okt") at 1440. The chip boxes are sized to fit the text, so it is probably the dash-pattern overlay or mask in the hero art.

### 19 Dec 2026 21:10 UTC — Folder renamed, static integration pages un-drafted
- Joe renamed folder `6b252c5c59ce6d0952cdfb63` to "integrations", slug `integrations` (20:43 UTC). The API confirms it.
- Un-drafted 11 pages (Claude, 20:44 UTC). `bulk_update_pages` was refused (403 insufficient_permissions), so it was one `update_page_settings` call per page:
  - the overview `/integrations`
  - `/integrations/` slack, whatsapp, outlook-calendar, google-calendar, okta, microsoft-entra-id, stripe-terminal, neat, rest-api, webhooks
- MCP stays a draft. Nothing was published.
- The overview's Microsoft Teams card has no link (linkType none), so nothing points at the dropped `/microsoft-teams-integration`.
- Next: Joe publishes. Then check `/integrations`, `/integrations/slack`, `/integrations/stripe-terminal`. `/integrations/microsoft-teams` returns 404 until the new page is built.

### 19 Dec 2026 21:05 UTC — Dropped the /microsoft-teams-integration redirect
- Joe doesn't need the `/microsoft-teams-integration` slug. No 301 will be added; the URL returns 404 after the next live publish.
- CUTOVER.md steps 3, 6 and 8 updated to match.

### 19 Dec 2026 21:00 UTC — Checked Joe's 20:40 publish
- The publish went to **webflow.io staging only**. The custom domains still serve the 15 Dec 21:56 build (Cloudflare HIT, last-modified 15 Dec).
- Staging after the collection deletion:
  - `/integrations`, `/integrations/microsoft-teams`, `/microsoft-teams-integration`, `/untitled/slack` all 404. Expected: the static pages and the overview are drafts.
  - `/features` 200. No links to `/integrations/*` on /, /features, /api, /neat, /video-reception or /pricing.
- Live www still serves the old CMS pages (`/integrations/microsoft-teams`, `/integrations/slack` 200) and the empty `/microsoft-teams-integration` page.
- Folder `6b252c5c59ce6d0952cdfb63` is still slug `untitled`, not renamed yet.
- Risk: a live publish now would take every `/integrations/*` URL to 404. Finish the cutover first (folder rename, un-draft).

### 19 Dec 2026 20:55 UTC — Integrations collection deleted (verified)
- Joe deleted the Integrations CMS collection in the Designer, after the unblock below.
- Verified with `get_collection_list`: it is gone. Remaining collections: Blog Posts, Authors, 3× Knowledge base, Knowledge base articles Copy.
- The template page went with it.
- Folder `6b252c5c59ce6d0952cdfb63` is still "integrations-static" with slug `untitled`, so the static pages would resolve under `/untitled/…`.
- Next: Joe renames the folder slug to `integrations` (no API action exists). Then the MS Teams page gets built as a draft in that folder (slug `microsoft-teams`).

### 19 Dec 2026 20:45 UTC — Unblocked deleting the Integrations collection
- Joe's delete failed: "This collection has fields used by either a Collection List on the site or inside a Collection Page".
- Found one Collection List: the "More integrations" list (source `related-integrations`) on the Integrations Template page (`6b19b088ae44d27fbbc564f7`).
- None on the homepage, /features, the overview page, or the Slack and Stripe Terminal static pages.
- **Removed the template page's content block** `716d911b-…3851` (`pages int_page intd_page`). It held all the bound elements and that list.
  - Navbar, footer and Custom Code are kept. Classes are kept, so the static pages are unaffected.
  - The template page is deleted with the collection anyway.
  - Rollback: backup `6b26e90a4c314ceb5b2cbd1a`.
- Next: Joe retries Delete collection. If it is still blocked, use View Connections to list what is left.

### 19 Dec 2026 20:35 UTC — Audit access confirmed, speed rule added, cleanup prep
- Confirmed that the Webflow MCP audit tools work on this site:
  - `performance_audits_tool` (render-blocking scripts, Google Tag Manager, duplicate libraries).
  - `audit_tools` (accessibility, page settings, invalid styles, asset alt text).
  - Test run on the Slack static page: 0 accessibility issues; 1 missing schema markup.
  - Site performance audit: CookieYes render-blocking (high, stays for legal reasons); Google Tag Manager GTM-57W9VM3 171 KB, 3 referenced scripts (medium).
- Added `CLAUDE.md` with Joe's standing rules:
  - New pages are built for PageSpeed Insights, mobile first.
  - Every asset is served optimized from Bunny.
  - Pre-handoff audit checklist.
  - Read this log before each task and write an entry after each one.
- Started this site-wide log.
- **Integrations CMS collection:** not deleted.
  - The Webflow API/MCP has no action to delete a collection.
  - Took site backup `6b26e90a4c314ceb5b2cbd1a` so Joe can delete it in the Designer safely.
- **Empty page** `microsoft-teams-integration` (`6b219407190bb3184f315f56`): already deleted in the Designer (the API returns 404 for it).
  - It is still live until the next publish.
  - 301 from `/microsoft-teams-integration` to `/integrations/microsoft-teams` still recommended.

### 19 Dec 2026 — Jeff's review and FAQ price fix (Figma)
- Jeff's note checked: all his text edits are in, licensing matches the KB, prices match the live /pricing page.
- FAQ cost answer now shows list and effective prices. Details in the integrations CHANGELOG, commit 4e6ae25.

### 18 Dec 2026 — MS Teams page design and integrations migration prep
- Many Figma rounds on the MS Teams page: FAQ, industries, pricing, multi-location, walkthrough, the Teams call UI, and the clickable walkthrough component. See the integrations CHANGELOG.
- 11 static integration pages and the static overview built as drafts. See CUTOVER.md.
