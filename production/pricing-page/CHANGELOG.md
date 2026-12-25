# /pricing page — change log

Webflow page `675dbe2fdf9032dc756b426d`. Newest first. Nothing here is published; Joe publishes.

## 25 Dec 2026 14:55 UTC: **Webflow** — FAQPage schema trimmed to the 6 visible questions (Joe)

- /pricing JSON-LD: removed the 6 questions that are no longer on the page:
  - payment methods
  - hardware
  - devices
  - emergency message
  - badges
  - pay at the station
- The FAQPage now matches the visible FAQ: trial, cancel, per station, stations/locations, prepaid credit and AI Assistant billing. The SoftwareApplication node is unchanged.
- The removed Q&As are saved in `production/pricing-page/faq-removed-from-schema-2026-12-25.json`, to restore if they go back on the page. Not published.

## 25 Dec 2026 13:22 UTC: **Webflow** — "AI Assistant" everywhere, pricing FAQ answers follow Jeff's table (Joe)

- **AI Assistant naming** (/pricing):
  - Monthly tab add-on card: title "AI Agent" changed to "AI Assistant".
  - Its description now matches the Annually tab ("Add AI Assistant to any plan…").
  - All five "How AI agent works" button texts (visible and screen-reader) changed to "How AI Assistant works".
  - The FAQ question, its answer and the prepaid-credit answer now say "AI Assistant".
  - The "Assistnat" typo was already fixed in the Designer before this change.
- **FAQ answers checked against the comparison table:**
  - Trial, station/locations and AI billing were already correct.
  - Cancel: now says "no contract" and "Your plan stays active until the end of the paid period" (from the table).
  - Per station:
    - Added "All prices are in USD, and there are no setup fees".
    - Users and groups now say "$7 per month for each user beyond the five included" and "…group beyond the one included".
    - Essential now reads "for one user… visitor sign-in and sign-out, without video or phone calls" (was "check-in only… no video calls").
  - Prepaid credit: added the $1,000+ effective prices ($23 / $39 / $87).
- **JSON-LD FAQPage** on /pricing updated to the same texts.
- ⚠ The schema lists 12 questions, but only 6 are on the page. Payment methods, hardware, devices, emergency message, badges and pay at the station are not visible. This predates this change; Google expects FAQ schema to match visible content. Not changed.
- MS Teams page: its cost answer already matches the table, and it has no "AI Agent" text. Not published.

## 25 Dec 2026 13:08 UTC: **Webflow** — plan cards match Jeff's comparison table (Joe)

- /pricing, both tabs:
  - "Customization / branding" moved from the Professional card to the Essential card (the table: included on Essential).
  - "Azure Employee Directory" moved from the Enterprise card to the Professional card, after Microsoft Teams integration (the table: included on Professional).
  - The groups line changed to "$7 per extra group (1 included)".
- MS Teams page `6b26f0018a4917192a1c0a34` (draft):
  - Both card list copies: Azure moved from Enterprise to Professional, and the groups line got the same text.
  - That page has no Essential card, so Customization stays on Professional, which is true.
- Existing list items were moved, not rebuilt, so their classes and styles are kept.
- ⚠ Card heights not checked visually: Essential gains one item, Enterprise loses one. Not published.

## 25 Dec 2026 12:58 UTC: **Webflow** — comparison table restyled natively (Designer no longer unstyled)

- Joe and Jeff saw the table unstyled in the Designer because the embed CSS isn't rendered there. All visual styles are now native Webflow classes (`cmp_*`, with combos, pseudo states and the medium / small breakpoints). New combos `cmp_group.is-closed` and `cmp_pm.is-plus`. Test classes `cmp_t2` and `cmp_test` removed.
- Embed `3bdb7b2d-…` now holds only 5 state rules plus the script (`comparison-table/embed.html`):
  - the table stays hidden until the pill is clicked;
  - rows of closed groups are hidden;
  - "i" explanations are hidden until clicked;
  - the info-button active state.
