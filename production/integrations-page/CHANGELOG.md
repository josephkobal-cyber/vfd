# Integrations landing page (Figma) — change log

Figma file `qK3KyrNBtBinTTvl8DsFYP` (VFD UX/UI Showcase 2026), page "↳ Integrations" (`3458:46117`).
Figma entries are design only. Entries marked **Webflow** changed the Webflow site; none of these changes is published, because Joe publishes.


## 25 Dec 2026 20:23 UTC: MS Teams page, every card's copy fills the card width (Joe: "Fix all Teams cards")

- **Webflow**, CSS embed `c42d8879-…`: the industry/licensing-only rule from 20:13 UTC is replaced by `.card_w_img .card_text_home_industry, [data-vr="industry-card"] .card_text_home_industry { text-wrap: wrap; }`.
  - This covers all 42 card paragraphs on the page: the feature cards under the four bands, devices, the Teams Displays comparison, multi-location, industries, licensing and both pricing panes. Checked in Chromium: no card paragraph keeps `pretty`.
  - Left as they are on purpose: setup-step titles and the pricing note (`balance`), plus one-line labels.
  - The embed is on this page only, so no other page changes. ⚠ Safari not checked here.
- Upload read back: identical to `teams-page-css.html`. Not published.

## 25 Dec 2026 20:19 UTC: MS Teams page, pricing header left-aligned on phones; title wraps normally (Joe)