- **Designer:** every group and every "i" explanation is open and visible, so Jeff can edit them. **Live:** the script closes groups 2–7 on load, so only "Pricing & usage" starts open (Joe).
- Tick centred in its circle: `translate(-50%,-64%) rotate(45deg)`, measured at 9.0 / 9.0 in the 18 px circle. Ticks and dashes centred vertically in cells: `align-items` and `align-content` center, padding 21/21 (tablet 18/18), icon offsets 0. Phone keeps 6/14, because the values sit under the label there.
- Checks:
  - Local Designer-only and live previews at Pixel 7 and 1440 px.
  - Audits: accessibility, page settings and invalid styles all 0.
  - ⚠ The Designer view itself is not verified: the snapshot tool failed (the Designer is probably not open). Not published.

## 25 Dec 2026 11:55 UTC: **Webflow** — plans comparison table (inline, Figma 4587:3801)

- Built after the plan tabs in `#pricing-plans`: `cmp_wrap` `51248cd7-…ee1b` > `cmp_frame#compare-plans` (bar with H2 + close button, HTML table `9a06e2dc-…77f3` with 7 groups / 37 rows) + `cmp_foot` `ce6baab2-…bf92` ("All prices in USD", toggle pill) + HtmlEmbed `3bdb7b2d-…` (CSS + script).
- Content: Jeff's final email table (23 Dec) with his corrections; record in `comparison-table/content.md`, generator `build.py`, markup `table.html`, embed `embed.html`.
- 46 real `button` elements (aria-expanded / aria-controls). Closed by default on the live page only after the script runs; Designer and no-JS show the table.
- Audits: a11y, page settings, invalid styles 0; performance only the known CookieYes + GTM items.
- ⚠ Raw `class` attributes duplicate the Webflow classes on 258 DOM elements: check the published HTML. ⚠ Station themes on Essential (see WEBSITE-LOG). Not published.

## 21 Dec 2026 21:53 UTC: **Webflow** — Enterprise label "For multiple locations"

- Was "For multi-location organizations", which hit the "Popular" chip. Changed on both tabs of /pricing and the MS Teams page; fits on one line down to 360 px. Not published.

## 21 Dec 2026 21:19 UTC: **Webflow** — Enterprise is the featured (popular) plan

- `data-plan="featured"` moved from both Professional cards to both Enterprise cards; the "Popular" chip moved to the Enterprise head (Annually). CSS comment updated, rules unchanged. Matches the MS Teams page. Not published.

## 21 Dec 2026 19:25 UTC: **Webflow**: plan card type matches the Teams page (Joe)

- Embed `76696481-…` (`pricing-cards-css.html`): plan title 36 → 30 px at every width (32 px phone override removed), subtitle 18 → 16 px, feature list items 16 → 14 px. Readback identical. AI add-on card unchanged (own styles).
- ⚠ Not checked visually in the Designer yet.

## 21 Dec 2026 18:10 UTC: **Research**: competitor gaps and AI readiness (no site change)

- Claude Doc for Jeff: https://claude.ai/artifact/WN8GQoQwgjv9TmSCjJnBTS. 15 questions competitors answer that /pricing doesn't, a 6-vendor snapshot, 9 AI-search tests, 8 causes and 8 ranked fixes.

## 21 Dec 2026 16:10 UTC: **Figma**: comparison modal check icons 22 → 18 px

- Component `4474:30` rescaled; check cells re-centred in both modals.

## 21 Dec 2026 16:00 UTC: **Figma**: plans comparison table modal (design only)

- Modal `4475:220` in frame `4465:25448` (Webflow-style comparison table, 7 collapsible groups, info icon per row, one row shown with its explanation open). All-open content spec `4474:147`. Components in `4474:29`.
- No Webflow change (Joe's rule for this task). See WEBSITE-LOG 16:00 for the ⚠ items.

## 21 Dec 2026 15:50 UTC: **Webflow**: FAQ expanded to 12 questions

- 8 new accordion items (ids `faq-btn-5..12` / `faq-panel-5..12`, same classes as the old 4): what counts as a station and do locations cost extra; AI Agent billing; payment methods; hardware and where to buy it; which devices can be a station; emergency message; badge printing; visitor payments at the station.
- The 4 old answers now match the KB "FAQ Subscription and Plans" (Enterprise example, $7 per extra group, Essential = check-in only, prepaid credit covers the AI Agent and never expires).
- Page JSON-LD: one `@graph` object with SoftwareApplication (unchanged) + FAQPage (12 Qs). File: `pricing-jsonld.json`.
- ⚠ Station-vs-location billing is inferred; emergency-message plans aren't stated in the KB; only credit card and Microsoft Marketplace are named as payment methods. "Bookable resources" (Envoy) skipped: no such VFD feature.
- Designer snapshot: `pricing-faq-designer.png`.

## 21 Dec 2026 15:20 UTC: **Webflow**: AI agent add-on card matches Figma 4455:22158

- Both add-on cards (Annually and Monthly tabs): an "Add on to any plan" header and a #171717 inner panel holding the text column and the 2-cell price box (512 px, full panel height).
- The title is "AI Agent" in both. The button reads "How AI agent works" and links to /ai-receptionist in both (the Monthly card linked to /free-demo-trial).
- New classes `add_on_head`, `add_on_panel`, plus `cc_addon` combos on the existing classes. No global style changes. Old icons hidden.
- At ≤991 px the price box drops under the text, full width. Phone: title 32 px, prices 22 px.
- ⚠ Figma has "+ $0.10/min" Bold; the build uses SemiBold for both prices. The hidden "-20%" chip in the Figma layers is not built.
- Side by side: `ai-agent-card-figma-vs-webflow.png`.

## 21 Dec 2026 13:20 UTC: **Webflow**: client stories slider: title, arrows, 5-dot window, live counter

- H2 "Stories from the front desk" over the grey subtitle (`client_reviews_titles` wrapper).
- Arrows: 32 px square buttons bottom right (`.left-arrow-2.cc_stories` / `.right-arrow-2.cc_stories`). Chevrons centred with `u-margin-trim-off` (the global margin-trim rule had cancelled the icon's `margin:auto`).
- Dots: 5 visible (`.slider-dots.cc_stories` 3.75rem, overflow hidden). The strip slides with the active dot; at the last card the active dot is the right-most one.
- Counter: the script writes the card count into "16 stories to read".
- Embed `414ec69f-…` now holds the equalizer plus `client-slider-loop.js` (dot-sync script removed). Same on the homepage footer; homepage card cloning removed. Read back after writing.

## 21 Dec 2026 12:16 UTC: **Webflow**: client stories slider loops endlessly

- Problem: after the last card the row showed 2 cards and then blank space before it jumped back to the first card.
- Fix: `client-slider-loop.js` is appended to the section embed `414ec69f-cb44-d53a-0d05-7ef1c31267c5`; the existing equalizer and dot-sync scripts are unchanged. The same script is in the homepage footer code.
- Tested at 1440 and Pixel 7, forwards and backwards. See WEBSITE-LOG.

## 21 Dec 2026 11:45 UTC: **Webflow** — tab switcher matches the MS Teams page

- The tabs wrapper gets `data-vr="price-tabs"`, and the cards CSS gets the Teams tab rules: a 158×36 pill, 12 px tabs, the current tab #15b878. The prepaid note sits 8 px under the toggle (12 px Bold #ababab, right-aligned; centred on phones); the Monthly cards get the same top offset.
- An active-tab fallback: Annually is green when no link carries `w--current`, and the highlight follows the visible pane.
- Measured on staging with the new CSS injected: identical to the Teams page at 1440 and Pixel 7.

## 21 Dec 2026 07:50 UTC: **Webflow** — Teams card design, footnote in the card footer, shared FAQ, centred check icon

- Plan cards (Annually and Monthly, 6 cards) use the MS Teams page card design. The existing elements were re-classed, so the buttons, links and plan lists are unchanged. Animated borders and plan icons are removed. Professional is the featured (green) card.
- Label strip copy: Essential "For simple visitor sign-in" (⚠ new, needs Joe's OK), Professional "For growing businesses", Enterprise "For multi-location organizations".
- The Annually footnote moved from the bar under the grid into each card's footer.
- Typo: "Whats included?" → "What's included?".
- CSS: `pricing-cards-css.html` in embed `76696481-08cd-fe99-15ea-b10b6ede09d0`, scoped to `#pricing-plans`.
- FAQ: the shared accordion FAQ (as on /integrations/microsoft-teams) in section `#pricing-faq` (`a3840050-e42c-f225-8322-4e61274d9fe7`), with the same 4 questions and answers word for word. Style: `pricing-faq-css.html` in embed `02a04fdf-4a98-5031-a2a6-6586e0f1e834`. Script: page footer "Accordion Code", copied from the Teams page. The old Card/FAQ section is removed.
- Check icon centred in its circle (also fixed on the Teams page).