- **Webflow**, CSS embed `c42d8879-…`, ≤767 px (`#teams-pricing`):
  - `.section_heading_centered`: `align-items: flex-start; text-align: left`. The PRICING chip moves from x 163 to 18 (iPhone 14 width), level with the title and intro.
  - Annually / Monthly switch (`.w-tab-menu`): `margin-left: 0; margin-right: auto`, so it starts at x 18, not centred. The prepaid note `.teams_price_save` is also left-aligned (it isn't in the live pane right now).
  - Title h2: `text-wrap: wrap`, which overrides the section's `text-wrap: balance`. Balance evened the lines out to "Microsoft Teams / reception / software pricing" (224/132/221 px). Now it reads "Microsoft Teams / reception software / pricing" at 390 px, and "Microsoft Teams reception / software pricing" at Pixel 7.
- Before/after: `screens/teams-pricing-header-mobile-before-after-2026-12-25.png`. Tablet and desktop are unchanged.
- Upload read back: identical to `teams-page-css.html` (49,085 chars). Not published.

## 25 Dec 2026 20:13 UTC: MS Teams page, "Best replacement" tab left on phones; card copy fills the card width (Joe)

- **Webflow**, CSS embed `c42d8879-…`, approved by Joe from the before/after (`screens/teams-best-chip-mobile-before-after-2026-12-25.png`):
  - At ≤767 px, `[data-vr="best-chip"]` is `right: auto; left: 1.625rem`. The tab's left edge sits on the card text line (6 px card padding + 20 px text padding). At Pixel 7 the tab and the card text both start at x 45. Tablet and desktop keep the tab on the right.
- **Webflow**, same embed: the industry and licensing card copy (`#teams-industries` / `#teams-licensing .card_text_home_industry`) is `text-wrap: wrap`.
  - The cause was the global `p` and `.u-text-style-main` rules, which set `text-wrap: pretty`. Safari evens out every line with it, so the lines stopped well short of the card edge (Joe's iPhone screenshot). Chromium already filled the lines, so the change is invisible there.
  - ⚠ Not checked in Safari here (no WebKit in this container). Joe to check on his iPhone after publishing.
- Upload read back: identical to `teams-page-css.html` (48,679 chars). Not published.

## 25 Dec 2026 19:58 UTC: MS Teams page, call-routing band cropped on phones; device chips left-aligned (Joe)

- Call-routing band (`#vr-routing`), approved by Joe from the before/after: CSS embed `c42d8879-…`, ≤767 px: `clip-path: inset(0 0 13rem 0); margin-bottom: -13rem` on `.section_img`.
  - The image keeps its 30rem size (pattern unchanged); only the plain black below the pattern is cut, so the band is 208 px shorter.
  - A height change alone doesn't work: the global `.section_img` has `min-height: 30rem`, and with `cover` a shorter image scales the whole picture down.
  - Upload read back: identical to `teams-page-css.html` (48,195 chars).
- Devices section chips (`.teams_chip_row`, native class), small breakpoint: `justify-content: flex-start`. They now line up with the left-aligned heading on phones; tablet and desktop stay centred. Checked at Pixel 7 (heading and both chip rows start at 19 px). Screen: `screens/teams-devices-chips-left-pixel7-2026-12-25.png`.
- Not published.

## 25 Dec 2026 19:52 UTC: MS Teams page, tablet centred in the video-call and visitor-management bands on phones (Joe)

- Problem: on phones `#vr-live` and `#vr-workflow` used `object-position: 90% center`, so the tablet sat about 34 px right of centre on a Pixel 7.
- CSS embed `c42d8879-…` (`teams-page-css.html`):
  - ≤767 px: `object-position: calc(50% - 15.75rem) center`. The image is 30rem tall there (about 958 px wide) and the tablet centre is at 76.25% of its width, so the tablet is centred at every phone width.
  - 768–991 px: 90% → 100% (as far right as the image allows without a gap).
- Upload read back: identical to `teams-page-css.html` (47,931 chars). Checked at Pixel 7 and 360 px: equal margins left and right. Screen: `screens/teams-bands-tablet-centred-2026-12-25.png`. Not published.
- Proposed, waiting for Joe's OK: on phones, crop the call-routing band (`#vr-routing`) image to its dash pattern (top 17rem). Before/after: `screens/teams-routing-band-mobile-before-after-2026-12-25.png`.

## 25 Dec 2026 19:41 UTC: MS Teams page, walkthrough tooltip on mobile and tablet (Joe)

- Problem: at 991 px and below the tooltip sits under the tablet screen. Its shadow (0 18px 44px) was clipped by `.u-container` (overflow hidden), so a cut-off grey band showed under the card.
- CSS embed `c42d8879-…` (`teams-page-css.html`), in the `max-width: 991px` block: `[data-vr="wz-tip"] { box-shadow: none; background-color: #edeff1; }`. The tooltip is now the same grey as the stage behind the tablet.
- Desktop (the tooltip floats over the screen) keeps the white card and its shadow.
- The upload matches `teams-page-css.html` exactly (read back, 47,567 chars). Checked on a live copy at Pixel 7. Screen: `screens/teams-walkthrough-tip-pixel7-2026-12-25.png`. Not published.
- ⚠ The Designer shows the desktop styles (the tooltip is embed CSS); not checked there.

## 25 Dec 2026 19:28 UTC: /integrations overview, shadow under the mobile category bar (Joe)

- `.int_nav` small (≤767 px): `box-shadow: 0 6px 16px -8px rgba(9,9,9,0.18)`. The shadow is soft and only shows below the bar. Tablet and desktop are unchanged.
- Checked on a live copy at Pixel 7. Screen: `screens/overview-sticky-nav-shadow-pixel7-2026-12-25.png`. Not published.

## 25 Dec 2026 19:26 UTC: /integrations overview, sticky category bar sits flush under the navbar (Joe)

- `.int_nav` at medium (≤991 px, so phones too): `top` 4.5rem → 4rem.
  - The fixed navbar is 65 px tall and the bar stuck at 72 px. In the 7 px gap, the page content showed while scrolling.
  - The bar now sticks at 64 px; the navbar (z-index 1000) covers the 1 px overlap, so no seam shows.
- Desktop (sidebar, `top: 6.5rem`) is unchanged.
- Checked on a live copy at Pixel 7 and 820 px: navbar bottom 65, bar top 64. Screen: `screens/overview-sticky-nav-pixel7-after-2026-12-25.png`. Not published.

## 25 Dec 2026 19:21 UTC: /integrations overview hero, mobile adjustments (Jeff via Joe)

All changes apply at the small breakpoint (≤767 px) only; tablet and desktop are unchanged. Native classes only, no embed. Not published.
- **Integration icons bigger and all visible:**
  - `.int_chip` small: `transform: scale(1.4)`, `transform-origin: 0 0`. The artwork is scaled 0.6 on phones, so chips now show at 0.84× instead of 0.6× (logo 26 px, label about 10 px).
  - New combo `.int_hero_art.int_art_ov` (overview only) small: `top: 3rem`. Applied to element `2552bf0e-…ca0e`. It moves the artwork below the navbar: before, Slack and Okta sat under the navbar and only 3 icons were visible.
  - The base `int_hero_art` is not changed, because the 11 detail pages use it with `intd_hero_art`.
  - `.int_hero_container` small: `padding-top` 16rem → 18.5rem, so the chip still clears the artwork.
- **Start Free Trial full width:** `.int_hero_btns` small: `flex-direction: column`, `align-items: stretch`, `width: 100%`. The button is now 375 px at Pixel 7 (was 164).
- **Smaller gaps between chip, H1 and description:** combo `.hero_title.u-text-style-h1.int_hero_title` small: margin-top and margin-bottom 0. This removes the 16 px margin from the shared `hero_title` class. Chip→H1 and H1→description are now 16 px each (were 32 px). Description→button is unchanged.
- Checked on a live copy with the same CSS at Pixel 7 and 360 px. Screens: `production/integrations-page/screens/overview-hero-pixel7-before-2026-12-25.png` and `-after-…png`.
- ⚠ At 360 px the WhatsApp label runs past the screen edge ("Whats"). It already fades out by design.
- ⚠ Not compared with a Figma mobile frame, and not checked in the Designer.
- MS Teams page: its hero buttons are already full width on phones (354 px at Pixel 7). No change.
- New rule in CLAUDE.md: on phones the main hero CTA is always full width.

## 21 Dec 2026 21:53 UTC: **Webflow** — Enterprise label "For multiple locations"

- Was "For multi-location organizations", which hit the "Popular" chip. Changed on both tabs of /pricing and the MS Teams page; fits on one line down to 360 px. Not published.

## 21 Dec 2026 21:00 UTC: **Webflow** — Teams Displays card copy synced to the MS Teams page

- Homepage and /video-reception: the paragraph and the list title now use the MS Teams page wording ("Since September 3, 2025, Microsoft Teams Displays no longer receive software updates. Time to upgrade to a better solution." / "Microsoft Teams Displays limitations:"). Not published.

## 21 Dec 2026 20:20 UTC: **Webflow** — /video-reception Teams Displays image

- Page `6ae05237…c900`, img `427703c2-…d442` now uses Bunny `optimized/ms-teams-display-v2.webp` with the new alt (no width/height, which distort it at 1440). Not published.

## 21 Dec 2026 20:16 UTC: **Webflow + Bunny** — Teams Displays card image (Teams page + homepage)

- New file on Bunny `optimized/ms-teams-display-v2.webp` (1242×644, WebP q92, 46.9 KB), exported at 2× from Figma `4307:6580`: ThinkSmart View with the "Welcome to Acme Inc." screen. 404-checked, PUT 201, sha256 verified through the CDN; nothing overwritten.
- Teams page img `427703c2-…d442` and homepage img `f8b0cef9-…1cd5` now use it, with a new alt. Width/height 1242×644 only on the Teams page; on the homepage they distorted the image at 1440 (no height auto there), so they were removed. Not published.

## 21 Dec 2026 19:25 UTC: **Webflow** — pricing cards: smaller type (Joe)

- Page CSS embed `c42d8879-…`: plan title 36 → 30 px (phones too; the 32 px phone override is removed), subtitle 18 → 16 px, feature list items 16 → 14 px. Line heights unchanged (1.25 / 1.5 / 1.8). Embed readback identical (47,357 chars).
- Same change on /pricing (see that changelog). ⚠ Designer snapshot failed (no response from the canvas); not checked visually yet.

## 21 Dec 2026 19:02 UTC: **Webflow** — pricing: Enterprise is the green, highlighted plan (Jeff)

- Jeff: "Please highlight with green the Enterprise plan at 109 as being the most popular plan instead of professional."
- Page CSS embed `c42d8879-…`: the 3 highlight rules (green outer card, dark label text, dark chip) now target `.card_w_img:last-child` (Enterprise) instead of `:first-child` (Professional), on both tabs. Professional is now the #0f0f0f card. Embed readback identical (47,350 chars).
- In the Designer at the same time (not by Claude): the Professional "-20%" chip was removed and the Enterprise chip now reads "Popular". Left as is.
- Designer snapshot (Annually): `review-2026-12-20/pricing-enterprise-green-designer.png`. The Monthly pane can't be snapshotted while hidden; same rule, same two-card grid.
- ⚠ Figma 4307:7035 / 4307:7110 still shows Professional green. ⚠ /pricing and the comparison modal still highlight Professional.

## 21 Dec 2026 13:20 UTC: **Webflow** — "Integrations" links shown again in the header and footer (not published by me)

- **Joe:** "please unhide in the navbar and in the footer the Integrations link, as we are ready to launch those pages".
- Reverses the 15 Dec 19:45 entry: mega-link `771d9207-…` Show row → on; mobile item `250d3444-…` and footer link `13ad801c-…` Visibility → visible. Read back: all visible, all link to `/integrations` (`6b19ccb2…`).
- ⚠ www `/integrations` returns 404 until Joe publishes to the custom domains.

## 21 Dec 2026 07:50 UTC: **Webflow** — pricing check icon centred

- Joe: the check mark was not centred in its circle. It sat 1 px right and 0.2–0.4 px high. The `li::after` rule is now `left:.25rem; margin-top:0; transform: translateY(-70%) rotate(-45deg)`, which measures centred at DPR 2, 3 and 8. Written to CSS embed `c42d8879-…` (47,320 chars). The same fix is on /pricing; see `production/pricing-page/CHANGELOG.md`.

## 20 Dec 2026 23:05 UTC: **Webflow** — setup guide buttons loop

- Joe: the buttons loop like the stack (step 1 up → step 5, step 5 down → step 1). The end stops and the dimmed state are removed from the script and the CSS. Tested at 1440, 820 and Pixel 7: all PASS. Readbacks identical (CSS 47,314 chars).

## 20 Dec 2026 22:54 UTC: **Webflow** — setup guide up/down buttons

- The native slider arrows are restyled as Joe's Figma buttons (`4448:21809`): 30px, #232323, 1px #2a2a2a, 12px right of the cards, 8px gap. The slider column is now 787px, with padding-right 42px.
- `teams-setup-slider.js` handles the arrow clicks and Enter/Space and stops at steps 1 and 5 (`data-at`, `aria-disabled`; the end button is at 50% opacity). It no longer depends on Webflow's dots, which Webflow builds as 3 or 5 depending on the width, and the dot row is hidden.
- Phones: the buttons sit side by side at the bottom centre. Tested at 1440, 820 and Pixel 7: all PASS. Footer and embed readbacks identical (47,803 chars).

## 20 Dec 2026 22:35 UTC: **Webflow** — hero tooltips: no Designer boxes, dark theme

- Empty tooltip spans showed as dashed placeholder boxes in the Designer. Replaced with 5 TextBlocks that hold the names (hidden by CSS), descendant selectors.
- Tooltip restyled dark (Joe): #171717, white text, 1px #2a2a2a border and arrow. Embed readback identical (45,175 chars). ⚠ Joe to confirm in the Designer.

## 20 Dec 2026 22:26 UTC: **Webflow** — OG images on all integration pages checked (no change)

- Joe asked for the Bunny OG images on every integration page. All 13 pages (overview + 12) already have their own `https://cdn.virtualfrontdesk.com/open%20graph%20images/…` image in page settings; all 12 integration files return 200 image/png, and staging outputs them as og:image. Live www shows them after Joe's next custom-domain publish.

## 20 Dec 2026 22:25 UTC: **Webflow** — hero icon tooltips; trial and Get Started links go to Sign up

- **Hero icon tooltips** (Joe): wrapper `b34ec6c8-cb5b-c6c5-d03a-7e64bc856a44` around the icon row image with 5 hover spans named Virtual Front Desk, Microsoft Teams, Microsoft Entra ID, Microsoft Azure, Microsoft Marketplace (Figma 4307:5389 tile positions). CSS-only tooltips in the page CSS embed; readback identical (44,742 chars). Image alt updated to "…and Microsoft Marketplace".
- **Links** (Joe: "start free trial should navigate to the same link as sign up in the navbar" / "get started on the pricing cards same"): 7 links now go to `https://app.virtualfrontdesk.com/register` in a new tab: hero Start Free Trial, the 4 pricing Get Started buttons, 2 FAQ "Start a free trial" links. Book a demo links unchanged.

## 20 Dec 2026 21:51 UTC: **Webflow** — Annually tab always shows as active

- Joe: "the annually tab is not active if out of scroll, fix it". In the Designer, neither tab link carried Webflow's `w--current` class, so the toggle pill showed no active tab.
- Page CSS fallback (embed `c42d8879-159b-4fa5-b6dd-116859b8b38d`), right after the `.w-tab-link.w--current` rule:
  - If no link in the menu has `w--current`, the first link (Annually) gets the green active style.
  - The active style also follows the pane that has `w--tab-active` (pane 1 → Annually, pane 2 → Monthly).
- Local mock: default, current class removed, nothing set, and Monthly clicked all PASS. Embed readback identical (42,215 chars).
- ⚠ The Tabs element's default tab isn't readable through the API. If the canvas still opens with no pane visible, set it to Tab 1 in the Designer's Tabs settings.

## 20 Dec 2026 21:43 UTC: **Webflow** — pricing fixes from Joe's Designer check

- **Stacked check icons (Monthly tab):** the Monthly lists still held 6 empty list items left over from the 20 Dec 21:18 rebuild. They had no height, so their CSS check icons piled up.
  - Removed: `b1cd24c4-…1a03/1a04/1a05` and `077381ca-…53a7/53a8/53a9`.
  - Both Monthly lists now hold the same 10 / 12 items as Annually.
- **Toggle → note gap** (Joe: "we need smaller gap there"): the "*Save up to 20%…" note now sits 8 px under the pill (was 20 px). The Monthly grid offset is 3.125rem, so the cards start at the same height on both tabs.
- **Pricing header vs Figma 4307:6978** (Joe: chip-to-heading gap):
  - The shared heading class gave an 8rem bottom margin and its own spacing. Now it has a 12 px gap.
  - Chip: 65×26, 10px Bold, 6/12 padding.
  - Title: one line, 36/45 Bold, 792 px column.
  - Intro: 16px Medium, white 80%, 672 px column.
  - 64 px from the intro to the toggle, as in Figma (was 128).
  - Mock at 1440: chip y64, title y102, intro y159, toggle y271. These are the same offsets as Figma (0/38/95/207).
- **Chips in capitals** (Joe: "the chip text should be capital globally"): `.tag_1 { text-transform: uppercase; }` in this page's embed, so every chip on this page.
  - ⚠ The rest of the site isn't changed: that would mean editing the shared `tag_1` class, which the house rules keep untouched unless Joe confirms.
- Embed readback identical (41,655 chars). Comparison image: `review-2026-12-20/pricing-header-figma-vs-build.png`.
- ⚠ The intro copy differs from Figma. Figma: "Allow Virtual Front Desk to call into Teams, connect Microsoft Entra ID, import your Teams users, check their settings and add them to a station button." Build: "The Microsoft Teams integration is included from the Professional plan. …". Not changed; Joe to choose.

## 20 Dec 2026 21:31 UTC: **Webflow** — pricing cards restyled to the Figma card design

- **Figma 4307:7035 / 4307:7110** (inside section 4307:6976): an outer card with a plan label strip and a chip, then an inner #171717 panel.
- **Structure, all 4 cards (Annually + Monthly):**
  - New `data-vr="plan-head"` row first in each card. The "For …" label moved into it. The Annually cards add a "-20%" chip (`data-vr="plan-chip"`). The Monthly cards have no chip, because the live /pricing Monthly tab shows none.
    - Heads: A-pro `80de17a4-…`, A-ent `ab9d37d3-…`, M-pro `b38e1bcf-…`, M-ent `bc56604b-…`.
  - New price blocks: "$" span (`data-vr="cur"`) + number + "station / month", without the asterisk.
    - A-pro `4d295a56-…` $39, A-ent `6c38502f-…` $87, M-pro `f555cab4-…` $49, M-ent `6b93185d-…` $109.
    - The old price blocks (`…574b`, `…577b`, `d26b2c39-…`, `88de45d6-…`) are removed.
  - Enterprise: the list heading now reads "What's included?". "Everything in Professional +" is the first list item (`a97ba781-…`, `42ac0e02-…`), as in Figma.
- **Page CSS (all under `#teams-pricing [data-vr="price-tabs"]`):**
  - Outer card: 860 px grid, 2 equal columns, gap 16. Outer padding 12/4/4/4, radius 23, 1 px #2a2a2a border.
    - Professional is #15b878 with a black-80% SemiBold label and a #0f0f0f chip.
    - Enterprise is #0f0f0f with a white-80% label and a green chip.
  - Inner panel: #171717, radius 20, 1 px #2a2a2a border.
  - Type: title 36 Bold. Subtitle 18 Medium #ababab. Price "$" 26 / number 56 ExtraBold, "station / month" 16 Bold #ababab.
  - Button: 54 px tall, full width, radius 48, 16 SemiBold.
  - Divider: 20% white, 24 px above and below. "What's included?" 16 Bold.
  - List items: 16 Medium, 180% line height, 8 px gap, with a 15 px #323232 circle and a white check drawn in CSS (no images, no data URIs).
  - Footnote row: border-top #2a2a2a, 12 Medium white 50%, pinned to the card bottom so both cards line up.
  - Phones: one column, 32 px title.
  - The old check-icon background rule and the old pricing card bg/border rule are removed (replaced).
  - Embed readback identical (40,374 chars).
- **Local mock** (live shared Webflow CSS + page CSS + the comparison embed rules), checked at 1440 and Pixel 7, Annually and Monthly:
  - Cards 421 px wide (Figma 428/416), heads 24 px, chip 55×24, button 54 px, footnote on one line.
  - Comparison image: `review-2026-12-20/pricing-cards-figma-vs-build.png`.
- ⚠ Not matched:
  - Figma's cards are 428/416 px wide; they are built equal.
  - In Figma, "Everything in Professional" is underlined like a link; the build has plain text (no link target given).
  - Figma spells "Whats included?"; the build keeps "What's included?".
- ⚠ Unverified in the real Designer/Preview: the `:has()` selector (no-footnote padding) needs a current browser. Older browsers only get 24 px more bottom space.

## 20 Dec 2026 21:18 UTC: **Webflow** — pricing tabs (Annually / Monthly)

- Joe confirmed the 20:56 trust bar in the Designer ("Trust bar looks right").
- **Figma 4307:6986** note: "this should be a webflow tab switcher". Essential is hidden in Figma, so the section stays at two plans.
- **Structure:** native Webflow Tabs `701228aa-32cc-0f60-0b18-3964dbaa7667` (`data-vr="price-tabs"`) sits after the heading block. Links read "Annually" (Tab 1, current) and "Monthly" (Tab 2); the default third tab was removed.
  - Annually pane `…7673`: the existing "*Save up to 20% with prepaid credit" note `…5740` and the existing grid `…57a4` were moved in unchanged ($39 / $87, effective price with prepaid credit, footnotes kept).
  - Monthly pane `…7674`: new grid `2f53964c-da4a-f21d-ea6c-7de64cc6a8f0` with the same classes. Professional $49 and Enterprise $109 "station / month", no asterisk or prepaid footnote. Same feature lists; each item is li > span, because the builder can't set text on li. Screen-reader button text: "Get Started with …, billed monthly".
  - Prices are from the live /pricing Monthly tab and its FAQ ($49 per active station per month; $109 per month per active station), checked 20 Dec.
- **Page CSS:** 857 px plans column, centred, 76 px below the intro. The toggle is a 158×36 pill on the right edge: #0f0f0f with a #2a2a2a border, current tab #15b878 with 12px Bold #090909, other tab 12px Medium white 80%. The note is right-aligned under the toggle; the Monthly grid keeps the same top offset so the cards don't jump. Phones: pill and note centred. Embed readback identical.
- Local mock with Webflow's default tab CSS, 1440 and Pixel 7: pill 158×36, tabs 75×30, the pill's right edge matches the cards' right edge (1149), Monthly shows $49/$109. Comparison image: `review-2026-12-20/pricing-tabs-figma-vs-build.png`.
- ⚠ Not matched (card design, outside this task): Figma's cards have a coloured header strip with the "For …" label and a "-20%" chip (green outer frame on Professional). The built cards still use the `card_w_img` layout. ⚠ Unverified Webflow behaviour: tab switching relies on Webflow's own tabs script, which loads site-wide.

## 20 Dec 2026 20:56 UTC: **Webflow** — trust bar as one bordered four-cell row

- Joe's reference matches the updated Figma frame `4307:5452`: intro text cell (348 px) plus three logo cells (311 px each), all 160 px tall, with 1 px 20% white hairlines.
- **Structure:** new wrapper `47097ad4-dfa4-8860-99de-39971578ff56` (`data-vr="trust-intro"`) is the first child of `.teams_trust`. The h2 `…44b4c` and the paragraph `…44b4e` were moved into it; the logo list `…44b52` is unchanged.
- **Copy** (Figma `4435:21122`): "Virtual Front Desk connects visitors with employees, centralizes reception, and automates check-in through Microsoft Teams."
- **Type:** heading 16px Medium white, breaking after "using" as in Figma; text 14px Medium #ababab; 12px between them.
- **Page CSS:** `.teams_trust` is a 348fr/934fr grid. Up to 991 px the intro sits full width above the three logos. Up to 767 px the logos stack, as before. No global class was changed. The embed readback is identical.
- Local mock at 1440 px: cells 348/311/311/311 × 160. Comparison image: `review-2026-12-20/trust-figma-vs-build.png`.

## 20 Dec 2026 19:10 UTC: **Webflow** — overview intro paragraphs, video band CTA

- **Intro** (`866613ce-…24e1c`, 2 paragraphs):
  - Page CSS now matches Figma `4307:5497`: max-width 34.125rem, 18px/1.5, weight 400, #3d3f41, and 1.6875rem (one empty line) between the paragraphs.
  - The global classes are unchanged. The embed readback is identical.
- **CTA:** new `btn_main_wrap` `f71c6acc-5378-2aa2-b8a1-94706ad4fcc5` in the Microsoft Teams video reception band. It reads "Explore Video reception" and links to `/video-reception`.
  - Cloned the structure of the "Explore Visitor Management" button.
  - ⚠ There's no button in Figma band `4307:5536`; Joe asked for it.
- **Confirmed** by Joe in the Designer at 19:15 UTC.

## 20 Dec 2026 18:55 UTC: **Webflow** — walkthrough wizard in #overview

- **Bunny (18:34 UTC):** 16 WebPs `virtual-front-desk-teams-walkthrough-step-{1..4}-{960,1440,1920,2564}.webp`, exported at 2× from Figma frame `4428:1515` (tooltips hidden). 404-checked, PUT 201 ×16, sha256 16/16.
- **Structure:** the old video card `4a7dd55e-…23684` was removed. The wizard root is `47776428-2845-2c9d-f652-aa380e30d494`. It holds the stage (4 imgs, lazy, srcset 960–2564w, 1282×671) and tooltips `4b61a3f8` / `054ff435` / `94897ab5` / `3fc2d210`.
- **Step 3 Back button** (Joe): new button `80a2dfd4-2314-3ed8-728f-df5cf2222934`. Steps 2–4 now all have Back. ⚠ Figma hides it on step 3.
- **Step 2 copy** (Joe, "the visitor" instead of "they"): "The visitor finds their host" / "The visitor searches the employee directory, imported from Microsoft Entra ID, and taps the person they're visiting."
- **CSS** (`teams-page-css.html`, embed `c42d8879-…`):
  - The wizard rules.
  - `#overview.section_light_contrast { background-color: #fff }`, so the grey panel stands out (Joe). The shared class is untouched.
  - Readback identical.
- **JS:** `teams-walkthrough.js` was appended to the page footer code. Accordion and setup-slider scripts are unchanged.
- **Checks:** local Playwright mock at 1440, 820 and Pixel 7: step cycling, Back, Done, and the no-script default. Comparison: `review-2026-12-20/wizard-figma-vs-build.png`.

## 20 Dec 2026 18:40 UTC: **Webflow** — page CSS restored in the Designer

- **Joe:** "Still broken". All of the page CSS was missing in the Designer, not only the hero rules.
- **Likely cause (⚠ inferred):** a CSS comment containing `<picture>`, added at 18:10.
- **Fix:** comment reworded with no angle brackets. The embed is identical to `teams-page-css.html`.
- **Confirmed** by Joe in the Designer at 18:50 UTC.

## 20 Dec 2026 18:25 UTC: **Webflow** — hero poster sized in the Designer too

- **Joe:** "something went wrong with the hero". The Designer showed the laptop at full size.
- **CSS:** poster rules switched from child selectors to `[data-vr="hero-poster"]` descendant selectors, with `max-width: 100%` on the img and `display: none` on `source`. The embed is identical to the file.

## 20 Dec 2026 18:10 UTC: **Webflow** — hero cover: clean laptop on desktop, call frame on phones

- **Joe:** "Clean on desktop only". The video plays only at ≥992 px, so phones keep the frame that shows the Teams call.
- **Bunny:** `virtual-front-desk-teams-hero-laptop-clean-v2{,-960,-640}.webp`. 404 checked first, PUT 201 at 18:03 UTC, sha256 verified through the CDN.
- **Webflow:** new DOM `<picture data-vr="hero-poster">` (`cba6917e-…98bf`) in `hero_img_live`, with:
  - a DOM `<source media="(min-width: 992px)" sizes="38.375rem">` (`1a5fc976-…91a4`) carrying the clean srcset;
  - the existing img (`4e904d6e-…2300`) moved inside, unchanged.
- **CSS:** the poster rules target `> picture` instead of `> img`. The embed is identical to `teams-page-css.html`.
- **Check:** Chromium loads one file per viewport (1440 → clean; 820 and Pixel 7 → call cover). Comparison: `review-2026-12-20/hero-cover-desktop-vs-phone.png`.

## 20 Dec 2026 17:45 UTC: **Webflow** — icon badges, AI band full-bleed, clean hero cover staged

- **Icon badges** (Joe: "the icons in this section are cropped" / "icons are still cropped"):
  - Cause: `border-radius: 50%` on the padded img clips the image content to the inner curve, a 24 px circle, which cut off the icon corners.
  - Fix: the circle is drawn as `radial-gradient(circle closest-side, #edeff1 …)` with `border-radius: 0`, on `#teams-industries` and `#teams-licensing` `[data-vr="card-icon"]`.
  - The 13 icon srcs now point to `-v2.svg` files: the Figma originals with `viewBox`, whitespace-minified. Bunny: 404 before upload, PUT 201 at 17:32 UTC, sha256 13/13.
- **AI band** `#vr-ai`:
  - img `77662c1e-9f3d-cb98-0648-bc6a6490017f` now uses the /ai-receptionist knowledge photo: `virtual-front-desk-teams-band-ai-knowledge-{960,1440,2160}-v2.webp` (new; PUT 201 at 17:37 UTC; sha256 verified) plus the existing 2880 file.
  - CSS: cover, centred at every width (62% at ≤991 px).
- **Hero cover:** clean laptop frame rendered from `teams-hero-video/source/scene.html` at t = 0 and encoded at q90 (1228/960/640). Staged in the scratchpad, waiting for Joe's OK; not uploaded.
- The embed was read back after the write; it is identical to `teams-page-css.html`.

## 20 Dec 2026 17:30 UTC: **Webflow** — setup guide: blurred stack visible without the script

- **Joe:** "this is what I see" (the Designer and Preview with custom code off showed an empty right column), then "what about the blured out deemed effect? why cant I see it in the Designer".
- **Cause:** the Designer doesn't run page scripts, and the stack CSS hid every slide until the script ran.
- **Fix, page CSS** (embed `c42d8879-…`). When the script isn't running (`:not([data-stack])`):
  - the mask is a 584 px flex column with a top and bottom fade;
  - step 1 sits in the centre; step 5 (`:nth-last-child(1 of .w-slide)`, since Webflow adds an aria-live div to the mask) peeks 40 px above and step 2 40 px below, at 55% opacity with a 2 px blur;
  - steps 3–4 and the dots are hidden.
- **Fix, script:** it sets `data-stack="on"`, and the animated rules are scoped to it.
- **Checks:** Playwright at 1440 without the script gives the same geometry as with it (section 784, stage 584, card y255); 820 and Pixel 7 are OK. ⚠ The Designer snapshot shows all three cards, but the MCP renderer leaves out the blur and mask.

## 20 Dec 2026 17:15 UTC: **Webflow** — MS Teams setup guide to Figma (native slider + custom code)

- **Joe:** "this section also looks not like in Figma, and also please read my Figma annotation to this section, how it should work / and the copy for the steps please grab from the Knowledge base article". Annotation on `4307:6867`: "use native webflow slider + custom code to make the cards switch".
- **Structure:**
  - Wrapper `[data-vr="setup-grid"]` (`a7587198-7c91-4c73-66f0-ae4555e2679e`) holds:
    - the existing heading block, moved in unchanged;
    - a native Slider `[data-vr="setup-slider"]` (`33c9ff68-e2c6-0a93-99ec-995e21463839`).
  - The MCP has no "add slide" action. The extra slides came from 3 temporary sliders, whose slides were moved in; the temporary sliders were then removed.
  - Slides `…383b`, `…383c`, `6fb761bf-…7e0`, `1263a469-…75b`, `3c15e5d5-…367`. Each has a card `[data-vr="setup-card"]`:
    - pill `[data-vr="setup-num"]`;
    - h3 `[data-vr="setup-title"]`;
    - native List `[data-vr="setup-list"]`.
  - Hidden, not deleted:
    - old `ol.teams_steps` `e489530c-…defbd0c`;
    - button `…defbd15` (not in Figma ⚠).
- **Copy:** steps 1–5 from help.virtualfrontdesk.com/en/article/ms-teams-integration-for-video-calls-call-queue-auto-attendant, word for word. Bold text:
  - "Enterprise Voice" (as in Figma);
  - the four Step 4 setting names.
- **CSS** (Figma `4307:6860`, read through the Plugin API):
  - Copy column: 420 px; chip 10 px bold uppercase on #15B878; H2 36/45 bold, letter-spacing 0, 3 lines; text 16/24 at 80% white.
  - Stage: 745 × 584; cards #171717, 1 px rgba(213,215,217,.1), radius 20, padding 20, gap 12.
  - Card header: pill 31×23 (10 px bold, padding 4/10); title 18 px SemiBold.
  - List: padding 20/66/8/20; bullets 16/24 with an 8 px #15B878 dot, 12 px gap.
  - Neighbour cards: 24 px apart, blur(2px), opacity .55, with a top and bottom fade mask.
  - Section: black, padding 100/100.
  - At 991 px and below, the copy stacks above the cards.
  - Webflow's inline slide transform, visibility and opacity are overridden with `!important`.
- **Script** (page footer code, after the accordion script; source `teams-setup-slider.js`):
  - positions slides from their measured heights and sets the stage to max(584, tallest card + 128);
  - clicking a neighbour opens it, and clicks the matching Webflow dot so the native state stays in sync;
  - a MutationObserver follows dot changes from keyboard or swipe;
  - autoplay every 6 s only while 50% in view, paused on hover or focus, stopped after a click, off with reduced motion.
- **Checks** (Playwright with the slider markup mounted on staging /video-reception):
  - 1440: section 784 (Figma 784), chip y264 (264), H2 y302 3 lines (302), active card y255 (256).
  - Clicking switches the cards and the dots follow (dot 1 active after the click).
  - 820 and Pixel 7: stacked, no overflow; the ACS ID wraps.
  - Comparison images were sent to Joe.
- ⚠ The cards sit 32 px wider than Figma on each side, because of the site's 48 px container inset (same as the other sections).
- ⚠ Webflow slider behaviour on the published page (inline styles, aria-hidden) is verified only on staging with injected markup; re-check once Draft is off.

## 20 Dec 2026 15:54 UTC: **Webflow** — MS Teams licensing cards to Figma

- **Joe:** "also not matching the Figma" (the licensing section was centered, without icons).
- **Structure:** DOM img icons prepended to the 4 `.card_w_img` cards (`79daa9ba-…`, `e78f8d06-…`, `e459f786-…`, `6ae61411-…`). Sources: `virtual-front-desk-teams-icon-{users-three, magnifying-glass, files, export}.svg` from Bunny; `alt=""`, 24×24, lazy, `data-vr="card-icon"`.
- **CSS** (Figma `4307:6925` via metadata):
  - Section: background #EDEFF1, padding 100/100.
  - Heading: left, max 616 px, 36/49 bold, normal wrapping. Balanced wrapping broke the line in a different place from Figma.
  - Intro: 18/27 medium #676767, max 672 px, 16 px below the heading; grid 80 px below.
  - Grid: 4 columns, gap 16.
  - Cards: white, min-height 236, radius 20, padding 20. Badge to title 12 px, title to text 10 px. Badge 63 px #EDEFF1.
  - Type: title 21/29 bold, text 14/21 #676767.
  - Responsive: 2 columns below 992 px; 1 below 480 px (28 px heading, 16 px intro, auto card height).
- **Checked** in Chromium with the site CSS at 1440, 820 and Pixel 7. Every value matches Figma at 1440, and the side-by-side matches.
  - ⚠ Cards are 324 px wide vs 308 in Figma (48 px site container inset).

## 20 Dec 2026 15:49 UTC: **Webflow** — MS Teams industry cards to Figma, linked to solution pages

- **Joe:** "this section looks nothing like in Figma / and each of those card should open the dedicated solution page".
- **Structure:**
  - 9 new Link Blocks in `.featires_frid` (`5e025b7a-…2331b9`), classes `card_w_img cc-4col`, `data-vr="industry-card"`, one URL each under /solutions/ (the same targets as the homepage cards).
  - Each starts with a DOM img icon from Bunny: `virtual-front-desk-teams-icon-{briefcase, stethoscope, users, factory, building, bed, shopping-bag, landmark, residential}.svg`.
  - The existing `.card_w_img_text_wrap` (h3 and p) was moved into each link, and the 9 old div cards were removed.
- **CSS** (Figma `4307:6741` via metadata):
  - Section: background #EDEFF1, padding 50/100.
  - Heading: left, max 493 px, 36/49 bold, 80 px above the grid.
  - Grid: 4 columns, gap 16.
  - Cards: white, radius 20, padding 20, column with gap 10. Icon badge 63 px (24 px icon, 19.5 px padding), #EDEFF1, round.
  - Type: title 16/22 bold #000, text 14/21 medium #676767.
  - Hover: shadow plus a 2 px lift (off when reduced motion is on); focus-visible gets a green outline.
  - Responsive: 2 columns below 992 px, 1 column below 480 px with a 28 px heading.
- **Checked** in Chromium with the site CSS (section injected into staging /video-reception) at 1440, 820 and Pixel 7. Padding top 50, heading 98 px tall on 2 lines like Figma, 80 px to the grid, cards 208 px tall, gaps 16, badge 63, inner gaps 10/10, bottom 20.
  - ⚠ Cards are 324 px wide vs 308 in Figma: the site container inset is 48 px vs 80.

## 20 Dec 2026 12:34 UTC: **Webflow** — MS Teams bands: fixed 720 px height like /visitor-management

- **Joe:** the 12:21 fix made the bands too tall at wide screens, so the CTA needed a scroll. He wants the original height with the copy fitting, done the /visitor-management way.
- **Reference:** the /visitor-management dark bands are `min-height: 720px` at every width (measured at 1280/1440/2240), with the copy at the bottom-left of the 1344 px container.
- **CSS** (≥992px):
  - `#vr-live/#vr-routing/#vr-workflow/#vr-ai > .img_section_heading` get `height: 45rem; min-height: 0; max-height: none; background-color: #000`.
  - `.section_img` gets `object-fit: cover; object-position: right center`.
  - Above 1440 px, `object-fit: contain` (centred; `#vr-ai` pinned right).
  - Removed: container `min-height: max(50.07vw, 38rem)`, the flex column and stretch, and `.cta_text_wrap { height: auto }`.
  - Kept: 36px titles, Figma text widths, padding-bottom 5rem, 12px gaps, chip style.
- **Why contain above 1440:** all three tablet images have pure black edges, so the image sits on the black band without a seam. The AI photo's left edge is black and its right edge light, so it is pinned to the right edge. Nothing is cropped, unlike cover, which would cut the tablet top and bottom.
- **Checked** (Chromium, Teams copy and images on the staging /video-reception structure):
  - 1000, 1280, 1440, 1920, 2240 and 2560 px wide: every band 720 px tall, the copy 80 px above the bottom, 2-line titles, gaps 12/12.
  - Pixel 7: unchanged.
  - ⚠ Between 992 and ~1180 px the title overlaps the tablet's left edge, the same as /visitor-management at that width.

## 20 Dec 2026 12:21 UTC: **Webflow** — MS Teams bands: wide-screen overflow and copy alignment

- **Problem (Joe, Designer screenshots):** copy still overflowed the video-calls band and sat in the middle of the band.
- **Cause:** site class `.img_section_heading` has `height: 100vh; max-height: 60rem`. The band min-height `max(50.07vw, 38rem)` exceeds 960 px above 1918 px, so content spilled. The flex column added at 11:57 centered `.cta_wrap`.
- **CSS** (≥992px): `max-height: none` on `#vr-live/#vr-routing/#vr-workflow/#vr-ai > .img_section_heading`; `.cc_img_section` `align-items: stretch`; `.cta_wrap` `width: 100%`. All widths: band `.tag_1` 10px/700 uppercase, padding 6/12 (Figma chip).
- **Checked:** Chromium render (staging /video-reception structure + Teams copy) at 1440, 2000, 2560: band 721/1001/1282, copy bottom gap 80, 2-line titles, 12px gaps, copy left-aligned. Side by side with Figma 4307:5536 at 1440: matches, except the ⚠ site container inset 48 vs 80.

## 20 Dec 2026 11:57 UTC: **Webflow** — MS Teams band copy overflow and trust gap

- **Problem (Joe):** copy and buttons overflowed the four image bands after the 11:46 change. The fixed container height did not grow, and the global 48px H2 wrapped to 3–4 lines in the Designer width.
- **CSS** (`teams-page-css.html`, embed `c42d8879-…`), ≥992px: container `min-height` instead of `height`; `.cc_img_section` flex column with `.cta_wrap` stretched so the copy stays at the bottom; title 36px/1.25 (Figma 36/45); text column max widths from Figma (566/507/598/561 px); button `margin-top: 0.25rem`. All widths: `.cta_text_wrap` row-gap 12px (Figma auto-layout gap 12).
- **Trust** (Figma 4307:5452): `.teams_trust` row-gap 0, heading 18px/1.5 weight 500, paragraph 12px below.
- **Checked:** Chromium render with the Teams copy at 1000/1200/1440/1920 and Pixel 7: titles 2 lines on desktop, gaps 12/12, copy 80px from the band bottom. ⚠ At ~1000px the copy may touch the tablet edge; re-check on the Teams page once Draft is off.

## 20 Dec 2026 11:46 UTC: **Webflow** — MS Teams sharper images swapped in (Joe: "Approve and swap all")

- **Bunny:** 58 files `virtual-front-desk-teams-*-v2.webp` in `optimized/`. All 404 on the CDN and storage before upload, PUT 201 at 11:35 UTC, sha256 identical through the CDN (58/58).
- **Webflow images** (src, srcset, sizes):
  - Bands `b1b1b629-…`, `70fabdbd-…`, `d058248d-…`, `77662c1e-…`: 960/1440/2160/2880w, `sizes="(max-width: 991px) 233vw, (max-width: 1214px) 1214px, 100vw"` (the band is cover-cropped: 233vw on phones and tablets, a fixed 1214px between 992 and 1214px where the band height is 38rem).
  - 12 cards: 590/786/1179w, src 786, `sizes="(max-width: 767px) 92vw, (max-width: 991px) 360px, 425px"` (card widths measured on staging: 363 px Pixel 7, 360 px at 820, 425 px at 1440+).
  - Multi-location `2ad12065-…`, `d0c61928-…`: 624/936/1248w lossless, `sizes="(max-width: 991px) 92vw, 624px"`, width/height 1248×710 and 1248×652.
- **CSS** (`teams-page-css.html`, embed `c42d8879-…`):
  - ≥992px: `#vr-live`, `#vr-routing`, `#vr-workflow` bands get `height: auto`, container `height: max(50.07vw, 38rem)` and 5rem bottom padding, like `#vr-ai`. Bands are 721 px tall at 1440, as in Figma.
  - ≤991px: `#vr-live` and `#vr-workflow` band images use `object-position: 90% center`, so the whole tablet shows on phones.
- **Checked:** Chromium render of staging /video-reception (same band structure) with this CSS and the new files injected, at 1440 and Pixel 7. Bands 721 px at 1440 and the tablet fully in view on both. ⚠ The Teams page itself still 404s on staging (Draft), so re-check there once Draft is off.

## 20 Dec 2026 11:30 UTC: **Webflow** — MS Teams AI section, trust logos, sharper image set (staged)

- **AI section** (Figma `4307:6315`, Joe: "Rebuild AI section"): new `#vr-ai` (`b47629e4-94ac-7dba-1253-551b483450e0`) after `#teams-multi-location`, structure and classes copied from /ai-receptionist.
  - Band: tag "AI RECEPTIONIST", H2 "Combine an AI receptionist with Microsoft Teams video calling" (36px, 2 lines), button "Explore the AI receptionist" → /ai-receptionist. Image `77662c1e-…` (band-ai-receptionist 960/1440/2160, lazy).
  - Desktop band height `max(50.07vw, 38rem)` so the chat panel stays in view; no extra scrim; phone `object-position: 88%`.
  - 3 cards reuse the /ai-receptionist images: Activates on approach, Real-time voice listening, Understands natural questions.
  - ⚠ Left container padding is 48px vs Figma 79px (site-global class, not changed).
- **Trust logos** (Joe: "hero still missing client logos"): the SVGs have only a viewBox, so the global `.logo_wrap_img { height: 100% }` collapsed them to 0×0. Scoped CSS gives each logo its Figma width, white via filter, in a 3-cell grid with 20% white hairlines (Figma `4307:5452`). Stacks to 1 column on phones. Checked at 1440 and Pixel 7.
- **Images re-exported for sharpness** (Joe: pixelated tablet screens; "color goes tile by tile" in the multi-location gradients):
  - Cause 1: bands use `object-fit: cover` in a 900px-tall box, so a 2160w file was stretched to ~3600 device px on a Retina laptop (and ~2500 on Pixel 7 from a 1440w pick).
  - Cause 2: lossy WebP removes Figma's 1-level gradient dither, leaving hard steps in dark gradients (even at q100). Only lossless keeps it smooth.
  - New masters from Figma (`download_assets`, PNG): bands 2× (2880×1442; temporary clones with the copy hidden, deleted after), cards 3× (1179×1365), multi-location 2× (1248×710 / 1248×652).
  - Encodes: bands q95 sharp_yuv 960/1440/2160/2880 (2880: 33–179 KB); cards q92 590/786/1179 (1179: 23–136 KB); multi-location lossless 624/936/1248 (≤98 KB). All below the fold and lazy.
  - Proposed swap: `-v2` filenames on Bunny, bands `sizes="(max-width: 991px) 233vw, 100vw"` plus desktop band height locked to 1440:721 like `#vr-ai` (Figma bands are 1440×721); card and multi-location srcset.
  - Comparison sheets (browser-rendered, 1:1 device pixels): `production/integrations-page/image-review-2026-12-20/`. **Waiting for Joe's OK; nothing uploaded or swapped.**

## 20 Dec 2026 10:17 UTC: **Webflow** — MS Teams hero matched to Figma, chip as a tab

- **Hero (Figma `4307:5373`), after Joe's review** ("position of the video is off", "hero missing a lot of elements"):
  - Removed the 3 text pills (`b994f65e-…182`) and added the Figma icon row as one image, `71e78fb1-2473-6148-6212-166cfac9a3c9` (`data-vr="hero-logos"`, 219×38, eager). It shows VFD, Teams, Entra ID, Azure and Microsoft.
    - File: `https://cdn.virtualfrontdesk.com/optimized/virtual-front-desk-teams-hero-integrations-row.svg`. Exported from Figma `4307:5389`, background rects stripped, svgo 9.3 → 5.2 KB.
    - Bunny: 404 before upload, PUT 201 at 20 Dec 01:12 UTC, sha256 `9f5db186ea698daf…` identical through the CDN.
  - Desktop (≥992px): copy and laptop sit side by side.
    - The H1 is 46px in a 643px box, so the lines break as in Figma: "Microsoft Teams visitor / management and video / reception". The paragraph is 18px and 442px wide.
    - The laptop is 614×568 with a dark left-edge fade. It now sits 124px above the icon row and 10px below the note; Figma has 111px and 12px.
  - The poster and video use `mix-blend-mode: lighten`, so their black background blends into the hero's #090909 and no box shows.
  - The poster `sizes` is now `(min-width: 992px) 38.375rem, (min-width: 480px) 30rem, 100vw`.
  - Checked with a local Playwright render: the Teams hero markup and CSS injected into staging /video-reception, which has the same structure, compared against a Figma export at 1440 and Pixel 7. The Teams page itself still 404s on staging because it is a draft.
- **"Best replacement" chip:** now a tab on the card's top edge, with only the top corners rounded, black text, and 3.5rem between stacked rows so it doesn't cover the card above on phones. Rendered locally next to Figma.
- **Joe:** the multi-location heading stays on one line.
- The page CSS source is now committed as `production/integrations-page/teams-page-css.html`.
- **Open:**
  - AI section rebuild, pricing tabs, setup slider.
  - Hero LCP preload in the page head.
  - ⚠ Verify on staging once Draft is off.

## 19 Dec 2026 22:56 UTC: **Webflow** — MS Teams page: multi-location image inset, "Best replacement" chip

- **Joe:** the multi-location card image position didn't match Figma. Page CSS now insets the image 20px from the left and top inside the #0f0f0f panel and lets it run off the right edge, as in Figma `4315:19441`.
- **Teams Displays:** added a DOM chip `d9b5b396-8974-aa4f-fd34-16361e2c97a8` (`data-vr="best-chip"`, text "Best replacement") as the first child of the VFD card `427703c2-…d459`. Page CSS puts it as a green pill on the card's top edge, on the right.
- ⚠ The heading "22 lobbies. 22 cities. One Microsoft Teams reception solution." breaks after "cities." in Figma, but stays on one line in Webflow.
- ⚠ Not checked on staging yet: the page is still Draft, and Joe is switching it off.

## 19 Dec 2026 22:50 UTC: **Webflow** — MS Teams page: visuals, hero, Figma-match fixes; staging 404 cause

- **Staging 404 on /integrations/microsoft-teams:** the page `6b26f0018a4917192a1c0a34` is still `draft: true`. Slug `microsoft-teams` and folder `integrations` are correct (publishedPath `/integrations/microsoft-teams`). Draft pages are skipped on every publish, so staging and production both 404 until Draft is switched off and Joe publishes again.
- **Bunny uploads 22:24–22:30 UTC** (404-checked, PUT 201, sha256 verified via CDN): 4 band images × 960/1440/2160, 12 card images (590×683), 2 multi-location images, walkthrough 640–1923, hero incoming-call WebM (alpha) + MP4 + poster (1228/960/640).
- **Swaps on the draft page:** bands (srcset, sizes 100vw, 1440×721), 12 cards, 2 multi-location images, hero poster as LCP (eager, fetchpriority high) with a desktop-only video loop embed `03a2a276-…`; old hero Global Video and mobile image holder removed.
- **Fixes after Joe's review:** stretched card images (height:auto), multi-location chips removed and images same height, multi-location cards restyled to Figma `4315:19441` (#2a2a2a frame, #0f0f0f panel = image bg), band buttons hug their text and band headings 38rem wide, hero buttons side by side with a pulsing green dot on "Book a demo" (Figma note on `4307:5418`).
- **Open:** AI section rebuild from /ai-receptionist, pricing as Webflow Tabs to match Figma `4307:6976`, setup guide slider, "Best replacement" chip on the Teams Displays card, hero preload, Figma screenshot comparison per section.

## 19 Dec 2026 22:11 UTC: **Webflow** — MS Teams page built (copy and structure) on the draft page

- **Joe:** "Build Teams page". Page `6b26f0018a4917192a1c0a34`, `/integrations/microsoft-teams`, a duplicate of /video-reception. **Still a draft, not published.**
- **Section order:** HtmlEmbed (page CSS), hero, **trust bar (new)**, overview, live video band, routing band, visitor management, **multi-location (new)**, AI receptionist, devices, Teams Displays alternative, **industries (new)**, **setup guide (new)**, **licensing (new)**, **pricing (new)**, CTA, FAQ, footer. This matches Figma frame `4307:5372`.
- **Copy:** every section is rewritten from the Figma frame. The KB setup steps (1–5) and licensing are word for word from the help center article.
  - Pricing: $39 and $87 effective, list $49 and $109, from live /pricing.
  - ⚠ The pricing intro is my own text. The Figma pricing intro was a copy of the setup intro: "The Microsoft Teams integration is included from the Professional plan. Pricing is per reception station, so you can start with one location."
- **Visitor management:** 6-card grid `e39f4b87-…`.
- **Multi-location:** `fb86a9f9-…7f0b`, 2 cards: central reception, and the 22-lobbies case study.
- **AI:** 3 cards `16b7c528-…`.
- **Devices:** chip row.
- **Teams Displays:** end-of-support copy.
- **FAQ:**
  - 13 items in Jeff's order. Items 9–13 were added with real `<button>` headers (`9d96ea3c…`, `ca3dd155…`, `865f8c21…`, `f5fc9fe1…`, `47dbbac0…`).
  - Title and description unchanged.
- **Trust bar** `1063ee56-…4b55`, dark:
  - Heading and text from Figma S1.
  - Siemens, Ricoh and Allstate logos: lazy `<img>` from Bunny `optimized/logo-customer-09/04/08.svg`, no inline SVG.
  - ⚠ The logos follow the Figma frame. Not verified that these customers use Teams for reception.
- **Page CSS embed** `c42d8879-…`:
  - Re-scoped to the Teams page, and the rules for the removed workflow icon-row are dropped.
  - Dark-card styles are now shared by #vr-devices, #teams-multi-location, #teams-setup and #teams-pricing.
  - #teams-pricing gets the check icon on both plans. Before, the Teams Displays embed gave the first card the "x" icon.
- **New classes:**
  - Trust bar: `teams_trust`, `teams_trust_text`, `teams_logo_row`, `teams_logo_item`.
  - Earlier in the build: `teams_card_btn`, `teams_chip_row`, `teams_chip`, `teams_steps`, `teams_price*`, `teams_center_btn`.
  - No global styles changed. ⚠ The placeholder class `teams_faq_hdr` may remain as an unused style.
- **Schema:** the page had none. Added a JSON-LD `@graph` with:
  - FAQPage: 13 Q&As, the same text as the on-page answer plus "why it matters".
  - BreadcrumbList: Home › Integrations › Microsoft Teams.
- **Alt text:** hero image `35123bef-…` now reads "Reception station showing a live video call with a receptionist in Microsoft Teams".
- **Audits** (Webflow MCP, 22:10 UTC):
  - page settings 0; invalid styles 0.
  - accessibility: 2 missing alt texts left, on the `aria-hidden` decorative background images `d45e7d89-…` (hero pattern) and `ebdd7c0d-…` (AI band). Tick "Decorative" in the image settings ⚠ (not possible through the MCP).
  - performance: only the known site-level findings (CookieYes in the head, which is legal; GTM-57W9VM3). Nothing page-specific.
- **Open:**
  - Visuals: the hero, bands and card images are still the video-reception images or placeholders from Bunny. The next step is to export from Figma, optimise, get Joe's OK side by side, upload to Bunny, and add the hero LCP preload.
  - After that: Playwright at Pixel 7/820/1440 on staging, and link the overview Teams card `b30a8f90-…` to the page.

## 19 Dec 2026 20:21 UTC: **Figma** — Jeff's review check and FAQ pricing answer aligned with cards

- **Joe:** "Jeff reviewed the MS Teams page … report back if we can start build the page in Webflow", then "Fix FAQ price first".
- **Review (read-only):**
  - Every text edit in Jeff's note frame "Text edits made Dec 18, 2026 (approved by Jeff)" (`4354:8431`) is present in frame `4307:5372`.
  - The licensing copy matches the help center KB word for word.
  - Card prices and footnotes match the live /pricing page on 19 Dec 2026.
  - Jeff's "remove Essential card" point is already done: the page shows only Professional and Enterprise.
- **FAQ "How much does Microsoft Teams visitor management software cost?"**, answer `4307:7665`:
  - Before: "…Professional plan at US$49 per station per month. Enterprise is US$109 per station per month. You can save up to 20% with prepaid credit. Microsoft licenses and hardware are separate."
  - After: "…Professional plan at US$49 per station per month, or US$39 effective with $1,000+ prepaid credit (25% bonus). Enterprise is US$109 per station per month, or US$87 effective with prepaid credit. Microsoft licenses and hardware are separate."
  - Source: live /pricing. $49 → $39 and $109 → $87 are the list prices with the 25% bonus on $1,000+ prepaid credit.

## 18 Dec 2026 20:59 UTC: **Figma** — step 4 Teams call shows two equal tiles with name labels

- **Joe:** "when you have a video call in Teams the two thumbnails of the participants in the call should be 50/50% of the screen with some labels who are the participants … search the net and see for yourself if my guess is correct".
- **Check (web search):**
  - Microsoft's Message Center post MC686281, "New Gallery in Teams Meetings", says the new gallery makes your own tile the same size as the other participants'. Separating your own tile is an option.
  - Tech Community forum threads complain that the small self-view in the bottom-right corner is gone and the self-tile is now the same size.
  - A forum reply says names sit at the bottom left of each video.
  - So Joe's guess holds for the default new-Teams layout. ⚠ Not checked against a live 2026 Teams client.
- **Change**, in the STEP 4 frame (`4322:19796`) and the component variant Step=4 (stage `4344:1672`):
  - The single visitor tile and the floating self-view are removed.
  - In their place are two 336×252 tiles side by side, 8 px apart:
    - "Video tile / visitor at station", labelled "Main lobby · Virtual Front Desk".
    - "Video tile / host · Sarah Thompson", labelled "Sarah Thompson", with the same label style.
  - The dim hole and green focus ring now cover both tiles, and the tooltip was moved next to the ring.

## 18 Dec 2026 20:53 UTC: **Figma** — step 4 host is now Sarah Thompson

- **Joe:** "at the end the receptionist should be actually Sarah Thompson / the two ladys should be identical".
- The STEP 4 self-view tile now uses the same photo as Sarah Thompson's avatar in STEP 2 (Joe's image, already in the file; nothing new uploaded). The headset photo crop is gone.
  - Tiles changed: `4339:1531` (STEP 4 frame) and `4344:1766` (component variant Step=4), renamed "Self view / host · Sarah Thompson". Instances update with the component.
  - Image fill: crop showing the head and shoulders.

## 18 Dec 2026 20:50 UTC: **Figma** — walkthrough as a variant component with a click-through prototype

- **Joe:** "now please create a component out of the 4 frames, and create a clickable proto so Jeff can click through it in preview mode" / "paste the component here then" (the "What is Microsoft Teams visitor management?" section).
- New component set "Walkthrough / MS Teams video call" (`4344:1783`) on page "↳ MS TEAMS PAGE", below the STEP frames.
  - It has 4 variants, `Step=1` to `Step=4`, built from copies of STEP 1–4. Joe's original STEP frames are unchanged.
- Prototype: an interactive component, using Change to with a 250 ms dissolve.
  - Next goes 1→2→3→4.
  - Back goes 2→1 and 4→3. Back is hidden in steps 1 and 3, as Joe designed it.
  - Step 4 "Done" goes back to step 1.
- The section's "sign-in flow" frame (`4307:5501`) is now **hidden, not deleted**. An instance (`4344:1817`, Step=1) sits in its place.
- New top-level frame "Walkthrough prototype (for Jeff)" (`4344:1866`) holds an instance.
- Flow starting points:
  - Added: "MS Teams walkthrough (steps 1–4)" (that frame) and "MS Teams page (full)" (`4307:5372`).
  - Kept: the existing "Sign-in wizard 1".

## 18 Dec 2026 20:45 UTC: **Figma** — walkthrough STEP 2 tablet screen and STEP 4 Teams call screen

- **Joe:** "please design step 2 tablet view with highlight frame as step 1 / and please on step 4 deem out the laptop except the video frame, and highlight it with the green selectore frame as step 1 and 3". Then: "step 4 should use MS Teams Video caall interface, pelase search the web and find the latest MS teams video call interface".
- Page "↳ MS TEAMS PAGE" (`4289:4585`). No existing node was deleted. Joe's laptop image and tablet group are untouched; the new layers sit on top of them.
- **STEP 2** (stage `4322:19604`):
  - New "Directory screen (Claude)" (`4332:1481`) on the tablet, under Joe's dimming gradient `4322:20256`.
    - Back button, title "Who are you visiting?", and a search pill "Search by name or department".
    - Five people: Daniel Ortiz (Sales), Sarah Thompson (Marketing), Mia Chen (IT Support), Lucas Brown (Finance), Ava Patel (People Ops). Sample names.
  - "Wizard / step 2 highlight · Sarah Thompson" sits above the gradient: a white row with dark text, like the highlighted button in step 1.
  - "Wizard / step 2 focus ring": green (21,184,122), 2 px, 6 px outset, the same as the step 1 ring.
  - Tooltip `4322:19544` moved next to the ring. Its copy is unchanged.
- **STEP 4** (stage `4322:19796`):
  - New "Teams call screen (Claude)" (`4339:1481`) covers the laptop display. It replaces the visible Virtual Front Desk dashboard, which stays underneath as Joe's image.
  - Teams meeting header:
    - Left: a call timer, "04:12".
    - Centre: icon controls, Chat · People · React · More | Camera · Mic · Share.
    - Right: a separate red "Leave" button.
    - Basis: a web search. Microsoft's Message Center post MC1317197 describes the July/August 2026 refresh: controls are centre-aligned, with mic, camera and share grouped, and Leave is separated. ⚠ The Microsoft adoption pages could not be opened from this session, so the exact shipped icon order is not verified.
  - "Video tile / visitor at station" and "Self view / host" are crops of Joe's existing photo, set as image fills.
    - The burned-in VFD call buttons are left out of the crop.
    - Name label: "Main lobby · Virtual Front Desk". ⚠ How Teams names the caller for a station call is not verified.
  - "Wizard / step 4 dim": black at 62% over the whole screen, with a hole for the video tile.
  - "Wizard / step 4 focus ring": green, 2 px, 6 px outset.
  - Tooltip `4322:19566` moved next to the ring. Its copy is unchanged.

## 18 Dec 2026 20:29 UTC: **Figma** — step 3 tooltip copy and counter fixed

- **Joe:** "this tooltip should be fixed both copy and the counter".
- Tooltip `4322:19746` in STEP 3, renamed "Wizard / step 3".
  - Title: "Incoming call notification in MS Teams desktop app" → "The call rings in Teams".
  - Description: "Visitors tap Call Receptionist and initiate a video call." → "The host gets a real Microsoft Teams video call from Virtual Front Desk, on their desktop or phone."
  - Counter: set to "3/5". It already read 3/5 when this ran; it had been 2/5 earlier.
- Removed my hidden alternative step 3 tooltip `4322:19555`; it is no longer needed.

## 18 Dec 2026 20:24 UTC: **Figma** — Call forwarding card visual; walkthrough tooltips placed in STEP 1–5 frames

- **Call forwarding card**
  - **Joe:** "I need visual for this product card … use same style as the second refernce" (the Groups / Entra ID / Teams call queue cards).
  - Card `4313:18922`, media `4313:18924`, on the MS TEAMS PAGE. New layer "Visual / Call forwarding" `4326:1467`, a clone of the "Teams call queue or auto attendant" visual (`4307:5787`), adapted.
  - Top panel: a small VFD logo replaces the Microsoft squares. Header "Virtual Front Desk", tile icon video-off (same colour as the old headset), "Sarah Thompson" / "No answer on video".
  - Floating card: a phone-forwarded icon in the green circle, "Forwarding to phone" / "+1 (555) 014-2290". The 555 number is fictitious on purpose.
  - Matches the card copy (forward to a preset phone number when nobody answers on video).
- **Walkthrough tooltips** (Joe: "please paste on those frames all the tooltips")
  - STEP 2 (`4322:19603`), STEP 4 (`4322:19795`) and STEP 5 (`4322:19801`): my step 2/4/5 tooltips were moved here from STEP 1, where they sat hidden. They are now visible and centered in each frame.
  - STEP 1 keeps step 1.
  - STEP 3 keeps Joe's own tooltip `4322:19746` ("Incoming call notification in MS Teams desktop app"). My step 3 copy sits hidden behind it as an alternative (`4322:19555`).
  - ⚠ Joe's step 3 counter reads "2/5" and its text says "Call Receptionist"; not changed.

## 18 Dec 2026 20:17 UTC: **Figma** — station walkthrough: copy for the 5 steps of the Teams video call

- **Joe:** "please add the step copy, now it is missing the description / this section should tell the story of how the MS teams video cal works".
- Section `4307:5492` ("What is Microsoft Teams visitor management?") on the new MS TEAMS PAGE. Tooltip "Wizard / step 1" on the tablet.
- **Step 1** (visible; title `4307:5526`, description `4307:5527`, which was "The visitor checks in..."):
  - "The visitor checks in" / "They tap Check-In on the station. No app, Teams account or meeting link needed."
- **Steps 2–5** are clones of the step 1 tooltip, in the same place, hidden, named "Wizard / step N (Claude)": `4323:1453`, `4323:1464`, `4323:1475`, `4323:1486`. The Back button is shown on these, and step 5 says "Done".
  - 2/5 "They find their host" / "They search the employee directory, imported from Microsoft Entra ID, and tap the person they’re visiting."
  - 3/5 "The call rings in Teams" / "Virtual Front Desk places a real Microsoft Teams video call to the host, on their desktop or phone."
  - 4/5 "Face to face on video" / "The host answers in Teams, then sees, hears and talks to the visitor on the station screen."
  - 5/5 "Or ring a whole team" / "Point the button at a Teams call queue or auto attendant, so your reception team can answer."
- **Sources:** the help center Teams article (import users, Video call user button, call queue / auto attendant), the 22-lobbies case study (directory from Entra ID, a real Teams video call, the host answers in Teams), and Jeff's brief (Teams desktop or mobile app; no Teams account or meeting needed).
- The tablet screens behind steps 2–5 (directory, ringing call, live call) don't exist yet; only the step 1 screen is designed.

## 18 Dec 2026 20:10 UTC: **Figma** — multi-location section: copy filled in and two dark visuals added

- **Joe:** "Please add the missing copy and feel free to adjust if you see potential in updating existing ones. Aim is to create a clean and simple section that can serve as proof for LLMs about how VFD supports multiple location/sites company with Teams setup". Style reference: simple, clean, dark, dimmed and blurred on the edges.
- New page "↳ MS TEAMS PAGE" (`4289:4585`), frame `4307:5372`, section `4309:18311`.
- Fact source: the case study "22 Lobbies, One Modern Front Desk" on the live blog, read today.
- **Copy:**
  - Section intro (new text `intro (Claude)` under the heading): "Connect every lobby to the Microsoft Teams you already use. Each site keeps its own setup, and one dashboard shows every visit across all locations."
  - Left card title `4315:19457`: "Heading....." → "One reception team for every site".
  - Left card body `4315:19458`: lightly tightened ("answers visitors from several buildings in Microsoft Teams").
  - Right card body `4315:19450`: "A global manufacturer runs reception in 22 lobbies on Neat Frame. Visitors pick their host from a directory imported from Microsoft Entra ID, the host answers the video call in Teams, and every visit lands in one visitor log."
  - The right card title ("22 lobbies. 22 cities. One Microsoft Teams reception solution.") and both buttons are Joe's and were not changed.
- **Visuals** (editable layers, absolute-positioned behind the text, with dark fades at the top, right and bottom; the outer elements are blurred):
  - Left `Visual / One team, many lobbies`: a "Reception team · Answers in Microsoft Teams" node with curved connectors to 4 lobbies. "HQ lobby" shows a green "Incoming call"; "Regional office" is Online; "Clinic front desk" and "Plant entrance" are dimmed and blurred.
  - Right `Visual / 22 lobbies, one visitor log`: a dark panel "22 lobbies on Microsoft Teams" with 2 chips, "Employee directory · Imported from Entra ID" and "Visitor log · One log for all 22 sites" (the second blurred). Below them, "Visitors by lobby" with 22 bars: one green, two white, the rest grey, fading out to the right. The bars are illustrative; there are no numbers on them.

## 18 Dec 2026 19:14 UTC: **Figma** — feature card grid: descriptions rewritten, Lorem ipsum tags replaced

- **Joe:** "rewrite all descriptions except the first card, and replace all lorem ipsum copy".
- Grid `4267:30826` in frame 3. Titles and visuals are unchanged, and so is the first card's description.
- The old descriptions were copied from other features and did not match their titles; e.g. "Digital visitor logs" talked about NDAs.
- **Tags** (were "Lorem ipsum"): Pre-registration & QR → "Express arrival", Visitor badge printing → "Security", Digital documents and signatures → "Compliance", Digital visitor logs → "Reporting", Call forwarding → "Phone calls". "SMS alerts" stays (Joe's).
- **Descriptions:**
  - Badge printing `4267:30929`: "Print a badge with the visitor’s name, photo and host as soon as they sign in."
  - Documents `4267:30988`: "Present NDAs, policies, waivers and safety documents during sign-in, and collect signatures on screen."
  - Visitor logs `4267:31048`: "Every sign-in is recorded with visitor, host and time, ready to export as a CSV when you need it."
  - SMS in Teams `4307:4764`: "Get a text in Microsoft Teams when a visitor taps your button. A simpler setup with no Teams Phone licenses."
  - Call forwarding `4267:31708`: "When no one can answer on video, station calls go on to an employee’s or group’s preset phone number." Source: the live Features page ("Forward station calls to an employee’s or group’s preset phone number when they can’t answer on video") and the help center article "Phone calls and call forwarding".

## 18 Dec 2026 18:43 UTC: **Figma** — pricing card labels now say who each plan is for

- **Joe:** the earlier labels made no sense on the Microsoft Teams page; the idea was "this plan is for... / good for...".
- `4289:7904` Professional: "Includes Microsoft Teams integration" → "For growing businesses". From the site's plan line "for growing businesses with dynamic needs".
- `4289:7854` Enterprise: "Adds call queues and Azure directory" → "For multi-location organizations". From the site's "large-scale operations", worded for this page's multi-location angle.

## 18 Dec 2026 18:31 UTC: **Figma** — frame 3 pricing section matches the live pricing page (Professional + Enterprise)

- **Joe** sent a screenshot of the pricing section: "for this section match the infromation on the prcing from the website / we need just the two plans on the screenshot".
- Section `4289:4364` in frame 3. Source: www.virtualfrontdesk.com/pricing, fetched today.
- **Unchanged:** heading, intro and toggle. The Essential card was already hidden by Joe and stays hidden. Joe had already removed the AI Agent add-on block while this was being done, so it was not touched.
- **Prices:** the toggle shows Annually, so the cards use the site's Annually values: Professional $49 → **$39**, Enterprise $109 → **$87**, station / month.
  - Badges: -25% → **-20%**, as on the site.
  - Monthly on the site is $49 / $109.
- **Header labels** (were "For ...."; the site has none, so these come from each plan's feature list):
  - Professional: "Includes Microsoft Teams integration"
  - Enterprise: "Adds call queues and Azure directory"
- **Professional list** (11 rows, 6 cloned): Everything in Essential +, $0.07 per video call, $7 per extra user (5 included), $7 per extra group per month, Video calls, Phone calls, Microsoft Teams integration, Station status / call back, QR codes / PDF display, Customization / branding, Send PDF to screen live.
- **Enterprise list** (12 rows, 7 cloned): Everything in Professional + (was "Everything in Essential +", underline kept), Unlimited video calls, Unlimited users, Unlimited groups, Monitoring / live streaming, Call queues, Azure Employee Directory, Remove our logo, Print badge or documents, Clock in / out for employee, Digital Scanner, Stripe payment terminal.
- **Footnote** `4289:4567`: "*Yearly (Based on $1000 pre paid credit)." → "*Effective monthly price with $1,000+ prepaid credit (25% bonus).", the site's wording.
- **Card height:** both plan cards (`4289:7902`, `4289:7852`) went from 865 to 968 px so the longer lists fit. They are still equal height.

## 18 Dec 2026 17:25 UTC: **Figma** — Outdoor Stations icon changed to residential buildings

- **Joe:** "for the outdoor station use an icon showing a residential buildings icon".
- Card `4289:4190` in frame 3, section `4275:32512`: the Trees icon `4291:1832` was replaced by "Residential buildings" `4292:1789`. It shows a house and a taller building, 24 px outline, stroke 1.6, the same style as the other icons.

## 18 Dec 2026 17:23 UTC: **Figma** — frame 3 "Microsoft Teams reception for every industry" uses the homepage industries

- **Joe** sent screenshots of the homepage industry cards and the Figma section: "please adapt the copy to this section in Figma", then "also update the icons".
- Section `4275:32512` in frame 3. The heading is unchanged.
- **Copy.** The 9 feature cards (AI receptionist, Live video reception, Call queue, Phone call routing, Screen sharing, Call hours, and 3 duplicate "Built-in translator" cards) now show the 9 homepage industries, in homepage order:
  - Professional Offices, Health Care, Public Spaces, Manufacturing, Coworking, Hospitality, Retail, Government, Outdoor Stations.
  - Each description is shortened from the live homepage copy (fetched today) and framed around Microsoft Teams.
  - Hospitality says "Answer in Teams, or in the web app for ID capture and payment", because ID capture and payments are not available in calls answered in Teams (help center).
- **Icons.** The old 24 px icons (Robot, Live, PhoneTransfer, Path, screen, clock, lang ×3) were removed. New outline icons at 24 px, stroke 1.6, black, same badge:
  - Briefcase, Stethoscope, Users, Factory, Building, Bed, ShoppingBag, Landmark, Trees.
  - New nodes: `4291:1789` to `4291:1832`.
- Joe's reference frame on the canvas (`4289:3981`, homepage industry cards) was not touched.

## 18 Dec 2026 15:54 UTC: **Figma** — frame 01 FAQ gets the same update as frame 3

- **Joe:** "Update frame 01 FAQ".
- FAQ list `4153:5718` in frame 01. The title and description were not touched.
- **Kept items:** the question and answer texts were copied from their frame 3 counterparts.
  - `4153:5719`: license
  - `4153:5793`: call queues and auto attendants
  - `4153:5941`: notify
  - `4153:5978`: all features
- **Added 9 items**, cloned from frame 3's new items: `4287:1789` to `4287:2085`. Same order as frame 3, 13 visible.
- **Hidden, not deleted,** and moved to the end of the list: `4153:5756`, `4153:5830`, `4153:5867`, `4153:5904`, `4153:6015`, `4153:6052`, `4153:6089`.

## 18 Dec 2026 15:49 UTC: **Figma** — frame 3 FAQ follows Jeff's S18 question list

- **Joe:** "update the FAQ section according to those question suggestions from Jeff / do not change the faq section title and description copy / remove the questions that are out of the Jeffs brief".
- FAQ section `4256:29928`, list `4256:29933`. The title and description were not touched.
- **Kept, with Jeff's wording for the question.** The KB answers stay:
  - `4256:29934` → "Does every employee need a Microsoft Teams Phone license?" The answer now starts "No, only the people who answer calls in Teams."
  - `4256:30008` → "Does Virtual Front Desk support Microsoft Teams call queues and auto attendants?" The answer still follows the KB (Video call user button), not the brief's "audio calls".
  - `4256:30156` → "Can Microsoft Teams notify employees when visitors arrive?"
  - `4256:30193` → "Are all Virtual Front Desk features available inside Microsoft Teams calls?" The answer now starts "No."
- **Added 9 items**, cloned from `4256:30008`: `4285:1789`, `4285:1826`, `4285:1863`, `4285:1900`, `4285:1937`, `4285:1974`, `4285:2011`, `4285:2048`, `4285:2085`. They cover: integrates, virtual receptionist, no Teams account, without Teams Phone, multiple locations, iPad, Neat Frame, Teams Displays, cost. Answers are shortened from Jeff's drafts.
  - Cost: US$49 Professional and US$109 Enterprise per station per month, up to 20% off with prepaid credit. Checked on the live /pricing page today.
- **Order** (13 items): integrates, virtual receptionist, notify, call queues and auto attendants, no Teams account, license, without Teams Phone, multiple locations, iPad, Neat Frame, Teams Displays, all features, cost.
- **Hidden, not deleted** (not in Jeff's list), moved to the end of the list: `4256:29971`, `4256:30045`, `4256:30082`, `4256:30119`, `4256:30230`, `4256:30267`, `4256:30304`.
- **S18 placeholders** in frame 3 (`4239:20984`) and frame 2 (`4233:1352`):
  - The chip now reads DONE (green), and the notes say what changed.
  - The old question list and the ⚠ line are hidden.
- Frame 01 FAQ: not changed in this step (see 15:54 entry).

## 18 Dec 2026 15:34 UTC: **Figma** — frame 01 video intro gets the same opening sentence

- **Joe:** "Add to frame 01".
- Frame 01 video intro `4153:5121`: "Go beyond visitor notifications. " added in front of Joe's text. The rest is unchanged; it now matches frame 3. The heading "Station video calls, native in Microsoft Teams" was not touched.

## 18 Dec 2026 15:09 UTC: **Figma** — S5 retired, downgraded to minor, "beyond notifications" folded into the video intro

- **Joe:** "Retire S5 as a separate section. Change it from critical to minor. Fold the "beyond notifications" sentence into your section's intro."
- **Why:** Joe's video section (hero plus 3 cards) already covers the S5 visual and most comparison-table rows. Only the "beyond notifications" angle was missing; the Marketplace demo video is still open.
- **Frame 3 video intro** `4239:19827`: "Go beyond visitor notifications. " added in front of Joe's text, which is otherwise unchanged. This is Jeff's keyword, with no claim about competitors.
- **S5 placeholder,** frame 3 `4239:19963` and its copy in frame 2 `4233:1201`:
  - the CRITICAL chip became MINOR (grey);
  - the label is now "RETIRED · FOLDED INTO THE VIDEO SECTION";
  - the note explains what was folded in and what each card already covers;
  - still open (optional): the Marketplace demo video and transcript, only if one exists;
  - the comparison table was dropped;
  - the old heading, body, bullets and ⚠ line are hidden, not deleted.
- **Not changed:** frame 01 (Joe's original page).

## 18 Dec 2026 15:00 UTC: **Webflow** — integration cards now open the static pages (page links)

- **Joe:** "the Integration page that lists all the integrations still opens up the template pages instead of the new static ones".
- **Cause:** the cards linked to URLs such as `/integrations/slack`. Until the CMS collection is removed, those URLs still serve the CMS template page.
- **Fix:** every card now uses a Webflow **page link**, which points at the page itself rather than a typed URL, so it follows the page when its folder or slug changes:
  - the overview page's 11 cards;
  - the "More integrations" cards on the 11 static pages.
- **Teams cards** link to Joe's Teams page `6b219407190bb3184f315f56`. That page is still at `/microsoft-teams-integration` today and moves with the link at cutover.
- **MCP card hidden** (visibility off, not deleted) on the REST API and Webhooks pages. The MCP page is still a draft, and the CMS list used to skip draft items. Turn the card back on when MCP goes live.
- Nothing published.

## 18 Dec 2026 12:51–13:47 UTC: **Webflow** — Integrations moved from CMS to static pages (drafts, not published)

- **Joe:** "my decision is to remove the cms collection and instead create all integration pages within a "integration" folder and as separate static pages … we need everything we built till now in terms of integrations just have it as not cms but static pages".
- **Folder slug:** `integrations` (plural) is planned, because it matches Jeff's URL `/integrations/microsoft-teams` and today's paths, so no redirects are needed. Joe confirmed it at 18 Dec 2026 13:52 UTC with a screenshot of Jeff's brief: URL `/integrations/microsoft-teams`.
- **12:51 UTC:** site backup `6b252c3aa76bfb421d2f0b96` taken before any change.
- **12:51 UTC:** created folder `6b252c5c59ce6d0952cdfb63`. The API ignored the name, so it is called "Untitled", slug `untitled`; Joe renames it at cutover.
- **12:51–13:44 UTC:** 11 static pages built as drafts in that folder, each a duplicate of the template page. Ids and slugs are in `static-migration/CUTOVER.md`.
  - **Text:** the CMS-bound text elements can't take static text, so they were rebuilt with the same classes: breadcrumb, category tag, requirements 1–2.
  - **Rich text:** the About and Benefits rich text fields were rebuilt as a Paragraph and a List with the same classes.
  - **Links and logo:** the user guide link, partner link and logo (DOM img) were set from the CMS fields.
  - **Media:**
    - Slack keeps the 2-image slider and Stripe Terminal the 3-image slider. The template's slider embed (5 s autoplay) is kept on both.
    - Every other page shows the single image and has no sliders or embed.
    - Visibility was set to "on" because the CMS binding was removed.
  - **"More integrations":** the Collection List was replaced by static cards with the same related items, linking to `/integrations/<slug>`.
- **13:44 UTC:** SEO title, meta description and OG image (Bunny `open graph images/`) copied onto all 11 pages. Bulk update returned 403, so each page was updated individually.
- **13:47 UTC:** **Integrations overview** (`6b19ccb2b49873dccd47445c`): 6 Collection Lists replaced with static `int_grid` / `int_card` grids. The classes, order and categories are the same and MCP is still left out. The Teams card links to `/integrations/microsoft-teams`.
- **Export:** `static-migration/cms-export-2026-12-18.json` (all 12 CMS items, every field).
- **Not changed:**
  - the CMS collection, the template page and Joe's Teams page `6b219407190bb3184f315f56`;
  - nothing was published.
- **Next (Joe):** the cutover steps in `static-migration/CUTOVER.md`. ⚠ Two behaviours are not verified: a folder and a root page sharing the slug `integrations`, and redirects Webflow may add automatically when pages move.

## 18 Dec 2026 12:44 UTC: **Figma** — Teams LP frame 3: Jeff's section order, licensing under setup, Jeff wording, Microsoft logos in the hero

- **Joe:**
  - "so move it on its place according to Jeffs brief" (the licensing requirements section);
  - "on frame 3 we wanna adjust the LP as close to Jeffs request as possible, but still not designing new sections, just bring out 100% of the existing one";
  - "Microsoft Teams, Microsoft Entra ID, Microsoft Azure, Microsoft Marketplace: collect me all those logos and put those there" (the hero logo tiles).
- **Seen, not changed:** Joe had already removed placeholder S3 from frame 3. He had also added "Book a demo", the trust line and a Microsoft four-squares tile to the hero.
- **Section order** in frame 3 `4239:19568`, which now follows the brief:
  - hero → S1 → S2;
  - intro + S6;
  - video band + cards (S4);
  - groups band + cards (S4) → S8;
  - S5 → S7 → S10 → S9;
  - AI receptionist (S11) → devices (S12) → Teams Displays (S13), swapped to the brief's order → S14;
  - **setup (S16) → licensing requirements (S16), moved here from near the top** → S15 → the 2 hidden old sections;
  - FAQ (S18) → S18;
  - **final CTA (S19), moved after the FAQ** → S17;
  - footer.
- **Text only, using Jeff's wording** (no layout changes):
  - **Video card 1:** "Employees answer in the Teams desktop or mobile app, no Virtual Front Desk dashboard needed."
  - **Video card 3:** "One receptionist or a distributed team answers visitor calls from several offices through Microsoft Teams."
  - **Entra card:** "Import an Entra ID (formerly Azure AD) group to create an employee directory on your reception kiosk."
  - **Licensing text:** "Direct Microsoft Teams calling needs …" + "Without Teams calling, you can still answer video calls in the Virtual Front Desk web app."
  - **CTA button:** "Get Started For Free" → "Start Free Trial".
  - **FAQ:**
    - heading → "Frequently asked questions about Microsoft Teams visitor management";
    - typo "fill free" → "feel free";
    - "Which call tools are not available…" → "Are all Virtual Front Desk features available inside Microsoft Teams calls?" (its answer now starts with "No.");
    - "Can I get a text in Teams instead of a video call?" → "Can Microsoft Teams notify employees when visitors arrive?"
- **Hero logo row** `4239:19585`. New tiles are clones of Joe's tile style, inserted before his Microsoft tile:
  - **Microsoft Azure:** the official Azure logo from npm `@iconify-json/logos` (`microsoft-azure`). Two decorative shadow gradients were removed because Figma's SVG import rejected them.
  - **Microsoft Entra ID:** an empty tile with a red dashed outline, named "… official icon needed".
    - The two "Entra" logo layers in the file (`4143:1313`, `4135:726`) are actually the Microsoft four-squares logo.
    - The official Entra ID icon is not in the npm icon sets (Azure architecture icons, Iconify).
    - Microsoft's download pages are not reachable from this environment.
  - **Microsoft Marketplace:** Joe's four-squares tile, renamed "Logo tile / Microsoft (Marketplace)". ⚠ There is no separate Marketplace mark I could verify.
- **Red dots rebuilt** (group "Red dots — not in Jeff's brief (Claude)", now `4255:1353`) at the new section positions.
- **Found:** the homepage links the public Marketplace listing `…/product/virtualfrontdesk1673377412685.virtual-front-desk`, not the `test_vfd_1` listing in Jeff's brief.

## 16 Dec 2026 22:00 UTC: **Figma** — Teams LP: S13 placeholder removed; red dots on what Jeff's brief doesn't ask for

- **Joe:** "remove the s13 suggestion as i added the section". He also asked: "on this figma frame mark me with red dots which section should be deleted as not part of Jeffs request".
- **Seen, not changed:** Joe's working frame is now `4239:19568` "03. MS TEAMS INTEGRATION PAGE" at x 7404, a copy of SEO v2. He added his own sections there:
  - "Combine an AI receptionist…" `4239:29742`;
  - "Looking for a Microsoft Teams Displays alternative?" `4239:20222`;
  - "Turn your existing devices…" `4239:21299`.
  - The S11, S12 and S13 placeholders are already gone from that frame.
- **Removed:** placeholder S13 from the SEO v2 frame `4228:1113`.
- **Red dots:**
  - Page-level group "Red dots — not in Jeff's brief (Claude)" `4246:1353`, overlaid on `4239:19568`. **None of Joe's layers changed.**
  - Each dot is a 28 px red circle on the frame's left edge, with a red label outside the frame.
  - **The 2 hidden old sections** (Frame 2043683174, Frame 2043683180, under "How to integrate…"). These are leftovers, not in the brief.
  - **5 FAQ items not in Jeff's FAQ:**
    - invited-by-email users;
    - live captions;
    - setup time;
    - user check;
    - ringing several users with VFD groups.
- **No red dot on any visible section:** each one maps to a section of the brief. S8 and S14 are in the brief but were already marked [DROP] as duplicates.

## 16 Dec 2026 21:39 UTC: **Figma** — Teams LP SEO v2: each placeholder moved next to the section it refers to

- **Joe:** "some placeholders appear not in the relation to the relevant section … fix it". He showed S6, which sat far below the intro carousel it expands. He added: "all suggestions should be close or next to each section that the suggestion should expand on, or after the section where the new section should sit".
- **Reordered** the children of frame `4228:1113`. Section content is unchanged.
  - **Hero:** S1 [EXPAND hero], then S2 [NEW trust band].
  - **Intro:** S3 [EXPAND intro], then S6 [EXPAND intro carousel]. S6 used to sit after the groups cards.
  - **Requirements:** S15 [EXPAND requirements]. It used to sit after the groups cards.
  - **Video cards:** S5 [NEW comparison + video].
  - **Groups cards:**
    - S8 [DROP: covered by the Entra ID directory card];
    - S7 [NEW];
    - S10 [NEW], then S9 [MERGE into S10];
    - S11 [NEW];
    - S13 [NEW], then S12 [MERGE into S13];
    - S14 [DROP].
  - **Final CTA:** S17 [EXPAND final CTA]. It used to sit after the setup section.
  - **FAQ:** S18 [EXPAND FAQ].
- **Frame height:** now 23,571 px, because the annotation blocks added height.

## 16 Dec 2026 21:36 UTC: **Figma** — Teams LP SEO v2: placeholder labels and duplication check

- **Joe** asked for:
  - an explanation on each placeholder: expand an existing section (which one and how) or create a new one;
  - a check for duplicated content.
- **Duplication check:** done properly this time. The first pass placed Jeff's sections but did not compare them with each other or with our existing sections.
- **Each placeholder box** in frame `4228:1113` now has a coloured "What this placeholder means" block. It gives the type, which section or placement, how, and what it overlaps. The layer names now include the type tag, e.g. "Placeholder / S5 — [NEW] …".
  - **NEW (6):**
    - S2 trust band (absorbs the S1 logo strip);
    - S5 comparison table + demo video only;
    - S7 visitor management, short;
    - S10 case study (absorbs S9);
    - S13 Teams Displays alternative + devices (absorbs S12);
    - S11 AI receptionist, optional ⚠.
  - **EXPAND (6):**
    - S1 → hero buttons and trust line;
    - S3 → intro definition;
    - S6 → intro carousel steps;
    - S15 → requirements: Azure/ACS line and tech list;
    - S17 → final CTA pricing line;
    - S18 → FAQ, 8 questions.
  - **MERGE (2):** S9 → S10, S12 → S13.
  - **DROP (2):** S8 (Entra ID import is already said 4 times), S14 (generic industries).
- **New guide panel** "Teams LP SEO v2 — placeholder guide & duplication check" (`4240:1240`), placed 120 px right of the v2 frame. It gives the summary and lists repeated messages, each with one section that should own it:
  - Teams desktop/mobile → video band;
  - no account or meeting → intro;
  - multi-location → S10;
  - Entra ID import → directory card;
  - licences → requirements.
- **Nothing deleted or merged yet.** Placeholders stay until Joe decides.

## 16 Dec 2026 06:34 UTC: **Figma** — Teams LP: video-calls band reworded around the native Teams integration

- **Joe:** "the copy here is not quite right … we are building this page to describe how VFD natively integrates video calls in teams". He picked "Native in Teams (Recommended)" on the question card.
- **Band `4153:5105`:**
  - **Eyebrow pill** `4216:18944`: "video calls in teams" → "Native Teams integration" (the text style shows it in capitals).
  - **Heading** `4153:5120`: "Keep a human available, right from Microsoft Teams" → "Station video calls, native in Microsoft Teams".
  - **Body** `4153:5121` → "Virtual Front Desk connects your stations directly to Microsoft Teams. When a visitor taps a button, the video call rings in Teams like any other call, and your team answers face to face from the Teams desktop or mobile app. No separate sign-in to Virtual Front Desk."
- **Seen, not changed:** the CTA "Explore video reception" (`4153:5124`) no longer exists in the file.
- ⚠ **Check against the KB:** "rings in Teams like any other call" describes how the call appears in Teams.

## 16 Dec 2026 21:10 UTC: **Figma** — Teams LP: new frame "SEO v2" (Jeff's brief: keywords + placeholders)

- **Joe:** "First I would build the same frame we did, just adjust it what need to be added in terms of keywords … Do not change structure of the current sections. Although add placeholders for sections that are missing."
- **New frame** `4228:1113` "Teams LP — SEO v2 (Jeff brief, keywords + placeholders)": a copy of root `4153:3447`, placed to its right at x 9446. **The original frame is unchanged.**
- **Text-only keyword edits** in the copied sections (no layout changes):
  - **Hero:**
    - H1 "Microsoft Teams Integration for video calls, SMS, call queue & auto attendant" → "Microsoft Teams visitor management and video reception";
    - subline → "Visitors check in, find employees and start live video calls from your reception kiosk. Your team answers in Microsoft Teams."
  - **Intro:**
    - heading → "Native Microsoft Teams integration / for your front desk";
    - body opens with Jeff's key sentence (live video calls from a kiosk to Teams users and call queues, with no visitor account, meeting invitation or separate app). The rest of the KB-based text is kept.
  - **Requirements:** heading → "Microsoft Teams licensing requirements"; tile "Azure directory users" → "Entra ID users" (with "Microsoft Entra ID (Azure AD)" in its text).
  - **Video band:**
    - eyebrow → "Microsoft Teams video reception";
    - heading → "Direct Microsoft Teams video calls from your reception kiosk".
  - **Video cards:**
    - "Direct Teams video calls";
    - "Two-way video for visitors";
    - "Centralized remote reception", with its text → "Answer visitors at several locations from the Teams desktop or mobile app, wherever you are."
  - **Groups band:**
    - eyebrow → "Teams call routing";
    - heading → "Microsoft Teams call queues, auto attendants and groups";
    - body says "Microsoft Entra ID group".
  - **Groups cards:**
    - tag "Azure groups" → "Entra ID groups";
    - "Entra ID employee directory", with "Sync a Microsoft Entra ID (Azure AD) group…";
    - "Teams call queue or auto attendant".
  - **Setup:**
    - eyebrow → "Setup guide";
    - heading → "How to integrate Virtual Front Desk with Microsoft Teams";
    - body says "connect Microsoft Entra ID".
  - **CTA:**
    - heading → "Bring Microsoft Teams to your front desk";
    - body → "Connect visitors with your employees, automate visitor check-in and answer reception calls in the Microsoft Teams you already use."
  - **FAQ:**
    - heading → "Frequently asked questions about Microsoft Teams visitor management";
    - typo fixed: "fill free" → "feel free".
- **16 placeholder sections** named "Placeholder / Sx — …": dashed box, PLACEHOLDER / JEFF BRIEF Sx / priority chips, H2 from the brief, short content plan, and ⚠ notes where needed. Placed in the brief's order:
  - **After the hero:** S1 hero additions + Microsoft logos (Important), S2 customer trust Siemens · Ricoh · Allstate (Critical).
  - **After the intro:** S3 "What is Microsoft Teams visitor management?" (Important).
  - **After the video cards:** S5 differentiator, notifications vs live video, with the comparison table and Marketplace demo video (Critical).
  - **After the groups cards:**
    - S6 visitor journey (Important);
    - S7 visitor management (Nice);
    - S8 Entra ID (Nice);
    - S9 multi-location (Important);
    - S10 22-lobbies case study (Critical);
    - S11 AI receptionist (Nice, ⚠);
    - S12 devices (Important);
    - S13 Teams Displays alternative (Important, ✓ 3 Sep 2025);
    - S14 industries (Nice);
    - S15 Built for Microsoft 365 (Important, ⚠ Marketplace test link).
  - **After setup:** S17 pricing teaser (Nice, ⚠ plan split).
  - **After the FAQ:** S18 buyer FAQ questions to add (Critical, ⚠ auto attendant wording follows the KB).
- **Frame size:** 1440 × 20,936.
- **Reference:** `production/integrations-page/jeff-teams-page-gap-analysis.md`.

## 15 Dec 2026 22:34 UTC: **Figma** — Teams LP: visual for the "Virtual Front Desk groups" card

- **Joe:** "Build card 1 visual".
- **Joe's own edits to cards 2 and 3, seen and kept** (recorded only):
  - photo avatars;
  - the VFD logo in a green circle instead of the sync and check icons;
  - grey subtitles;
  - a white gradient fade over the lower half of the Microsoft card;
  - card 2 scaled up; card 3 grouped and moved.
- **New layer** "Visual / VFD group call mode" in panel `4154:2890`. The older "Visual / Consistent policies" layer is hidden, not deleted. The layout matches Joe's card 3: a top card of 290×130 with a 250 px card below it.
  - **Top card "VFD / Group":** the VFD logo (copied from Joe's `4197:18418`) with "Virtual Front Desk", a users icon tile, "Front desk team" and "Group · 4 Teams users". Joe's fade rectangle is copied over it.
  - **Bottom card "VFD / Call mode":** a segmented control with **Queue** selected (green check), **List**, and **Broadcast** at 30 % opacity because it isn't available.
- This matches the card copy: "Groups with Teams users use the Queue or List call mode. Broadcast is not available."

## 15 Dec 2026 21:58 UTC: **Figma** — Teams LP: employee avatars added to the Employee directory card

- **Joe:** "i would add some employee avatars though to the second card".
- **New avatar row** in the VFD card "VFD / Employee directory" (layer "Visual / Entra group to directory", panel `4154:2887`), as a new frame "Avatars":
  - 5 tinted initials avatars (AT, DK, MG, LO, SR) plus "+19", which adds up to the Entra card's "24 members";
  - 32 px circles, 28 px apart, with a 2 px white ring; the initials are on top so none are cut off.
- **Card resized:** 72 → 116 px tall. Both cards are re-centred vertically in the panel (top of the Microsoft card at y 115).

## 15 Dec 2026 21:51 UTC: **Figma** — Teams LP: Employee directory and call queue visuals simplified

- **Joe:** "too heavy the visual on both cards", "to buisy everything", "i need a more clean UI design", "really show whats important", "no need to be so detailed".
- **Rebuilt both layers, keeping their names.** Each one is now 2 small cards, centred in the 393×455 panel:
  - **Microsoft card (260 px):** the Microsoft logo with the app name, an icon tile, the object's name and one fact.
  - **VFD card (230 px):** overlaps the Microsoft card's bottom padding and holds the result, with one green accent.
- **Card 2:** "Microsoft Entra ID · Reception – HQ · Group · 24 members" → "Employee directory · Synced to your station".
- **Card 3:** "Teams admin center · Front Desk Queue · Call queue" → "Video call user · Front Desk Queue" with a green check.
- **Removed:** the window crops with breadcrumbs, command bars, member tables, routing radios and the resource account. They are described in the 21:42 entry below.
- The older "Visual / Consistent policies" layers (including the consent dialog) stay hidden, not deleted.

## 15 Dec 2026 21:42 UTC: **Figma** — Teams LP: visuals for the "Employee directory" and "Call queue or auto attendant" cards

- **Joe:** "now based on web search and ms UI create images for: azure group Employee directory, Call queue or auto attendant", plus "I need high professional UI screens from MS, those could be grabbed UI elements out of the full window context" and "main goal is to show a product explainer image".
- **Approach:** each visual is a Microsoft admin-center window crop (Inter as the Segoe UI stand-in, because Segoe UI is not available in Figma) with a VFD element floating over it that shows the result. Everything is editable layers.
- **Card 2, Employee directory** (image panel `4154:2887`, new layer "Visual / Entra group to directory"):
  - **Microsoft Entra admin center crop:** Groups › "Reception – HQ | Members", with the commands Add members / Remove / Refresh, the tabs Direct members / All members, and member rows (name, email, Type = User).
  - **VFD station "Employee directory"** card, with the same 3 people.
  - **Green pill** "Synced from Azure group" (the card's one green focal point).
- **Card 3, Call queue or auto attendant** (image panel `4153:5074`, new layer "Visual / Teams call queue to button"):
  - **Microsoft Teams admin center crop:** Voice › Call queues › "Front Desk Queue".
    - Resource account `front-desk-cq@contoso.com` with the Teams Phone Resource Account licence.
    - Routing method: Attendant / Serial / Round robin (selected) / Longest idle.
  - **VFD "Station button" card:**
    - Action: Video call user.
    - User: **Front Desk Queue**, highlighted in green with a check.
    - "Call queue · imported from Teams".
- **Hidden, not deleted:** the older "Visual / Consistent policies" layers in both panels. Card 2's held the Microsoft "Permissions requested" consent dialog.
- **Sources for the Microsoft UI** (Microsoft Learn): create-a-phone-system-call-queue, aa-cq-setup-call-queue, plan-auto-attendant-call-queue, entra how-to-manage-groups.
- ⚠ **Not verified against the VFD app:** the wording "Station button", "Employee directory" and "imported from Teams". The VFD UI is drawn from the KB description, not from a screenshot.
- The people, the group and the queue are sample data.

## 15 Dec 2026 21:05 UTC: **Figma** — Teams LP: new section with SMS for Microsoft Teams and closed captions

- **Joe:** "i need to fit this feature on the landing page" (page `1598:3081` "↳ SMS for Microsoft Teams") and "aslo closed captions for ms teams" (his frame `4181:13621` "closed-captions").
- **Joe's own reorder, seen at 20:58 UTC** (recorded only): requirements → video calls + cards → groups + cards → how to set up + accordion → integrations → CTA → FAQ.
- **New section** `4189:1653` "Teams extras / SMS + captions", placed right after the video-calls cards `4153:5131`.
  - Built from a copy of `4153:5131`, so the card styles match. Its third card was removed and the two remaining cards widened to 629 px each. The image areas are 617×487, the same ratio as the 590×466 visuals.
  - The header is a copy of the requirements header `4164:2945`. Section spacing is 80, as in the requirements section.
  - Card visuals are copies scaled ×1.046:
    - `4189:1790` copies the Teams chat "Virtual Front Desk SMS" visual `1628:4683`;
    - `4189:2461` copies Joe's closed-captions frame `4181:13621`.
  - Joe's originals are untouched. The loose `4181:13621` frame on the Teams page can be deleted if no longer needed.
- **Copy:**
  - Heading `4189:1788` "Text alerts and live captions". The first version ended with "in Teams", which wrapped onto a second line by itself, so I dropped it.
  - Body `4189:1789`: "Not every visit needs a video call. Get a text in Microsoft Teams when someone is waiting, and give visitors live translated captions during the call."
  - Card 1 `4189:1737/1739/1740`: SMS for Microsoft Teams / Visitor texts, right in Teams / "…No Calling Plan or Teams Phone license needed." This follows Joe's SMS page copy and the KB.
  - Card 2 `4189:1761/1763/1764`: Closed captions / Live translated captions / "During Teams video calls, captions appear on the station screen and can be translated live for your visitors." ⚠ The KB says "live translated closed captions work" in Teams calls; "on the station screen" comes from Joe's visual.
- Section height: 1,091 px.

## 15 Dec 2026 20:50 UTC: Teams LP hero — looping incoming-call video with transparent background (nothing uploaded or published)

- **Joe:** "for the hero can you create a video of how the incoming call UI appears on the notebook screen / a looped 6sec video will do, it should be with transparent background so I can embed in in webflow / the animation should feel natural and product like".
- **Source of truth:** the Figma hero laptop `4153:6698` (614×568) and its pop-up `4153:6731`.
  - To get the laptop without the pop-up, I made a temporary copy `4180:41` off-canvas, removed the pop-up and the left fade from the copy, scaled it 2× and took a screenshot. Then I deleted the copy, and checked it's gone. Joe's frame was not touched.
  - Icons were exported as SVG from the Figma nodes.
- **Rebuilt in HTML/CSS:** `teams-hero-video/source/scene.html`, with exact Figma positions, sizes, colours and Manrope. It has a frosted-glass card (white 10 % + background blur) and the left black fade on top, as in Figma.
- **Timeline** (6 s, seamless loop because it starts and ends without the pop-up):
  - 0.35–1.0 s: the card rises 14 px, scales .965 → 1 and fades in (ease-out-expo).
  - The avatar, name, subtitle and the 3 buttons follow 120–290 ms later, staggered.
  - 1.1–4.7 s: "ringing". Two soft rings leave the avatar every 1.2 s, and the avatar breathes (+5 %).
  - 5.05–5.45 s: the card fades out, rising 6 px.
- **Rendering:** Playwright (`source/render.js`), 360 frames, 60 fps, 2× (1228×1136), transparent background.
- **Files** in `production/integrations-page/teams-hero-video/`:
  - `teams-incoming-call-v1.webm`: VP9 with alpha, 253 KB. Checked in Chromium over magenta; the area around the laptop is transparent.
  - `teams-incoming-call-v1-black.mp4`: H.264 on solid black, 421 KB, as a fallback for browsers that can't show WebM alpha.
  - `teams-incoming-call-v1-poster.webp`: 25 KB, the 2 s frame.
  - `embed.html`: the Webflow Embed snippet (webm first, mp4 second, autoplay muted loop playsinline). `CDN_URL` is a placeholder until the files are on Bunny.
- ⚠ **Safari:** this ffmpeg can't write HEVC with alpha, which is Safari's transparent format, and I haven't tested Safari. I can render a ProRes 4444 master with alpha (412 MB) on request; on a Mac, Finder → Encode Selected Video Files → HEVC with "Preserve Transparency" turns it into a Safari file.
- Not uploaded to Bunny and not added to Webflow; waiting for Joe's OK.

## 15 Dec 2026 20:31 UTC: **Figma** — Teams LP: requirements heading renamed

- **Joe:** "i do not like this heading / it too chip sound" / "sound cheep".
- Heading `4164:2947` (Joe's node in `4153:4613`) changed from "What you need from Microsoft" to "**Microsoft 365 requirements**". I offered 4 options; Joe replied with a message rather than picking one, so I used the recommended one. Text only; style kept, still one line.
- Body text and the 4 tiles are unchanged.

## 15 Dec 2026 20:26 UTC: **Figma** — Teams LP: old "Setup in five steps" hidden (not deleted)

- **Joe:** "Hide old setup".
- Hidden: band `4153:4652` ("Connect Microsoft Teams in five steps") and its 3 step cards `4153:4688`. Both still exist; to bring them back, turn their visibility on in the layers panel.
- The new "How to set up" accordion (`4168:3834`) now covers setup alone. Page height: 14,151 px.

## 15 Dec 2026 20:22 UTC: **Figma** — Teams LP: "How it works" rewritten as "How to set up"; answers added to Joe's 5-step accordion

- **Joe:** (screenshot of the band and his new 5-step accordion) "this section should be rewritten to how to setup".
- **Joe's own changes, seen at 20:18 UTC** (recorded only):
  - deleted the 6 cards `4153:3640` and the "What you need from Microsoft" band `4153:4524`;
  - moved the 4 requirement tiles `4153:4613` right under the intro;
  - added the accordion section `4168:3834` with his step titles `4168:4170/4183/4196/4209/4222`. I left those titles as they are.
- **Band `4153:3506`** (text only):
  - tag `3520` "How to set up";
  - heading `3521` "Set it up once.\nYour team answers in Teams.";
  - body `3522`: an admin allows the calls and connects Azure, then you import users, check settings and add them to a button; up to 24 h (KB).
- **New nodes:** one answer per accordion item, a frame "Step N / answer" holding a text "Answer".
  - Frames: `4172:89` (step 1, visible because Joe drew it open), `4172:91`, `4172:93`, `4172:95` and `4172:97` (steps 2–5, hidden so the closed state looks the same).
  - Style is copied from the band body: Manrope Medium 16, 150 % line height, white at 80 %. The text is indented to line up with the step title.
  - The wording follows the KB's 5 steps. Step 1 points to "the setup guide" for the ACS resource ID rather than printing the ID.
- The section grew to 696 px because the step 1 answer is now showing.
- ⚠ The iPad mockup in the band still shows the visitor-type screen, which doesn't match "setup". A Virtual Front Desk Integrations settings screen would fit, when images are added.

## 15 Dec 2026 20:12 UTC: **Figma** — Teams LP: "Groups, call queues and auto attendants" section with 3 image cards

- **Joe:** sent the KB's "Groups, call queues and auto attendants" part and said "i would like to have a section like this with 3 image crds".
- I reused the existing call-queues section (dark band `4153:4851` + 3 image cards `4153:4937`) rather than adding a new one. Text only; layout and empty image areas are unchanged and the images come later.
- **Band:** tag `4865` "Reach a whole team"; heading `4866` "Groups, call queues and auto attendants"; body `4867` "You can reach several Microsoft Teams users with one station button in three ways: …".
- **Cards** (tag / title / text, wording from the KB):
  - `4996/4998/4999` Groups / Virtual Front Desk groups / Queue or List call mode, Broadcast not available.
  - `5068/5070/5071` Azure groups / Employee directory / sync an Azure group to create an employee directory on the station.
  - `5101/5103/5104` Call queues & auto attendants / Call queue or auto attendant / create in the Teams admin center, import like a regular user, select on a Video call user button.
  - Two texts were shortened so they fit: `4999` would have run to 3 lines, and `5103` was wider than the card.
- **Removed from these cards:** "Free Resource Account license" and "Conference mode on". Both are still answered in the FAQ ("What else does a call queue or auto attendant need?").

## 15 Dec 2026 20:05 UTC: **Figma** — Teams LP: sections Joe deleted (recorded only; I changed nothing)

- I suggested sections that could go. **Joe:** "i already deleted the enterprise features the good to know".
- Read back at 20:05 UTC. These are gone from `4153:3447`:
  - "Good to know" `4153:5261`;
  - "Enterprise-grade features" `4153:5417` and its tiles `4153:5437`;
  - the devices section `4153:5561`.
- Joe also edited the intro heading `4153:3503` ("Virtual Front Desk and Microsoft Teams i…"). I'm keeping his wording.
- Page height: 20,619 → 16,980 px. There are now 17 sections: hero, intro, How it works and its cards, video calls and its cards, Microsoft needs and its tiles, setup steps and their cards, call queues and their cards, integrations grid, CTA, FAQ, footer.
- My other 2 suggestions (move the Microsoft-needs tiles under the setup steps, and trim the repeated cards and FAQ items) were not picked, so nothing was done about them.

## 15 Dec 2026 19:58 UTC: **Figma** — Teams LP: video-calls section moved up

- **Joe:** "Move section up".
- The root frame `4153:3447` uses vertical auto layout, so this is a reorder only; no content or style changed.
- `4153:5105` (dark "Keep a human available, right from Microsoft Teams") and `4153:5131` (its 3 cards) moved from positions 11–12 to 5–6, right after "How it works" (`4153:3506`) and its 6 cards (`4153:3640`). New y: 4214 and 4935. Every section below moves down by the same amount; the page height is unchanged.

## 15 Dec 2026 19:52 UTC: **Figma** — Teams LP: the "Keep a human available" section and its 3 cards rewritten for video calls in Teams

- **Joe:** "I would like to keep this section just reframe it through the perspective of MS Teams integration, how the video calls should be positioned here".
- Text only. Layout, images, styles and layer structure are unchanged.
- **Dark section `4153:5105`:** my 15 Dec copy here was about text notifications, which didn't match the video-call tablet visual. Now:
  - Tag `5119` "Video calls in Teams" (was "Text notifications").
  - Heading `5120` "Keep a human available, right from Microsoft Teams".
  - Body `5121`: the visitor taps a button, a video call rings in Teams, and the team answers face to face from desktop or mobile without signing in to VFD (KB).
  - Button `5124` "Explore video reception" (the original label).
- **Cards `4153:5131`** (tag / title / text):
  - `5215/5217/5218` Teams desktop / Rings in Microsoft Teams / the call arrives as an incoming Teams video call.
  - `5236/5238/5239` Station / Face to face for visitors / a real person on the station screen, with live translated captions (KB). Shortened so it fits 2 lines; the longer version was cut off.
  - `5257/5259/5260` Remote coverage / Answer from anywhere / pick up in the Teams desktop or mobile app from another office, from home or on the move.
- Text notifications are still covered by the S3 card "Texts in Teams" and the FAQ.

## 15 Dec 2026 19:45 UTC: **Webflow** — "Integrations" link hidden (not deleted) in the header and footer (not published by me)

- **Joe:** "please hide from the header navigation and in the footer the new "Integrations" link / just hide do not delete."
- All three links stay in place with their text and page link to `/integrations`. Only the native Visibility setting changed, so turning them back on is one click.
  - **Header, desktop mega-menu** ("Section / Navbar v2" `be3ac062-…d600`): "Nav / Mega link" instance `771d9207-4570-a97c-2629-697c89b6e6a3`, prop **Show row** set to off. The component root's Visibility is bound to that prop (checked). To show it again: select the row, tick Show row.
  - **Header, mobile Product dropdown**: `li.nav_dropdown_item.is-mobile` `250d3444-5496-05fd-b2c0-0fff7027c5d1`, Visibility → Hidden.
  - **Footer** ("• Section / Footer" `1f050495-…10cd`): Text Link `13ad801c-f101-99ba-9985-9367d9de525d`, Visibility → Hidden.
- Both components are shared, so this applies on every page that uses them once Joe publishes.
- The `/integrations` page itself is untouched and still reachable by URL.

## 15 Dec 2026 19:40 UTC: **Figma** — Teams LP (`4153:3260`) copy check

- The copy replacement that was interrupted twice did apply: spot checks of `4153:3504`, `4153:4539`, `4153:5277`, `4153:5709` and `4153:6125` show the Microsoft Teams copy. Hero, mockups, nav and footer untouched.

## 15 Dec 2026 19:35 UTC: click test on staging — overview works, "More integrations" doesn't yet

- Joe created page `/microsoft-teams-integration` (`6b219407…5f56`, created 19:24 UTC). It's live on staging (200); www still returns 404.
- **Playwright click test on staging:**
  - `/integrations`, Teams card: href `/microsoft-teams-integration`, opens the new page ✅.
  - `/integrations/whatsapp`, "More integrations", Teams card: href `/integrations/microsoft-teams`, opens the CMS template page ❌.
- **Joe's screenshot:** `intd_more_grid` selected (collection list, Source "Related integrations", multi-reference). The source is fine.
- **Fix:** the `int_card` link inside it still uses Current Integration. In the Designer, set it to URL, connect it to Card link, then publish.

## 15 Dec 2026 19:30 UTC: result — overview Teams card works; the template card is the Designer's job

- **Joe connected the Communication list's `int_card` in the Designer.** The panel shows Link "Card link" in purple, with "Get URL from Integrations" underneath; the API reads it as bound.
- **Staging (Joe published 19:21 and 19:25 UTC):** the `/integrations` Teams card renders `href="/microsoft-teams-integration"` ✅.
- **Still the template page:** "More integrations" on `/integrations/whatsapp`, `/slack` and `/neat` still renders `/integrations/microsoft-teams`. Joe: "the recommended ms teams card also opens the cms template page, it should navigate to the same new path".
- **Finding:** link changes made through the API on these card links don't reach the published site.
  - The API reads the other 5 overview lists and the template card as plain `/integrations` URLs (my 19:25 reset), yet they published with their template page URLs.
  - So the 19:25 warning "don't publish, every card would open /integrations" was wrong: nothing broke.
  - What the Designer shows is what gets published.
- **Next (Joe, in the Designer):** on the Integrations Template, "More integrations" `int_card`:
  - set the link type to URL if it still shows Page: Current Integration;
  - connect it to Card link with the purple icon;
  - publish. The other 5 overview lists are optional, because their Card link equals their own page.
- `/microsoft-teams-integration` is still 404 on staging.

## 15 Dec 2026 19:25 UTC: **Webflow** — API binding removed from the 7 card links so Joe can bind them in the Designer (not published by me)

- **Joe's screenshot (int_card settings):**
  - Link shows "Card link" connected (purple).
  - Underneath, "Page: Current Integration" is greyed out: "This is disabled as the element is already connected to a component property".
- **Cause:** the API binding sat on top of the old Page link type, so the published site kept using Current Integration.
- Joe: "it is not active", then "i can not click on non existing element". The Designer offered no way to disconnect it.
- **API fix:** on all 7 card links (6 overview `int_card` + template "More integrations" `357f698d-…4dda`):
  - link setting cleared (binding removed);
  - then set to a plain URL link `/integrations` as a temporary value.
  - Read back: `{mode: url, to: /integrations}`, no binding.
- **Do not publish in this state:** every card would open `/integrations`.
- **Next:** Joe connects the URL of each link to the Card link field in the Designer, then publishes.

## 15 Dec 2026 19:17 UTC: result — the second API attempt failed too; stop retrying

- Joe published; staging rebuilt 19:14:21–19:14:40 UTC.
- The Teams card still renders `href="/integrations/microsoft-teams"`, on `/integrations` and in "More integrations" on `/integrations/slack`, `/whatsapp` and `/neat`.
- **Conclusion:** binding a card link inside a Collection List to a CMS Link field doesn't take effect when done through this API. The setting reads back as bound but publishes as the collection page. No more API retries.
- **Next:** Joe rebinds the 7 links in the Designer (6 overview lists + "More integrations" on the template).
- `/microsoft-teams-integration` returns **404** on staging: the new page isn't published yet. The earlier "200" was the proxy's CONNECT line, not the page status. My mistake.

## 15 Dec 2026 19:15 UTC: **Webflow** — card links re-bound via the API, second attempt (not published by me)

- **Joe:** "Retry via API".
- **Checks first:**
  - Other API edits reach staging: the header "Integrations" link and the slider are live.
  - The working "User guide" link on the template (`716d911b-…3829`) is stored exactly like the card binding (`sourceType: cms`, Link field).
  - The overview has exactly 6 `int_card` links (6 collection lists), all bound. No missed element.
- Webflow AI (ask_webflow_ai) couldn't confirm the right API shape for a link inside a Collection List. Its docs list no `collectionPage` mode for `setSettings`.
- **Second attempt** on all 7 card links (6 overview + 1 template): first set to a static URL link (`mode: url`, `/integrations`), then bound to Card link again. Read back: `sourceType: cms`, Card link.
- ⚠ Unverified until Joe publishes. If Teams still renders `/integrations/microsoft-teams`, the API can't set this binding: rebind the 7 links by hand in the Designer.

## 15 Dec 2026 19:05 UTC: correction — the published cards ignore the Card link binding

- **Joe:** "still not working". His assumption: the cards still use the "current integration page" setting.
- **Evidence:**
  - Teams item published 19:02:28 UTC with Card link `/microsoft-teams-integration`.
  - `/integrations` rebuilt 19:02:36 UTC and `/integrations/slack` at 19:03:00 UTC; both still render `href="/integrations/microsoft-teams"`.
  - `/microsoft-teams-integration` is live on staging (200).
- The API still reads all 7 links as bound to the Card link field (raw setting `sourceType: cms`, field `8fe4aa76…`). The published output, however, matches "Current collection page".
- **Correction of the 18:58 entry:** "the binding works in the related list too" was wrong. The other items' Card link values equal their own template URLs, so their hrefs looked the same either way. The 19:01 "finding" was the same mistake: the empty value didn't prove a fallback.
- **Next step:** set the 7 card links to the Card link field in the Designer: the 6 `int_card` links on `/integrations` and the "More integrations" `int_card` on the template.

## 15 Dec 2026 19:01 UTC: **Webflow** — Teams Card link set to `/microsoft-teams-integration` (not published by me)

- **Joe:** "the new path will be: /microsoft-teams-integration".
- Microsoft Teams `…091e6` Card link is now `/microsoft-teams-integration` (staged, read back).
- Help text corrected: it now ends "If left empty, the card opens this item's own page." This replaces the outdated Teams note.
- Field stays optional.
- ⚠ The page doesn't exist yet, so after the next publish the Teams card returns a 404 until Joe publishes the new page with exactly this slug.

## 15 Dec 2026 19:01 UTC: finding — an empty Card link falls back to the template page

- Joe republished: Teams item `lastPublished` 18:58:54 UTC with Card link empty, staging pages rebuilt 18:59:00–18:59:20 UTC.
- Staging still renders `href="/integrations/microsoft-teams"` for the Teams card: on `/integrations`, and in "More integrations" on `/integrations/slack`, `/whatsapp` and `/neat`.
- So when a card link bound to a CMS Link field is empty, Webflow renders the item's own collection page. Leaving the field empty does not keep the card off the template page. Joe reported "still not working as expected".
- Waiting for Joe to choose what the Teams card should do until its new page exists.

## 15 Dec 2026 18:58 UTC: **Webflow** — Card link: Microsoft Teams left empty until its new page exists (not published by me)

- **Joe:** "i will create a new page, till then leave the link field empty in cms".
- Card link is now **optional** (it was required), so the Teams value could be cleared. Help text now ends: "Microsoft Teams is empty until its new page exists."
- Microsoft Teams `…091e6`: Card link cleared (staged). The other 11 items are unchanged.
- **Checked on staging** (Joe's publish at 18:56 UTC, before this change): the `/integrations` cards and the "More integrations" cards on `/integrations/slack` render the Card link of each card's own item (11 cards, MCP draft not listed). So the binding works in the related list too.
- ⚠ After the next publish, the Teams card's href is empty, so it no longer opens the Teams template page. I haven't seen how Webflow renders an empty bound link.
- **When the Teams page exists:** put its path in the Teams Card link (e.g. `/microsoft-teams`). Optionally make the field required again.

## 15 Dec 2026 18:27 UTC: **Webflow** — CMS "Card link": cards can open any internal page (not published by me)

- **Joe:** "some cards should navigate to an internal page on the website and not each and every time to the template page". Chose "Card link on every item (Recommended)"; the card to redirect: **Microsoft Teams**.
- **CMS:** new Link field **Card link** (`card-link`, `8fe4aa76…94d97`), **required**. Help text: "Where the card on /integrations and in 'More integrations' goes. Default: this item's own page, e.g. /integrations/slack. Change it only to send the card to another internal page."
  - Root-relative values are accepted (tested on Slack first), so links work on staging and on www.
  - All 12 items filled (staged) with their own page, `/integrations/<slug>`. MCP (draft) included.
  - **Microsoft Teams still points to `/integrations/microsoft-teams`**: there is no Teams page in Webflow (checked all 43 pages) or in the live sitemap. Waiting for Joe to name the target URL.
- **Bindings** (link setting changed from "Current collection page" to CMS field Card link; read back and confirmed on all 7):
  - Overview `/integrations` `6b19ccb2…`: the 6 `int_card` links (one per category list): `ac8740f5…`, `aecf64be…`, `ceba1ba3…`, `97aa2c8a…`, `7b02c9fb…`, `ca6e1666…`.
  - Template `6b19b088…`: the "More integrations" `int_card` link `357f698d-0737-de4c-6ca3-a5d153974dda`.
- **Undo:** set each card link back to "Current collection page" in the Designer; the field can then be deleted.
- ⚠ Not yet seen rendered: after Joe publishes, check the hrefs on staging (overview and a template's "More integrations" cards).
- **Maintenance:** every new integration item now needs Card link filled (the field is required); use `/integrations/<its slug>` unless it should go elsewhere.

## 11 Dec 2026 23:20 UTC: **Webflow** — template media: one slider in the Designer + CMS toggle "Image slider" (not published by me)

- **Joe:** "Jeff complaining about the look of the designer on the template page, 3 images under each other, asking fixing it" (Designer screenshot of the Slack template page: single image, 2-image slider and 3-image slider stacked), then "add a toggle button in the cms setup to turn on and off the slider, maybe that helps".
- **Cause:** the picker script only runs on the published site, so the Designer showed all three media blocks.
- **CMS:** new Switch field **Image slider** (`image-slider`, `bb25f1f9…3c091f`). Help text: "On = Image 1-3 play as a slider with dots (empty images are skipped). Off = Image 1 only, no dots."
  - Values set (staged, not published): **on** for Slack and Stripe Terminal, **off** for the other 10 items, MCP included.
- **Template `6b19b088ae44d27fbbc564f7`:**
  - "Single image" `716d911b-…3815` and "Slider · 2 images" `70545185-…5164` are now **Hidden**: not on the canvas and not in the published HTML. They were not deleted, so they can be switched back. Navigator names now start with "OLD … (hidden, not used)".
  - The only visible media block is now the 3-slide slider `40d300a0-…6fb5`, named "Image slider (CMS toggle 'Image slider')".
  - Slide 2 `…6fb8`, slide 3 `d809a470-…e8b0` and the dots `…6fbd` have their **visibility bound to the switch** (native binding, read back and confirmed). With the switch off, only slide 1 is visible.
  - Picker embed `189ca63f-…216d` code replaced; copy in `slider-picker.html`. Before `webflow.js` starts, it:
    - drops slides with an empty image or that the toggle hides;
    - turns a 1-image slider into the plain `.intd_media` panel, so there are no dots and no autoplay;
    - sets 5 s autoplay and the homepage dot style when 2 or more images remain.
  - It still handles the old 3-block layout, in case the old blocks are switched back on.
- **Tested** locally on today's staging HTML (published 22:01:29 UTC) with the new layout applied, at 1440 and 390 wide, with no JS errors:
  - Teams: plain image, no dots.
  - Slack: 2 dots, slide 2 after 5.3 s. The empty slide 3 is skipped.
  - Stripe Terminal: 3 dots, slide 2 after 5.3 s.
  - Slack and Stripe with the toggle off: Image 1 only, no dots. Tested both ways Webflow might hide the slides: left out of the HTML, or marked `w-condition-invisible`.
  - The gap under the media is 50 px and the first image keeps `fetchpriority="high"` in every case.
- Review sheet: `review-slider-toggle-2026-12-11.png`.
- ⚠ Not verified until Joe opens the Designer and publishes:
  - whether the canvas hides slides 2–3 and the dots for items with the switch off;
  - how the published HTML hides them. The script handles both ways.
- ⚠ The canvas may still show numbered dots ("1 2 3"), from the slider's nav setting, which the API can't change. The published site shows round dots, because the script removes `w-num`.

## 11 Dec 2026 23:20 UTC: **Webflow** — header: "Integrations" added to the Product menu, desktop and mobile (not published by me)

- **Joe:** "yes add it to the header product menu too".
- **Where:** the component "Section / Navbar v2" (`be3ac062-…d600`, 32 instances). Editing the component updates every page that uses it.
- **Desktop mega-menu, Product column:** a new "Nav / Mega link" instance `771d9207-4570-a97c-2629-697c89b6e6a3`, placed after API and before All Features.
  - Title: "Integrations".
  - Description: "Connect Teams, Slack, Okta and more". All three are on the integrations page.
  - Link: native page link to `/integrations` (`6b19ccb2b49873dccd47445c`).
  - No badge.
  - The API can't insert next to a component instance, so I appended the new link and then moved All Features back to the end. The order is now Visitor Management, Video Reception, Analytics, API, Integrations, All Features.
- **Mobile menu, Product dropdown:**
  - New `li.nav_dropdown_item.is-mobile` `250d3444-5496-05fd-b2c0-0fff7027c5d1`, after API.
  - Inside it: `a.nav_dropdown_link` (page link to `/integrations`) > `div.nav_dropdown_text` "Integrations".
  - Same classes as its siblings. No new styles.
- Both read back and confirmed, again after a session restart at about 23:18 UTC.
- The older "Section / Navbar" (3 instances) has no Product/API list, so nothing was added there.

## 11 Dec 2026 22:00 UTC: **Webflow** — footer: "Integrations" link added under Product (not published by me)

- **Joe:** "now lets add to the footer navigation new link Integrations under product please".
- **Where:** the component "• Section / Footer" (`1f050495-…10cd`, 34 instances), Product column `8c5f8c1c-…3dba`. Editing the component updates every page that uses it.
- **New element:** Text Link `13ad801c-f101-99ba-9985-9367d9de525d`, text "Integrations".
  - Classes `footer_link` + `u-text-style-main`, the same as the other footer links. No new styles and no global changes.
  - Native page link to "Integrations" (`6b19ccb2b49873dccd47445c`, `/integrations`).
- **Position:** after API and before All Features, so "All Features" stays the closing catch-all. Product column now reads: Visitor Management, Video Reception, AI Receptionist, Analytics, API, Integrations, All Features (read back and confirmed).
- `/integrations` is not a draft, so a site publish takes the page live together with the link. It returns 404 on www today because it hasn't been published yet.

## 11 Dec 2026 21:42 UTC: **Webflow** — per-integration OG images uploaded and stored in a new CMS field; template binding left to Joe (nothing published by me)

- **Joe's answers:** "Upload all 12 (Recommended)" and "New Image field (Recommended)".
- **Bunny:** uploaded 12 files to `open graph images/open-graph-virtual-front-desk-integration-<slug>.png`.
  - Before each upload the name returned 404 on storage and CDN.
  - Each `PUT` returned 201.
  - sha256 is identical locally, on storage and on the CDN for all 12.
- **CMS field:** added `open-graph-image` (Image, "Open Graph image", id `fbb7a73d49a181c2d982935f2c3c091f`), with help text giving the Bunny source and the 1200×630 size.
  - Image 1's help text no longer says it is the OG image; it now points to the new field.
- **CMS items:** all 12 now hold their Open Graph image, imported from the Bunny URLs.
  - Webflow keeps its own copy on `cdn.prod.website-files.com`. I checked all 12 copies: byte-identical to the Bunny files.
  - Draft/published state is unchanged (MCP is still a draft). The changes are staged, not published.
  - Including `alt` in the image object returned 400 "Missing fields", so the images are stored without alt text. The OG meta tag doesn't use it.
- **Template binding: not possible through the API.**
  - `update_page_settings` with the blog's binding string (`{{wf {"path":"open-graph-image","type":"ImageRef"} }}`) was rejected: `openGraph.imageUrl` must match `^https?://`.
  - Nothing changed; the template's OG image is still empty.
  - The blog template's binding must have been made in the Designer.
  - **Joe to do:** in the Integrations Template page settings, set the Open Graph image from the CMS field "Open Graph image", then publish.
- **After Joe publishes, I'll check:** `og:image` on the staging pages for Teams, Slack and Stripe Terminal.

## 11 Dec 2026 21:31 UTC: Figma — per-integration OG images from Joe's template (not uploaded yet)

- **Joe:** about the detail-page OG images, "i created a template in figma you just need adjust it for each integration and multiply the image".
- **Template:** Joe's frame `4139:3575` "open-graph-virtual-front-integrations", with the VFD tile, the Teams tile and the title "Virtual Front Desk ⏎& Microsoft Teams" (Manrope Bold 56.31, 100.8 px glass tiles).
  - Left untouched. It is exported as-is as the Teams image.
- **11 clones**, placed in the empty column directly below it (x −12883, every 755 px), each named `open-graph-virtual-front-integrations / <slug>`:

| Slug | Frame | Title line 2 | Logo source |
|---|---|---|---|
| slack | `4143:615` | & Slack | `3969:158` |
| whatsapp | `4143:729` | & WhatsApp | `3969:171` |
| outlook-calendar | `4143:846` | & Outlook Calendar | `3969:187` (scaled once, keeps its mask) |
| google-calendar | `4143:969` | & Google Calendar | `3969:209` |
| okta | `4143:1092` | & Okta | `3969:231`, white, frame fill removed |
| microsoft-entra-id | `4143:1204` | & Microsoft Entra ID (as in the H1) | `3969:242` |
| stripe-terminal | `4143:1318` | & Stripe Terminal | `3969:255` |
| neat | `4143:1428` | & Neat | `3969:264`, white |
| rest-api | `4143:1538` | REST API (as in the H1; no "&" because it's VFD's own API) | v3 icon `4119:594`, white strokes |
| webhooks | `4143:1651` | Webhooks | `3969:284`, white strokes |
| mcp | `4143:1764` | MCP for AI assistants (item is still a draft) | `3969:296`, white strokes |

- **Logo sizes**, matched to the Teams glyph in Joe's template (42.5×38.1):
  - Slack and Okta: 42.5 px.
  - Solid-square logos: 38.5 px.
  - Line icons: 40 px.
  - Neat wordmark: 67 px wide.
  - Every logo is centred in its tile.
- **Exports:** 12 images at 1200×630 PNG, alpha fully opaque so saved as RGB (pixels checked identical), 282–287 KB each.
  - Copies are in `assets/og/open-graph-virtual-front-desk-integration-<slug>.png`.
  - Review sheet: `review-og-per-integration-2026-12-11.png`.
- **Bunny pre-check:** all 12 names return 404 on storage and CDN under `open graph images/`.
- **Not done yet:** the upload, the CMS field and the template binding. These wait for Joe's approval.
- ⚠ Webflow AI (docs search) could not confirm whether a template's OG image can bind to a **Link** field. The pattern proven on this site is the blog template, which binds an **Image** field (`ImageRef`).

## 11 Dec 2026 21:18 UTC: **Webflow** — `/integrations` Open Graph image set; file uploaded to Bunny (not published by me)

- **Joe:** "now upload the image to bunny open graph images folder and use it as the open graph image for the integrations page".
- **Export:** Joe's frame `4127:3465` as it stands now (his edits included: no VFD tile, Microsoft second), exported at 1200×630 PNG. This matches the other OG images in the folder: features and API are both 1200×630 PNG.
  - The alpha channel was fully opaque (255), so I saved the file as RGB. I checked that every pixel is identical. Size went from 385 KB to 307 KB.
- **Bunny:** `open graph images/open-graph-virtual-front-desk-integrations.png`. The name follows the folder's `open-graph-virtual-front-desk-<page>.png` pattern.
  - Before uploading, the name returned 404 on both storage and CDN, so nothing was overwritten.
  - `PUT 201`.
  - sha256 `7f9cd155…6fd3`, identical locally, on storage and on the CDN (`image/png`, 307,236 bytes).
  - Copy: `assets/open-graph-virtual-front-desk-integrations.png`.
- **Webflow:** page "Integrations" `6b19ccb2b49873dccd47445c`:
  - set `openGraph.imageUrl` = `https://cdn.virtualfrontdesk.com/open%20graph%20images/open-graph-virtual-front-desk-integrations.png`;
  - the URL uses the same `%20` form as features, API, analytics and AI receptionist;
  - `titleCopied` and `descriptionCopied` were left true, as before;
  - read back and confirmed.
- **Template page (`6b19b088ae44d27fbbc564f7`):** no OG image is set (`imageUrl` null). Staging detail pages (Stripe, Slack) output no `og:image` meta.
  - The "Image 1" help text says "Main image and Open Graph image", but the binding was never made.
  - Image 1 is a **Link** field, and Image 1 files are WebP at 979:623, not 1.91:1.
  - ⚠ Not verified: whether Webflow's page-settings OG image can bind to a Link field (the blog template binds an Image field, `ImageRef`). Not changed; options are in my reply to Joe.

## 11 Dec 2026 21:15 UTC: Figma — OG image "open-graph-virtual-front-integrations" (`4127:3465`): integration logo tiles added

- **Joe:** "add on this slide all the integration logos except the dev tools in exact same logo design as it now the teams".
- **Added 8 tiles** to the logo row `4127:3554`. Each is a clone of Joe's Teams tile `4127:3561`, with the same 60×60 glass style (4% white fill, gradient stroke, background blur, radius 19.13):

| Tile | Tile id | Logo id | Logo cloned from (PLP tile logo) |
|---|---|---|---|
| Slack | `4135:604` | `4135:617` | `3969:158` |
| WhatsApp | `4135:622` | `4135:635` | `3969:171` |
| Outlook Calendar | `4135:643` | `4138:604` | `3969:187` |
| Google Calendar | `4135:670` | `4135:683` | `3969:209` |
| Okta | `4135:697` | `4135:710` | `3969:231` |
| Microsoft Entra ID | `4135:713` | `4135:726` | `3969:242` |
| Stripe Terminal | `4135:731` | `4135:744` | `3969:255` |
| Neat | `4135:745` | `4135:758` | `3969:264` |

- **Not added:** REST API, Webhooks and MCP (Developer tools), as asked.
- **Colours on the dark tile** follow the site's dark-background CMS logos:
  - Okta and Neat are white (as in `integration-logo-okta-white.svg` and `integration-logo-neat-white.svg`). The Okta clone's white frame background was removed.
  - All other logos keep their brand colours.
- **Sizes:** each logo is centred in its tile and sized optically to the Teams glyph (25.4×22.8 px):
  - Slack and Okta: 25.4 px.
  - Solid-square logos (WhatsApp, Outlook, Google Calendar, Microsoft, Stripe): 23 px.
  - Neat wordmark: 40 px wide.
- **Fix during the work:** the second rescale left the Outlook glyph with a bump (its group contains a mask, `Union`). I replaced it with a fresh clone, scaled once from the source. The new logo id is `4138:604`; the old `4135:656` was deleted (my own node).
- **Joe's own edits while I worked (left as he made them):** he removed the VFD tile `4127:3555` and moved the Microsoft tile to second, after Teams.
- **Nothing of Joe's was modified:**
  - The Teams tile, the title and the frame name are untouched.
  - The PLP logos were cloned, not moved.
- Row width is now 9 tiles: about 606 px, from x 67.
- Review: `review-og-integration-logos-2026-12-11.png`.

## 11 Dec 2026 20:56 UTC: **Webflow** — slider fix: a small picker script replaces the Designer-only settings (not published by me)

- **Joe:** "it is not working we just showing 3 images one under the other, there is no conditional visibility set", then "awful, and also the dots are nowhere near the design in Figma and what we are already using on the homepage".
- **Cause** (staging HTML published at 20:30:08 UTC):
  - Both sliders were Visible with no conditions, so the single image and both sliders stacked.
  - The API-created sliders publish with `data-autoplay="false"`, `data-delay="4000"` and nav `w-round w-num`.
  - `w-num` turns the dots into numbered boxes. That is why they didn't look like the homepage dots.
  - The API can't set conditional visibility or slider settings (checked earlier).
- **Fix:** an Embed `189ca63f-…216d`, "Slider picker", placed after the two sliders inside `intd_main`, about 20 lines of inline JS. Before `webflow.js` starts, it:
  - keeps the slider whose slide images all have a `src` (an empty Link field renders as `src=""`, checked on Teams), choosing the one with the most slides;
  - removes the other slider, and removes the single image when a slider is kept;
  - sets `data-autoplay="true"` and `data-delay="5000"`, and removes `w-num`, so the dots look the same as the homepage's;
  - removes its own `w-embed` wrapper. Otherwise the 50 px flex gap of `intd_main` doubled to 100 px under the image (measured, then fixed).
- **Dots match the homepage**, measured in the browser:
  - homepage `.card_slider_wrap`: nav 64×24, 32 px from the right and bottom, `rgba(53,50,51,.2)`, 8 px white round dots, 6 px gap;
  - integration slider: identical.
- **Tested** on the real published staging HTML for Stripe (3), Slack (2) and Teams (1), at 1440 and 390 wide, with no JS errors:
  - Stripe: 1 slider, 3 dots, slide 2 after 5.3 s.
  - Slack: 1 slider, 2 dots, slide 2 after 5.3 s.
  - Teams: the single image only, no slider.
  - The gap under the media is 50 px in every case, the same as before.
- Navigator names updated: "Single image (used when Image 2 is empty)", "Slider · 2 images", "Slider · 3 images", "Slider picker …".
- ⚠ On Slack image 1, the pill sits on the white settings card at the bottom right, so the dots are hard to see there. The homepage pattern is the same.
- Review sheet: `review-slider-fix-2026-12-11.png`.

## 11 Dec 2026 20:17 UTC: **Webflow** — template sliders switched to Visible (not published by me)

- **Joe:** "no slider on staging, just published".
- **Checked:**
  - Staging `/integrations/stripe-terminal` is marked "Last Published 20:15:25 UTC".
  - Its HTML has `<div class="intd_media">` with no condition and no `intd_slider` markup. Both sliders were still Hidden, and no conditions had been added yet.
- **Changed:** both sliders are now **Visible** (`70545185-…5164` and `40d300a0-…6fb5`), so Joe can see and select them on the canvas.
- **Risk:** the detail pages return 404 on www.virtualfrontdesk.com (checked). Until the conditions are set, a publish only affects staging, where all three media blocks would show.
- **Still needed in the Designer:** conditional visibility on the 3 blocks, and autoplay at 5000 ms on the 2 sliders.

## 11 Dec 2026 20:14 UTC: **Webflow** — native image sliders on the Integrations template (built and hidden; Joe finishes 3 settings in the Designer)

- **Joe chose:** "native, but no arrow needed just the dots" and "Autoplay every 5s".
- **Template page** `6b19b088ae44d27fbbc564f7`. Inside `intd_main`, after the single image, I added:
  - **Slider · 2 images** `70545185-…5164`: slides with `image-1` and `image-2`.
  - **Slider · 3 images** `40d300a0-…6fb5`: slides with `image-1`, `image-2` and `image-3`.
  - The API can't add a slide, so the third slide was moved in from a temporary slider, which I then deleted.
  - Each slide holds an `<img class="intd_media_img">`, the same markup as the single image:
    - `src` is bound to the Image N Link field and `alt` to the H1 field, with `width 979` and `height 623`;
    - the first slide has `fetchpriority="high"` (the LCP image), the others `decoding="async"`;
    - there is no lazy loading, because clipped slides would only load once they slide in and would show blank.
  - The single image block was renamed in the Navigator to "Single image (show if Image 2 not set)". No other change to it.
- **Styles:** one new class, `intd_slider`. It is the same panel as `intd_media`: aspect-ratio 979/623, r 1.25rem, #EDEFF1 and overflow hidden, plus `height:auto` to override the default 300 px of `.w-slider`.
  - Dots reuse the site's existing homepage slider pattern, `slider_nav` + `u-hflex-right-center`: a dark-faded pill at the bottom right.
  - The arrows use `u-display-none`.
  - No existing class was edited.
- **Safe state:** both sliders are set to **Hidden**. Publishing now changes nothing on the live pages.
- **Not possible through the API (verified):**
  - The Slider element exposes no autoplay or delay setting.
  - Visibility only binds to booleans, and the collection has no Switch field, so the "Image 2 is set" type of conditional visibility can't be set.
  - Joe sets these in the Designer; the steps are in the chat reply.
- **Evidence:**
  - Local preview with the real site CSS and `webflow.js`, Stripe's 3 images and the slider markup as Webflow publishes it.
  - Result: 3 dots, the second dot active after 5.2 s on desktop (1440) and phone (390), and height 661.8 px at 1040 wide, the same as the single image.
  - Review sheet: `review-slider-preview-2026-12-11.png`.
- ⚠ Round dots and the 5 s autoplay are assumed in the preview. I couldn't read the new sliders' nav/autoplay defaults through the API, so check them in the slider settings.

## 11 Dec 2026 19:40 UTC: research only — image slider on the template page (nothing built)

- **Joe:** "can we have a slider for specific integrations where we have multiple images, and have single images for others?"
- Today only Slack (`image-2`) and Stripe Terminal (`image-2` and `image-3`) have more than one image. Those files are already on Bunny and in the CMS.
- **Evidence found:** when conditional visibility hides a slide inside one native Webflow Slider, the slide stays in the slider's count. The result is a blank "ghost" slide, and its dot stays. The community fixes use custom code. Sources are Webflow forum threads, not official docs.
- **Evidence found:** conditional visibility can take several conditions, and all of them must be met (Webflow University). This makes it possible to have one slider per image count, with no custom code.
- Options were put to Joe before building anything.

## 11 Dec 2026 19:37 UTC: **Webflow** — WhatsApp dark corners fixed; Neat re-exported (CMS staged, not published by me)

- **Joe:** "i noticed some dark thingy on the corners? is it code or image in Figma bug? anyway fix it" and "reexport from Figma the neat image and replace on webflow".
- **Cause:** a fault in the image, not the page code.
  - Joe's WhatsApp frame `4112:10233` has no fill, and its inner panel has a 20 px radius. The PNG export filled the transparent corners with Figma's dark canvas grey, RGB 30,30,30.
  - The page clips the image at 20 px, which left a dark sliver.
  - Proof: a pixel scan of the corners. The page CSS was correct: `.intd_media` has the #EDEFF1 background with r20 and overflow hidden, and the img has radius 0.
  - The other 12 covers' corners are their real artwork, so they were not changed.
- **WhatsApp fix:** a temporary clone (`4122:2`) of Joe's frame with fill #EDEFF1 and radius 0, exported, then **deleted** straight after. Joe's frame was not changed.
- **Neat:** re-exported as it is in Figma `4112:9908`. The only difference from the earlier file is that the slider-dots pill at the bottom left is gone.
- **Bunny:** 404 pre-check on storage and CDN, PUT 201, then sha256 matched on local, storage and CDN.
  - `integration-image-whatsapp-v2.webp`: `32d7e854361de8a9…`
  - `integration-image-neat-v2.webp`: `d8e4072013751aaf…`
  - The old files stay on Bunny and were not overwritten.
- **Webflow CMS:** `image-1` on WhatsApp and on Neat now points to the `-v2` file. This was an update only, with no publish call, and `lastPublished` didn't change.
- Review sheet (old vs new): `review-whatsapp-neat-v2-2026-12-11.png`.

## 11 Dec 2026 19:25 UTC: **Webflow** — final cover images and the new REST API icon (CMS staged, not published by me)

- **Joe:** "for each page where i have ready to use images i pasted those … export them, compress, upload to Bunny and then to Webflow", then "when you done upload everything to webflow", "also update the icon for the rest api" and "style in figma the webhook cover image as the cover of rest api".
- **Sources:** Joe's own 979×623 frames above each PDP frame on the Integrations page. I exported them as they were and edited nothing of his.
  - Slack: `4105:8856` and `4105:8896`.
  - WhatsApp: `4112:10233`.
  - Outlook: `4112:10165`.
  - Google: `4112:10061`.
  - Okta: `4112:10037`.
  - Entra: `4112:9941`.
  - Stripe: `4105:9471`, `4105:9766` and `4105:9667`.
  - Neat: `4112:9908`.
  - REST API: `4112:10654`.
  - Webhooks: `4112:10914`, Joe's final light version, built from my clone of his REST cover.
- **Export:** Figma at 2× PNG (1958×1246), then `cwebp -q 80 -m 6 -sharp_yuv`, giving 25–123 KB each. Copies are in `assets/`.
- **Bunny** (`optimized/integrations/`): 404 pre-check on storage and CDN for all 15 files, PUT 201 for each, then sha256 matched on local, storage and CDN for every file.
  - The 13 covers are `integration-image-<slug>.webp`.
  - The extra images are `slack-2`, `stripe-terminal-2` and `stripe-terminal-3`.
- **Webflow CMS** (Integrations collection, update only, no publish call):
  - `image-1` on Slack, WhatsApp, Outlook Calendar, Google Calendar, Okta, Microsoft Entra ID, Stripe Terminal, Neat, REST API and Webhooks. Each was `integration-placeholder-<slug>.webp`.
  - `image-2` on Slack, and `image-2` plus `image-3` on Stripe Terminal. These are the slider fields; the template doesn't show them yet.
  - Teams is unchanged (already final). MCP is unchanged (no cover in Figma yet; still `integration-placeholder-mcp.webp`).
- **REST API icon:** a new stroke "</>" code icon on the same 26 px grid with a 1.733 stroke, matching the Webhooks and MCP icons.
  - Files: `integration-logo-rest-api-v3.svg` (#090909) and `-v3-white.svg`.
  - Set as `logo` and `logo-for-dark-background` on REST API. They were `-v2.svg` (plain `< >`) and `-white.svg`.
  - Figma: a new tile `4119:593` "Logo / REST API · v3 icon", to the left of the PLP frame. Joe's PLP tile `3969:272` was **not** changed.
- ⚠ **Published timestamps:** after the update, the API reports `lastPublished 2026-12-11T19:22:48Z` on the 10 updated items, one second after my update. I made **no** publish call. At the time of checking, staging `/integrations/slack`, `/rest-api` and `/webhooks` still served the placeholders, and the live domain returns 404 for these pages. Joe needs to publish to see the new images.
- Review sheet: `review-covers-upload-2026-12-11.png`.

## 11 Dec 2026 18:27 UTC: Figma detail images: Google swapped, Okta and Entra panels designed (Figma only)

- **Joe chose:** "Design Okta + Entra too" and "Google: Google-only".
- **Joe:** "i updated the Figma frames, do not overwrite anything". Joe's own changes to WhatsApp (`4093:7206`, a new frame), Stripe, Neat and Webhooks (tile removed) were **not touched**. Each write script checked first that it only touched empty frames or nodes I had created.
- Google Calendar `4091:95`: my earlier combined clone was replaced by a clone of the Google-only artwork `2279:52731` (`4095:2`), at y -40.
- Okta `4091:96`, new: Outlook-style logo tile with the `okta-logo` clone, plus a white "Sign in" card (`4102:2`). The card has a work email field, a "Continue with Okta" button and the line "Single sign-on is required for your organization". An "MFA verified · Okta sign-on policy" card (`4102:16`) sits on top.
- Microsoft Entra ID `4091:97`, new: a tile with the Microsoft four-square logo, plus a station "Who are you here to see?" employee directory card (`4102:21`) with 3 sample people. An "Azure group synced · Reception directory" card (`4102:44`) sits on top.
- Facts come from `CONTENT.md`, which is sourced from the help centre: Okta is OIDC SSO that admins can require, with MFA through the Okta sign-on policy; an Azure group becomes the station employee directory and syncs automatically.
- ⚠ Both are **illustrations**, not screenshots of the real VFD screens. The names are made up and "Reception directory" is a sample group name.
- Style matches the Outlook panel: Lato, #1D1C1D text, cards with r 22.7 and shadow 0/6.6/73 at 15%, bleeding off the right edge.
- Review sheet updated: `review-figma-detail-images-2026-12-11.png`.
- **Not done:** export, Bunny upload, CMS. These wait for Joe's approval.

## 11 Dec 2026 18:02 UTC: Figma draft of the integration detail images (Figma only, nothing uploaded)

- **Joe:** "go through my figma file … try to create production ready images for each integration page, first just do it in figma use same bg as on the ms teams page".
- New section `4091:90` "INTEGRATIONS · DETAIL IMAGES · 979×623 (draft)" on the Integrations page, at x -9488, y 1500. It has 12 frames, each 979×623 with fill #EDEFF1, radius 20 and clip content. This is the same panel as the Teams image.
- Every artwork is a **clone** of Joe's existing Figma work. The originals and Joe's "OPTION 2 · PDP" frames are untouched.
  - Microsoft Teams `4091:91`: the laptop and portrait group from the Teams PDP panel `3999:3012`, without the slider dots.
  - Slack `4091:92`: `1602:3647`.
  - WhatsApp `4091:93`: `2265:43821`, y -10. The top of the device is still cropped by the original framing.
  - Outlook Calendar `4091:94`: `2279:52207`.
  - Google Calendar `4091:95`: `2279:52776`, the combined Outlook and Google artwork.
  - Stripe Terminal `4091:98`: `430:1859`.
  - Neat `4091:99`: `1:852`, the Neat Pulse laptop.
  - REST API `4091:100`: the Bash and JSON stack `3763:15481` from the API hero, at 1.2×.
  - Webhooks `4091:101`: the visit.created card `3567:48826`, the call.missed card `3567:49005` and the webhooks tile `3567:49167`.
  - MCP `4091:102`: the answer-rate card `3567:49012` and the Claude Code, VS Code and Cursor chips (`3567:49106`, `49112`, `49129`).
  - Okta `4091:96` and Microsoft Entra ID `4091:97` are **empty**. No Okta or Entra artwork exists yet; there are only placeholder cards and logos.
- Each 590×466 source was rescaled by 979/590 and its own fill was removed, so the #EDEFF1 panel shows through.
- Review sheet: `review-figma-detail-images-2026-12-11.png`.
- **Not done:** no export, no Bunny upload and no CMS change. These wait for Joe's approval.

## 10 Dec 2026 23:22 UTC: About H2 phrased as a question on every integration page, for AI visibility (not published)

- **Joe:** "fro AI visibility perspective it would be cool if the H2 would be phrased like a question on each page". Joe chose option A (a question per page) over one uniform pattern.
- CMS field `about-heading` (the template page's About H2), all 12 items, staged only. The first sentence of each About body already answers its question.
  - Microsoft Teams: "About the Virtual Front Desk and Microsoft Teams integration" → "How does Virtual Front Desk work with Microsoft Teams?"
  - Slack: → "How does Virtual Front Desk notify you in Slack?"
  - WhatsApp: → "How do WhatsApp alerts from Virtual Front Desk work?"
  - Outlook Calendar: → "How do I pre-register visitors from Outlook Calendar?"
  - Google Calendar: → "How do I pre-register visitors from Google Calendar?"
  - Okta: → "How does Okta single sign-on work with Virtual Front Desk?"
  - Microsoft sign-in & Azure groups: "About Microsoft sign-in and Azure groups" → "How do Microsoft sign-in and Azure group sync work with Virtual Front Desk?"
  - Stripe Terminal: → "How does Virtual Front Desk take card payments with Stripe Terminal?"
  - Neat: → "How does Virtual Front Desk run on Neat Frame and Neat Board?"
  - REST API: "About the Virtual Front Desk API" → "What can you do with the Virtual Front Desk API?"
  - Webhooks: "About Virtual Front Desk webhooks" → "What are Virtual Front Desk webhooks?"
  - MCP (still a draft): "About the Virtual Front Desk MCP connection" → "What is the Virtual Front Desk MCP connection?"

## 10 Dec 2026 23:40 UTC: card links corrected (22:30 change reverted); Benefits list shows bullets (not published)

- **Card links: my 22:30 change was wrong and is reverted.**
  - **Joe:** "nothing happening in the designer the page just reloading" / "it is not navigating to the template page".
  - I first claimed the Designer's Preview mode doesn't follow links. **That was wrong.** Webflow's help page says links work in Preview (help.webflow.com, "Preview mode").
  - Evidence from staging (published 23:11 UTC): the 8 cards with my 22:30 setting (Page → Integrations Template) rendered `href="/integrations"`. That's the overview page itself, which is why clicking just reloaded. 3 cards (Communication list) rendered the correct `/integrations/<slug>`. The template page `/integrations/microsoft-teams` returns 200.
  - Reference: the working blog cards on `/blog` (`card_w_img`, `4e220efe…4815`) store the link as `{mode: "collectionPage"}` (Collection page → Current item) and render `/post/<slug>`.
  - Fix: all 7 card links set back to `{mode: "collectionPage"}`, the same as the blog: the 6 on `/integrations` (`ac8740f5…4870`, `aecf64be…35c7`, `ceba1ba3…1221`, `97aa2c8a…1878`, `7b02c9fb…6913`, `ca6e1666…cd58`) and the "More integrations" card on the template (`357f698d…4dda`).
  - Why staging showed `href="#"` earlier (before 22:30) is not proven. Most likely that publish predates the Collection page link.
- **Benefits list shows bullets.** **Joe:** "make those as bulletpoints".
  - Cause: the global reset `ul, ol { list-style: "" }` hides list markers site-wide. The CMS text is already a `<ul>`.
  - Fix, using native classes only: the Benefits rich text (`f52565f1…44d4`) went from `intd_rich intd_rich_list` to `intd_rich u-rich-text`. `.u-rich-text ul` is the site's existing utility that turns disc bullets back on (`list-style-position: inside`; `li` margin-bottom 0.5rem, padding-left 0.25rem). New combo `.intd_rich.u-rich-text` (padding-left 0), the same pattern as `.faq-content.u-rich-text` and `.blog_txt.u-rich-text`. No global style changed.
  - Checked in Chromium with the site's published CSS: `list-style-type: disc`, bullets render.
  - `intd_rich_list` is now unused (it can be deleted later).

## 10 Dec 2026 22:30 UTC: ~~Webflow integration cards now link to the CMS template page~~ WRONG, reverted at 23:40 (see above) (not published)

- **Joe:** "when i click on an integration card nothing happening, it seems the cards not linked to the template page".
- Cause: every `.int_card` link was in "Collection page" mode with no page chosen, so it rendered `href="#"`. Checked on staging (`virtualfrontdesk.webflow.io/integrations`): all cards were `href="#"`.
- Fix: link set to **Page → Integrations Template** (`6b19b088ae44d27fbbc564f7`). Inside a Collection List, Webflow turns this into a link to the current item (`/integrations/<slug>`).
  - `/integrations` overview: the 6 card links (one per category Collection List): `ac8740f5…4870`, `aecf64be…35c7`, `ceba1ba3…1221`, `97aa2c8a…1878`, `7b02c9fb…6913`, `ca6e1666…cd58`.
  - Template page "More integrations" card: `357f698d…4dda`.
- To verify after Joe publishes: card hrefs on staging should be `/integrations/<slug>`, not `#`.

## 10 Dec 2026 22:16 UTC: Webflow Integrations CMS template page built; Teams Image 1 from Figma; dark-hero logos filled (not published)

- **Template page built.** **Joe:** "lets build the template page". Page "Integrations Template" (`6b19b088ae44d27fbbc564f7`, slug `detail_integrations`), built to the Figma PDP `3999:2901`. All new classes are `intd_*` (page-specific). Shared classes (`pages`, `int_page`, `hero_wrap`, `int_hero`, `int_hero_art`, `u-container`, `int_card*`) are reused, not modified. No global style changed.
  - Body order: Custom Code component (first), Navbar v2, page wrapper `.pages.int_page.intd_page`, Footer.
  - **Hero** (`.hero_wrap.int_hero`, dark): dashes art on the right (combo `.intd_hero_art`, 55% wide, 100% on tablet); breadcrumb "Integration hub" → `/integrations` › {Breadcrumb label} (caret icon from Figma); VFD tile (inline SVG logo) + partner tile (img bound to **Logo for dark background**, alt = Name); H1 = {H1}; sub = {Card line}.
  - **Body**: two columns (main + 15rem sidebar), one column on tablet and phone.
    - Main: Image 1 panel (979/623, radius 20, `#edeff1`, alt = H1, `fetchpriority=high`); category tag = {Category}; H2 = {About heading}; rich text {About body}; "Benefits" + rich text {Benefits}.
    - Sidebar (sticky 6.5rem on desktop, static on tablet/phone): "Start free trial" → `/free-demo-trial`; Helpful resources: User guide → {User guide} and Company website → {Partner website} (both new tab, `rel=noopener`); Install requirements: {Requirement 1}, {Requirement 2} with check icons; Need more information?: Contact sales → `/contact-us`, Privacy Policy → `/privacy-policy`. Icons are inline SVGs exported from Figma (FilePdf, Globe, Check, Headset, Link).
  - **More section** (`#edeff1`): Collection List on the item's **Related integrations** multi-reference, 4 / 2 / 1 columns, cards reuse `.int_card` and link to each item's page.
  - **Deviations from Figma (for Joe):** heading "More integrations" / "Explore other integrations that work with Virtual Front Desk" instead of "More in communication" (related items cross categories, e.g. Stripe → Neat, Webhooks); the ".PDF 1Mb" label on User guide is dropped, because the guides are help-centre web pages, not PDFs.
  - Not done yet: page SEO title / meta description bindings and og:image; Designer visual check (reload the Designer).
- **Broken hero logos fixed.** **Joe:** "all the logos are broken" (partner tile showed alt text "Micr…"). The tile is bound to **Logo for dark background**, which was empty on 7 items.
  - CMS: `logo-for-dark-background` set to the item's existing Logo URL on Microsoft Teams, Slack, WhatsApp, Outlook Calendar (v2), Google Calendar, Microsoft Entra (v2), Stripe (v2). All 7 logos are colour logos that read on the dark tile.
  - Field help text: "Required for the detail page: logo on the dark hero tile. Use the same URL as Logo, or a white version if the colour logo does not read on dark."
- **Microsoft Teams Image 1 from Figma.** **Joe:** "on ms teams integration template page you can use the figma image". Approved with "Upload and set it".
  - Source: Figma panel `3999:3012` exported at 2× (1958×1246). Slider dots removed (flat `#edeff1` behind them), corners filled `#edeff1` (Webflow's panel clips them to radius 20 anyway). WebP q82, 62 KB. Copy in `assets/integration-image-microsoft-teams.webp`.
  - Review sheet: `review-teams-image-2026-12-10.png` (current logos placeholder | new).
  - Bunny: pre-check 404 (storage and CDN), PUT 201, sha256 `3d2bca7efa6d54bd` matches on local, storage and CDN; served as `image/webp`. The old placeholder file stays on Bunny (never overwritten).
  - CMS item Microsoft Teams (`6b19b2a23608279d8fd091e6`): `image-1` → `https://cdn.virtualfrontdesk.com/optimized/integrations/integration-image-microsoft-teams.webp`. Staged only.

## 10 Dec 2026 21:05 UTC: Outlook logo v2 live in CMS; Neat, REST API and Webhooks logos sized to Figma (for review) (not published)

- **Outlook Calendar v2 uploaded and set.** Joe: "Upload and set it".
  - Bunny: pre-check 404 (storage and CDN), PUT 201, sha256 `46e1b4500eb763b2` matches on local, storage and CDN; served as `image/svg+xml`.
  - CMS item Outlook Calendar (`6b19b2a23608279d8fd091ec`): `logo` → `…/integration-logo-outlook-calendar-v2.svg`. Staged only; read back OK.
- **Neat logo.** **Joe:** "match the neat logo size with figma".
  - Figma `3969:263`: the "neat." wordmark is 43×23 in the 63px circle. Live, it's only ~32px wide, because every logo is drawn in a 32×32 box (`.int_card_logo_img` 2rem × 2rem) and the Neat SVG is a wide 41×12.
  - Proposed: `.int_card_logo_img` width 2rem → 2.75rem; height stays 2rem; `object-fit: contain` unchanged. The wordmark then draws ~44×13, as in Figma. Square logos are limited by the height, so they stay 32px. Slack (canvas 25×24) gets ~1px wider.
- **REST API and Webhooks icons.** **Joe:** "those icons are way too big".
  - Figma `3969:272` / `3969:283`: icon box 26×26. Live, the 26×26 SVGs are stretched to 32px (+23%).
  - New `assets/integration-logo-rest-api-v2.svg`, `…-webhooks-v2.svg` and `…-mcp-v2.svg` (MCP is still a draft; same icon family, ready for when it goes live): same paths, canvas `-3 -3 32 32`, so they draw at exactly 26px. The stroke stays 1.73px, as in Figma.
- Review sheet: `review-logo-neat-devtools-2026-12-10.png`: Figma | live now | proposed, plus every other logo with the wider box.
- **Applied 21:15 UTC.** Joe: "Apply all".
  - Bunny: pre-check 404 for all 3 (storage and CDN), PUT 201. sha256 matches on local, storage and CDN: REST API `c419a89bbc685971`, Webhooks `50b893cfa4c8c784`, MCP `f3a0aeccb4eb6e05`; all served as `image/svg+xml`.
  - CMS `logo` field set to the `-v2.svg` URLs for REST API (`…91f8`), Webhooks (`…91fa`) and MCP (`…91fc`, **still a draft**). The dark-background (`-white`) logos are unchanged. Staged only.
  - `.int_card_logo_img`: `width` 2rem → 2.75rem (height 2rem, `object-fit: contain`).

## 10 Dec 2026 20:50 UTC: Webflow `/integrations`: hero pill matches Figma; Outlook Calendar logo v2 ready for review (not published)

- **Hero "INTEGRATIONS" pill.** **Joe:** "the chip in hero not matching with figma, have no stroke or border color".
  - Figma pill `3969:51`: no stroke; fill white 10%; backdrop blur 3.4px; radius 50; padding 8/12; Geist Mono Medium 10px `#ababab`.
  - `.int_eyebrow`: the 0.5px `rgba(255,255,255,0.2)` border is removed (I had added it at 19:20; it wasn't in Figma). Backdrop blur 6.8px → 3.4px. `.int_eyebrow` is the element's only class, so no other border applies.
- **Outlook Calendar logo too big.** **Joe:** "one more icon is too big".
  - The source SVG (`integration-logo-outlook-calendar.svg`, viewBox 25×24) has no padding, so the envelope fills the whole 32px logo box.
  - New `assets/integration-logo-outlook-calendar-v2.svg`: same paths, padded viewBox `-2.8 -2.85 29.7 29.7`. The envelope is now about 26px wide, the same as Google Calendar. A first try at the Stripe/Entra padding (70%) looked too small, so I dropped it.
  - Review sheet: `review-logo-outlook-2026-12-10.png` (before and after, next to Google Calendar, Teams, Slack, Microsoft sign-in v2 and Stripe v2).
  - **Waiting for Joe's approval:** nothing is uploaded to Bunny yet and the CMS is unchanged.

## 10 Dec 2026 20:35 UTC: Webflow `/integrations` hero background matches the dashes image (not published)

- **Joe:** "change the bg color on the hero to match the uploaded bg image … just on this hero to avoid changing the color globally". His screenshot (wide screen) showed the 1440px artwork box as a darker block on the lighter hero background.
- The dashes image background is `#010101` (sampled from `assets/integrations-hero-dashes.webp`; a few edge pixels are `#000000`).
- Set `background-color: #010101` **on the combo class `.hero_wrap.int_hero` only**. It is used on this page only, so the edges of the artwork are no longer visible.
- **Not changed:** the base `.hero_wrap` class keeps its colour variable (`variable-b6de3dc8-…`), and the variable itself is untouched. Every other hero on the site keeps its colour.

## 10 Dec 2026 20:20 UTC: Webflow `/integrations`: active tab follows the section at the top of the screen (not published)

- **Joe:** "in designer it is still jumps … i scrolled on sign in but the menu shows that i am on payments" (screenshot: Sign-in & security heading at the top, Payments tab black).
- **Cause:** Webflow's built-in active state (`w--current`) treats a section as current only while it crosses the **middle** of the screen. The groups are shorter than half the screen, so the section at the top was already above the middle, and the next group got the highlight. Confirmed in the site's own `webflow.js` (links module: `offset = 0.5 * viewport height`). The 20:05 fix removed the gaps but couldn't change this rule.
- **Fix:** a small script in the page's **Footer custom code** (Page settings → Custom code). It is also saved in the repo as `int-nav-scrollspy.js`.
  - It adds `hreflang="en"` to the 6 `.int_nav_link` links. Webflow's own code skips any link with `hreflang`, so its middle-line highlighting stops for these links only. Webflow's smooth scroll on click still works, because it doesn't check `hreflang`.
  - The active tab is the group under a line 30% down the screen (at least 140px, below the nav and the tablet tab row). It uses the same `w--current` class, so the black "Current" style in the Designer still applies. It also sets `aria-current="location"`.
  - On click, the tab you clicked stays black through the whole smooth scroll. Before, it ran through every tab on the way.
  - On tablet and phone, the horizontal tab row scrolls the active tab into view.
- **Tested locally** with the site's real jQuery and `webflow.js`, groups at the real heights (~360px), at 1440×945 and 390×844:
  - Built-in highlighting: with Sign-in & security at the top, **Payments** was active (your bug reproduced). Calendars at the top showed Sign-in & security, and so on. Scrolling slowly gave 4 moments with no tab active.
  - New script: the tab matches the section at the top for all 6 groups. No moment without a tab, never two tabs, and clicking Developer tools shows only Developer tools during the scroll. No console errors.
- **Note:** Webflow doesn't run custom code in the Designer or in Preview. Preview still shows the old middle-line behaviour. The fix shows on the staging (`.webflow.io`) or live site after publishing.

## 10 Dec 2026 20:05 UTC: Webflow `/integrations`: category nav active state no longer blinks (not published)

- **Joe:** "sometime scrolling through the page the active state is dissapearing … one second it is active black the other it is not selected" (screenshots: Sign-in & security heading at the top, no tab active).
- **Cause:** the black tab is Webflow's built-in "current" state for in-page links. It marks a section as current only while that section crosses the **middle line of the screen**. The category groups had a 64px gap between them (48px on tablet). Whenever that gap was on the middle line, no group was current, so the tab went white and came back.
- **Fix (native, no code):** the groups now touch, so one of them is always on the middle line. The space between them looks the same.
  - `.int_content`: gap 4rem → 0 (tablet: 3rem → 0).
  - `.int_group`: `padding-bottom: 4rem` (tablet 3rem). `:last-child` gets `padding-bottom: 0`, so the space before the FAQ doesn't change.
- Expected behaviour: no tab is black above the first group or once the last group (Developer tools) has scrolled past the middle line into the FAQ. That's how Webflow's native active state works.

## 10 Dec 2026 19:35 UTC: Webflow `/integrations` hero: live logo chips, spacing as in Figma (not published)

- **Joe:** "the hero also not matching with my original Figma design"; chose "Build chips as live HTML".
- **Chips layer added:** `div.int_hero_art` (`2552bf0e-…ca0e`), first child of the hero section. It holds 5 chips (Microsoft Teams, Slack, Google Calendar, Okta, WhatsApp) at the Figma `3969:60` positions.
  - Chip: black `#010101`, radius 10px, blur 6.8px, a white 31px logo tile (radius 7px) and a 21px logo. The 12px label fades white → black.
  - The builder turned the `<img>` tags into empty Image elements, so they were replaced with plain `img` elements that load the existing Bunny logos (`cdn.virtualfrontdesk.com/optimized/integrations/integration-logo-<name>.svg`, already live, nothing new uploaded). Empty elements removed.
  - Tablet: art pinned to the left. Phone: art scaled to 60%.
- **Spacing:** text starts 446px from the top of the page, as in Figma. The nav sits over the top of the art, as in Figma.
  - `.hero_wrap.int_hero`: `position: relative`; `padding-top: 0` (this page only; other heroes keep the nav padding).
  - `.int_hero_art`: `top: 0`.
  - `.int_hero_container`: `position: relative; z-index: 2`. `padding-top`: 6rem → 27.875rem (446px) on desktop; 4rem → 26rem on tablet; 16rem on phone.
- **Dashes background: approved and live in the Designer (19:45 UTC).** Joe: "Upload and set it".
  - Bunny: pre-check 404 (storage and CDN), PUT 201, sha256 `3ac2a17b13f6dbae` matches on local, storage and CDN; served as `image/webp`.
  - URL: `https://cdn.virtualfrontdesk.com/optimized/integrations/integrations-hero-dashes.webp`.
  - `.int_hero_art`: `background-image` set to that URL, position 0 0, size 100% auto, no-repeat.
- **Dashes background details:**
  - File: `assets/integrations-hero-dashes.webp`, 2880×820, 15.4 KB. It has the dashes only, because the chips and text are now HTML.
  - Exported from temporary copy `4063:2` with chips and text hidden; the copy was deleted straight after.
  - Review sheet: `review-hero-dashes-2026-12-10.png`.
- `assets/integrations-hero-art.webp` is deleted (it was never uploaded).

## 10 Dec 2026 19:20 UTC: Webflow `/integrations` page: copy says 11, no "All integrations" button, active count white, hero restyled (not published)

- **Copy: 11 integrations; MCP not mentioned until it's live.**
  - **Joe:** "we should add 12 when 12 will be live".
  - Hero sub (`…0138c4`): "…build your own with the API, webhooks, and MCP." → "…with the API and webhooks."
  - Developer tools description (`…013929`): "…with the API, webhooks, and MCP." → "…with the API and webhooks."
  - FAQ 1: "12 tools … (REST API, webhooks, MCP)" → "11 tools … (REST API, webhooks)".
  - FAQ 5: "…with the API, webhooks, or MCP." → "…with the API or webhooks."
  - FAQ 8 answer: the MCP clause is removed. Next step: "…to see the endpoints, webhooks, and MCP server." → "…to see the endpoints and webhooks." (new paragraph `80fbfafa-…8368`, old one removed).
  - The page FAQPage JSON-LD is updated to match.
- **"All integrations" button removed from the left nav** (`…0138cf`). **Joe:** "i do not think we need all integration button on the left".
- **Active tab count now visible.**
  - **Joe:** "on active black tab the number of integrations should be white".
  - `.int_nav_count`: `color: rgba(9,9,9,0.35)` → `color: inherit; opacity: 0.7`. The count follows the tab text: grey on white tabs, white on the black active tab.
- **Hero matched to Figma `3969:35` (text styles).** **Joe:** "the hero also not matching with my original Figma design".
  - `.int_eyebrow`: background `#232323` → `rgba(255,255,255,0.1)`; 0.5px `rgba(255,255,255,0.2)` border; backdrop blur 6.8px; padding 8/12; 10px; letter-spacing 0. JetBrains Mono stays: Geist Mono isn't loaded on the site.
  - `.int_h1`: 46px (2.875rem), line-height 1.19, weight 700; 36px on small screens.
  - `.int_hero_sub`: colour `#ababab`, weight 500, max-width 34rem.
  - `.int_hero_text`: max-width 34rem; gap 1.25rem → 1.5rem (24px, as in Figma).
  - `.int_hero_btns`: margin-top 0.5rem → 0.
  - `.int_hero_container`: padding-bottom 4.75rem → 3.5rem.
  - **Artwork (dashes + 5 logo chips):** first exported as one flat image (`assets/integrations-hero-art.webp`, 23.7 KB, from temporary copy `4059:2`, deleted straight after). Joe chose "Build chips as live HTML" instead, so that file is deleted (see 19:35 entry). Review sheet kept: `review-hero-art-2026-12-10.png`.

## 10 Dec 2026 18:55 UTC: Webflow `/integrations` page fixes (FAQ, sticky nav, filters, logos)

Page "Integrations" (`6b19ccb2b49873dccd47445c`, slug `integrations`, created 9 Dec 21:48 UTC). Not published.

- **FAQ replaced with the homepage version (light theme).**
  - **Joe:** "you need the light theme version of the faq", then "no you grabbed the worng faq", then "try one from homepage".
  - Removed my custom details/summary FAQ section (`630eb4e6-…a56c`) and its `int_faq_*` classes.
  - New section `f38cf748-…503b1e` (`section.int_faq_section`, `data-theme="light"`), placed after the browse section. It uses the homepage classes and markup:
    - `u-container`, `section_heading_centered` and `accordion_wrap_new`, with 9 `.accordion` items.
    - Each item has a real `<button class="accordion-header">` (ids `int-faq-btn-1…9`) and the FAQ badge, with the closed/open SVGs, the Answer / Why it matters / What to do next tags, and `u_link_brand` links.
  - The builder first turned `<button>` into Link blocks, so I replaced them with DOM `button` elements, exactly as on the homepage.
  - Added the homepage accordion style embed (`5f0de5f4-…350b`) at the top of the section.
  - The open/close script already runs site-wide in the footer code.
  - Copy: the 9 Figma Q&As. The Slack/WhatsApp answer is the corrected one. ⚠ The first answer says "12 tools … MCP", but MCP is a draft CMS item, so only 11 are live (fact check before publishing).
- **Sticky category nav fixed.**
  - **Joe:** "the categories is not sticking when scrolling the page".
  - Cause: the shared `.u-container` class has `overflow: hidden`, which stops `position: sticky` from working inside it.
  - Fix: the combo `.u-container.int_browse_container` is now `overflow: visible`, and I removed `overflow-x: clip` from the base `.int_browse_container`. The global `u-container` is untouched.
- **Cards now filtered by category.**
  - **Joe:** "cards are not filtered in categories".
  - All 6 Collection Lists are filtered on Category (`category-2`) and sorted by Order ascending. The filter, for example, is `[{"fieldSlug":"category-2","operator":"equals","value":"<option id>"}]`.
  - Communication `f4e0a72e-…efa1`, Calendars `d5976b4d-…46c6`, Sign-in & security `f4152321-…d40a`, Payments `c236ec63-…2ff8`, Devices `8fda5a94-…d21a`, Developer tools `60551e98-…31a4`.
  - Earlier attempts failed with a server "component map" conflict; these writes went through and read back correctly.
- **Card logos load.**
  - **Joe:** "thge icons are not loading", "on each card".
  - The HTML-embed logos are replaced by a native DOM `img.int_card_logo_img` in each card. `src` is bound to the CMS Logo field and `alt` to Name, with width/height 32 and lazy loading.
- **Microsoft sign-in and Stripe logos too big.**
  - **Joe:** "microsoft sign in and stripe icons are too big in comparison to thers".
  - Made padded v2 SVGs, `assets/integration-logo-microsoft-entra-id-v2.svg` and `assets/integration-logo-stripe-terminal-v2.svg`, plus the comparison `review-logo-sizes-2026-12-09.png`.
  - **19:00 UTC, Joe approved "Upload both":**
    - Uploaded to Bunny `website-images-and-video/optimized/integrations/`. Each path returned 404 before its PUT, so nothing was overwritten; each PUT returned 201.
    - sha256 matches on local, storage and CDN: Entra `cfd58346df426298…`, Stripe `75c2aefb0e4c1eb4…`.
    - CMS `Logo` field updated, staged only and not published:
      - Microsoft sign-in & Azure groups (`…91f2`): `integration-logo-microsoft-entra-id.svg` → `…-v2.svg`.
      - Stripe Terminal (`…91f4`): `integration-logo-stripe-terminal.svg` → `…-v2.svg`.
    - Rollback: set both fields back to the old URLs. The v1 files are still on Bunny.

## 9 Dec 2026 ~20:40 CET: 11 integration detail pages built from Joe's Teams PDP (no images)

- **Joe:** "all should have their pages in Figma first just without the images, please prepare the content now".
- **Content:** written for all 12 integrations in `CONTENT.md`.
  - Sources: help.virtualfrontdesk.com (newest, wins when sources differ), the older knowledge base on virtualfrontdesk.com, and the /features, /api, /visitor-management and /neat pages.
  - To reach the help center, I added `help.virtualfrontdesk.com` to the environment's allowed hosts (approved).
- **11 new frames,** each a clone of Joe's "INTEGRATIONS · OPTION 2 · PDP" (`3999:2901`), which I didn't touch.
  - They sit in one row at y 6400, starting at x −11128, 1640 px apart, below the PLP and PDP, so nothing overlaps.
  - Names: "INTEGRATIONS · OPTION 2 · PDP · <name>".
  - IDs: Slack `4034:46`, WhatsApp `4035:58`, Outlook Calendar `4035:552`, Google Calendar `4035:1052`, Okta `4035:1552`, Microsoft sign-in & Azure groups `4035:2032`, Stripe Terminal `4036:74`, Neat `4036:560`, REST API `4036:1043`, Webhooks `4036:1532`, MCP for AI assistants `4036:2021`.
- **What changed in each clone:**
  - Text only: breadcrumb, H1, hero line, category tag, About heading and body, Benefits (still a bulleted list), sidebar partner-website row, two install requirements, and the "More in …" title and subtitle.
  - The ".PDF 1Mb" label next to User guide now reads "Help center".
- **Hero logo:**
  - The Teams icon in the second dark tile is replaced with a copy of the partner logo from that integration's overview card.
  - On the dark tile, the copies of the Okta, REST API, Webhooks and MCP icons and the Neat wordmark are recoloured white. The overview cards keep their originals.
- **Image panel:** the laptop/Neat visual and the carousel dots are hidden, not deleted, so the grey panel is an empty placeholder.
- **"More in …" cards:** copies of the matching overview cards, with the corrected card lines for Slack, WhatsApp and Okta.
  - Payments and Devices have no siblings, so they get "More integrations": Stripe shows Neat + Webhooks; Neat shows Teams + Stripe.
- **Sidebar fit:** I shortened "Stripe account + Terminal S700" → "Stripe Terminal S700" and "Professional or Enterprise plan" → "Professional or Enterprise", so the check icon no longer overlaps. All other rows measured clear.
- **Not touched:**
  - Joe's Teams PDP.
  - The PLP. Its WhatsApp, Slack and Okta card lines still use the old wording; `CONTENT.md` has the proposed replacements.

## 9 Dec 2026 ~19:45 CET — Teams texting corrected (Jeff's feedback, text only)

- **Jeff:** "For MS Teams you cannot reply by text to the station. You can receive a text that someone clicked your button from the station but you cannot send back a text."
- **I scanned the whole Integrations page** for SMS, text, reply and message wording, and changed only the 5 Teams text nodes that implied two-way texting. Styles, bullets, layout and frame titles are unchanged.
  - PDP Benefits `4006:6753`, bullet 3: "Reply to visitor text messages without leaving Teams" → "Get a text in Teams when a visitor taps your button at a station".
  - PDP card text `3999:2921`, the hidden copy `4011:6923`, and the PLP Teams card `3969:154`: "Route visitor video calls and SMS into Teams, so staff answer from the app they already use." → "Answer visitor video calls in Teams, and get a text when someone taps your station button."
  - PLP FAQ Teams answer `3977:2782`: "Visitor video calls and SMS go straight into Teams, so staff answer…" → "Visitor video calls ring straight in Teams, so staff answer… When a visitor taps your button at a station, you also get a text in Teams." The item grows by one line, from 48 to 72 px; the screenshot checked fine.
- **Left as they are:** the Slack and WhatsApp texts (`4011:6936`, `4011:6952`, `3969:167`, `3969:183`, `3979:77`). They aren't about Teams. "Get a visitor's SMS … in WhatsApp and answer from your phone" may need the same check with Jeff.

## 8 Dec 2026 ~22:20 CET — Copy filled in Joe's "INTEGRATIONS · OPTION 3" Teams PDP (text only)

- Joe asked for the About and Benefits copy in his own PDP frame (`3999:2901`). I changed **only these two text nodes**. Joe's heading, tag, visual and layout are untouched.
- **About** (`4002:6680`, was "Lorem ispum..."): "Virtual Front Desk integrates natively with Microsoft Teams. When a visitor taps Call at a lobby station, the video call rings straight in Teams, so your team answers in the app they already use, from the office or from home. Send calls to individual employees, call queues or auto attendants. There is no separate app to install and no third-party connector to maintain."
- **Benefits** (`4006:6753`, was placeholder bullets): 5 bullets, still a single bulleted text node.
  - Answer lobby video calls in Microsoft Teams, from any location
  - Route calls to individual users, call queues or auto attendants
  - Reply to visitor text messages without leaving Teams
  - Sign in with Microsoft and sync users from Azure groups
  - No extra app or third-party connector to install or maintain
- **Layout:** both text nodes now wrap at 751 px, the width of Joe's title, using fixed width and auto height. The Header frame grows from 245 to 365 px.
- **Copy sources:** the live /features Teams card (users, call queues, auto attendants) and the earlier native-integration FAQ (SMS, Microsoft sign-in, Azure groups).
- **To verify with the product team:** that SMS replies are handled from inside Teams.

## 8 Dec 2026 ~21:30 CET — Teams page rebuilt (v2) in VFD's own dark visual language; v1 removed

- **Joe's feedback on v1:** poor UI, weak UX thinking, a white hero under a dark navbar, and Envoy was meant as content/structure reference only.
- **v1 removed:** my rejected frame `3983:57` is deleted. It was my own work; none of Joe's frames were affected.
- **Before rebuilding,** I studied the live site (visitor-management, api, home). The language is:
  - Black pages under the dark navbar, with a dashed dot-matrix pattern.
  - Geist Mono tag pills, big white Manrope headlines, green CTAs.
  - Dark `#1a1a1a` tiles, numbered step cards, a green CTA band, and a dark FAQ.
  - The API page is the closest sibling to an integration page.
- **v2:** "INTEGRATION · MICROSOFT TEAMS (v2)" (`3991:103`), 1440 × ~7360, at v1's old position.
  - Built from clones of the API page (`3570:1262`) sections. Only copy, icons and the hero visual changed.
- **Structure follows the visitor's questions:**
  1. **Navbar + hero** "Answer visitors right inside Microsoft Teams", with Start Free Trial and Talk to our team.
     - The hero visual `3994:108` replaces the API code windows (hidden, not deleted).
     - It shows the Teams "Virtual Front Desk is calling you" glass window (from the VM laptop visual, scaled up), a "Lobby station · Visitor is calling" status pill, and a glass visitor SMS chip.
  2. **How it works:** the API diagram re-labelled, with stations on the left (video calls, visitor SMS, lobby station, team sign-in) → Virtual Front Desk → Microsoft Teams on the right (answer video calls, reply to SMS, sign in with Microsoft).
     - Teams and Microsoft logos replace the API icons.
     - It's followed by 3 "What your team gets" cards.
  3. **Built for IT** chapter, with 4 tiles: Microsoft sign-in, Azure group sync, Native integration, SOC 2 certified (Type 1, as stated in the site footer).
  4. **Getting started:** 4 steps (trial → connect Teams → choose who answers → go live).
  5. **Green CTA band:** "Answer your next visitor in Microsoft Teams".
  6. **Dark FAQ:** 5 Teams questions. The answer bodies still need writing.
  7. **More integrations:** Slack, WhatsApp, Outlook Calendar, Google Calendar, with logos.
  8. **Footer.**
- **To verify with the product team:**
  - Setup steps 2–3 (admin consent, choosing who answers).
  - "Desktop / Mobile / Web" chips.
  - The SOC 2 Type 1 wording.
  - FAQ answers.

## 8 Dec 2026 ~20:30 CET — Integration detail page (PDP) template: Microsoft Teams (v1, rejected and removed at ~21:30)

- **What:** new frame "INTEGRATION PAGE · MICROSOFT TEAMS (TEMPLATE)" (`3983:57`), 1440 wide.
  - It sits 400px to the right of Option 2, at the same y.
  - It's modelled on Envoy's app pages and built with the vfd-feature-cards skill.
- **Sections, top to bottom:**
  1. **Header** (white):
     - "← All integrations" breadcrumb.
     - App icon tile with the Teams logo.
     - "Microsoft Teams by Virtual Front Desk".
     - Tags: "Native integration" (green) and "Communication".
     - One-line pitch.
     - Buttons cloned from the site: "Book a demo" and "Contact sales".
  2. **Overview** (white):
     - Explainer visual `3985:69`: Lobby station (Neat Frame, "Call reception") → Teams hub → "Anna Lee answered · Video call in Teams" and "Visitor SMS".
     - "About the integration" and "Benefits" (6 checks).
     - Right sidebar: Category, Works with, Requirements, Resources, Support.
  3. **How it works with Teams** (`#EDEFF1`): 3 feature cards.
     - "Answer video calls in Teams": reuses the existing MacBook "is calling you" visual from the VM page card `3576:59912`.
     - "Reply to visitor SMS" (`3985:115`): new Teams chat visual with a "Reply sent as SMS" toast.
     - "Microsoft sign-in & Azure groups" (`3985:232`): new synced-groups visual with a "Sign in with Microsoft" button.
  4. **FAQ** (`3983:250`): cloned from the Option 2 FAQ, 3 Teams questions.
  5. **More integrations:** Slack, WhatsApp, Outlook Calendar, and Microsoft sign-in cards cloned from Option 2.
  6. **Footer:** cloned.
- **Not touched:** Option 1, Option 2, and the VM page. All other elements are clones.
- **To verify with the product team:**
  - Sidebar "Requirements" (Microsoft 365 with Teams, VFD admin access).
  - The setup FAQ wording (admin connects the Microsoft 365 tenant, approves access, chooses recipients).
  - Whether "Stations on Neat devices" belongs under "Works with".
  - Resource link targets.

## 8 Dec 2026 ~19:50 CET — Dedicated Microsoft Teams FAQ item (Joe: VFD has a native Teams integration)

- **Teams item** (`3977:2762`), now item 2 directly under "What integrations…":
  - Question: "Does Virtual Front Desk integrate with Microsoft Teams?"
  - The answer says it is a **native** integration: calls and SMS go straight into Teams, there is no separate app or third-party connector, and users can sign in with Microsoft and sync from Azure groups.
  - Link: Book a demo.
- **Highlight:** turned on the item's existing hidden "Tag 2" pill (`3977:2768`) and labelled it "Native integration". It sits next to the FAQ pill and uses the design's own light blue tag style.
- **Slack/WhatsApp:** moved out into their own item (`3979:57`, item 3): "Can I get visitor alerts in Slack or WhatsApp?" → Contact sales.
- **FAQ now has 9 items, in this order:**
  1. Integrations overview
  2. Microsoft Teams
  3. Slack/WhatsApp
  4. Connect
  5. Developer
  6. Calendars
  7. Security
  8. Build your own
  9. Not listed

## 8 Dec 2026 ~19:36 CET — FAQ section added to "INTEGRATIONS · OPTION 2"

- **What:** I cloned the Visitor Management FAQ section (`3558:46284`, page `3382:8684`) into
  "INTEGRATIONS · OPTION 2" (`3969:34`). The new section is `3977:2645`, named "FAQ · Integrations".
  It sits between the category content (`3969:107`) and WEBSITE FOOTER (`3969:312`).
- **Same design as VM:** FAQ pill, question row with minus button, and "Answer / Why it matters / What to do next"
  blocks, with green underlined link text.
- **Changes from the VM copy:**
  - 8 items kept, 3 removed.
  - Subtitle typo fixed in the clone only ("fill free" → "feel free"). The VM page is unchanged.
- **Not touched:**
  - Frame title "INTEGRATIONS · OPTION 2".
  - Hidden hero artwork `3969:57`.
  - Category sections, nav, frame position.
  - Option 1.
  - The VM source section.
- **Draft copy (for review), taken from the integration card texts on the page:**
  1. What integrations does Virtual Front Desk support? → Book a demo
  2. How do I connect an integration? → Contact sales (*verify: "sign in to the other app, approve access, no code"*)
  3. Do I need a developer to set up integrations? → Book a demo
  4. Can staff answer visitors from Microsoft Teams or Slack? → Book a demo
  5. How do the calendar integrations work? → Contact sales
  6. Are Virtual Front Desk integrations secure? (Okta/Microsoft SSO + MFA, Azure groups, scoped API keys, signed webhooks) → Contact sales
  7. Can I build my own integration? (REST API, webhooks, MCP) → Explore the API
  8. What if my tool isn't listed? → Contact sales
- **Left out on purpose:** pricing/plans and certifications such as SOC 2. I could not confirm either from the page.

## 9 Dec 2026 · 19:45 UTC — Figma text fixes in Joe's Teams PDP and on the overview cards (briefing Q17/Q18)
Text layers only; no layout, size or style changes. The Teams frame 3999:2901 grew from 3226 to 3250 px tall because the About body auto-heightened from 3 to 4 lines.

| Node | Where | Before | After |
|---|---|---|---|
| 4002:6680 | Teams PDP · About body, last sentence | "There is no separate app to install and no third-party connector to maintain." | "Video calls need no extra app or connector. For text notifications, install the free Virtual Front Desk SMS app in Teams. Everyone who answers must be a Microsoft Entra ID user." |
| 4006:6753 | Teams PDP · Benefits, bullet 5 | "No extra app or third-party connector to install or maintain" | "No third-party connector: video works out of the box, texts via the free VFD SMS app" |
| 4006:6710 | Teams PDP · Install requirement 1 | "MS Teams admin" | "Teams Phone licence" |
| 4006:6716 | Teams PDP · Install requirement 2 | "VFD Admin Role" | "Entra ID users + SSO" (56 px clear of the check icon) |
| 4011:6936 | Teams PDP · More-in-category Slack card | "Send an instant message to a channel or person when a visitor taps a station button." | "Get a Slack message, and an optional channel post, when a visitor taps your station button." |
| 4011:6952 | Teams PDP · More-in-category WhatsApp card | "Get a visitor’s SMS or a video call link in WhatsApp and answer from your phone." | "Get a WhatsApp alert, or a tap-to-join video call link, when a visitor calls you." |
| 3969:167 | Overview (PLP) · Slack card | as 4011:6936 | as 4011:6936 |
| 3969:183 | Overview (PLP) · WhatsApp card | as 4011:6952 | as 4011:6952 |
| 3969:238 | Overview (PLP) · Okta card | "Let your team sign in with Okta, require SSO, and enforce MFA." | "Let your team sign in with Okta, require SSO, and enforce MFA through your Okta policy." |

**Not changed:**
- The H1 "Virtual front Desk and Microsoft Teams" (capitalisation suggestion still open).
- The sidebar ".PDF 1Mb".
- The "auto attendants" mention, still ⚠ for the pre-publish check.
- The call-limitations point, kept for an FAQ rather than the main page.

**Review images:**
- review-teams-text-2026-12-09.png (before left, after right).
- review-overview-cards-2026-12-09.png.

## 9 Dec 2026 · 19:48 UTC — Webflow CMS collection "Integrations" created (not published)
- **Collection:** id `6b19b088ae44d27fbbc564f1`, slug `integrations` (template URL `/integrations/<slug>`).
- **Fields (22 custom), with Webflow field IDs:**
  - Category (Option, required) `76ae5e6f…` with options Communication · Calendars · Sign-in · Hardware & payments · Developers
  - Order (Number) `25cebc7d…`
  - Card line `052bab55…`
  - Breadcrumb label `fee06626…`
  - H1 `70b7cec6…`
  - About heading `e5c1faaf…`
  - About body (RichText) `b7347ab3…`
  - Benefits (RichText) `c048e169…`
  - Requirement 1 `2b6aa3a0…`
  - Requirement 2 `c066e5b5…`
  - Plan `b7683121…`
  - User guide (Link) `ff61eb01…`
  - Partner website (Link) `99f90013…`
  - Logo (Link, Bunny) `449248e7…`
  - Logo for dark background (Link, Bunny) `3ed2ab64…`
  - Image 1–4 (Link, Bunny): `68e9f8b2…`, `ef613665…`, `27314f6f…`, `7bfa815b…`
  - Related integrations (MultiReference → Integrations) `63f27064…`
  - SEO title `109d3d08…`
  - Meta description `c5cad0ca…`
- **Rollback:** delete the collection in Webflow → CMS. Nothing references it yet.

## 9 Dec 2026 · 19:57 UTC — CMS: Category field recreated, 12 items added (nothing published)
- **Category field.** Deleted the 5-option field (it had no data) and recreated it with the **6 categories from the Figma overview** (3969:34): Communication, Calendars, Sign-in & security, Payments, Devices, Developer tools. The new field ID is `17fd0427…` and its slug is `category-2`, because Webflow keeps the old slug reserved.
- **12 items.** Copy comes from the Figma PDP frames, with the Teams text as corrected at 19:45 UTC.
  - 11 are staged, not drafts. They go live only when Joe publishes.
  - **MCP is a draft** (`6b19b2a23608279d8fd091fc`).
  - Item IDs share the prefix `6b19b2a23608279d8fd091` and end in: Teams e6, Slack e8, WhatsApp ea, Outlook ec, Google ee, Okta f0, Entra f2, Stripe f4, Neat f6, REST f8, Webhooks fa, MCP fc.
- **Order within each category** follows the Figma overview.
- **Related integrations** match the Figma "More in …" rows: Teams↔Slack/WhatsApp, Outlook↔Google, Okta↔Entra, Stripe→Neat+Webhooks, Neat→Teams+Stripe, and REST/Webhooks/MCP point to each other.
- **Plan:** Slack, WhatsApp, Outlook, Google, Okta, Entra and Neat are "All plans"; Stripe is "Enterprise"; Teams, REST, Webhooks and MCP are "Professional or Enterprise" (the Teams plan is still ⚠).
- **Partner website:** REST, Webhooks and MCP point to /api (the "API reference").
- **SEO title and meta description** written for all 12 (134–155 characters).
- **CMS-only copy fix:** Joe's Figma H1 "Virtual front Desk and Microsoft Teams" and about heading "…Microsoft teams…" are capitalised correctly in the CMS. Figma is left as is.
- **Empty for now:** Logo, Logo for dark background, Image 1–4. These are Bunny uploads, which need Joe's side-by-side approval first.

## 9 Dec 2026 · 20:10 UTC — Logos + Image 1 placeholders prepared (NOT uploaded yet; awaiting Joe's OK)
- **17 logo SVGs** in `assets/`: 12 card logos, exported from the Figma overview cards (3969:34), plus 5 white versions for the dark hero tile: Okta, Neat, REST API, Webhooks, MCP.
  - The MCP icon wouldn't export as SVG (a stroke-only vector), so its SVG was rebuilt from the vector path using the same stroke 1.733 and round caps.
  - Stripe's icon is a bitmap in Figma. It's rendered at 240 px and embedded as WebP inside the SVG (1.5 KB).
  - The Figma file is unchanged. A temporary copy made for the Stripe render (4050:90) was deleted right away.
- **12 Image 1 placeholders,** `integration-placeholder-<slug>.webp`, 1958×1246: 2× the 979×623 image panel, on its grey #EDEFF1, with the VFD tile · dots · partner tile. 13–18 KB each.
- **Planned Bunny paths** (new files only: a 404 check before each PUT and a sha check after):
  - `https://cdn.virtualfrontdesk.com/optimized/integrations/integration-logo-<slug>.svg`
  - `…/integration-logo-<slug>-white.svg`
  - `…/integration-placeholder-<slug>.webp`
- **Review sheet:** review-logos-placeholders-2026-12-09.png

## 9 Dec 2026 · 20:07 UTC — Bunny upload + CMS image fields filled (Joe approved; nothing published)
- **Upload:** 29 new files at `website-images-and-video/optimized/integrations/`.
  - Each path returned 404 before its PUT, every PUT returned 201, and every storage sha256 matched the local file. Hashes are in the session log (first 16 characters).
  - CDN spot check: the Teams logo SVG, the Okta placeholder WebP and the Neat white SVG all return 200 with the correct content-type.
- **CMS items:** all 12 now have `Logo` and `Image 1` (`cdn.virtualfrontdesk.com/optimized/integrations/...`).
  - `Logo for dark background` is set for Okta, Neat, REST API, Webhooks and MCP only. The others fall back to `Logo`.
- **Rollback:** clear the fields in the CMS. The Bunny files can stay, since nothing else references them.
