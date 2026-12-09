# Integrations page + CMS — Webflow build briefing

Started 9 Dec 2026, with Joe answering one question at a time. Nothing has been built in Webflow yet.

Design source: Figma `qK3KyrNBtBinTTvl8DsFYP`, page "↳ Integrations" (`3458:46117`):
- overview = "INTEGRATIONS · OPTION 2 · PLP" (`3969:34`)
- detail = "INTEGRATIONS · OPTION 2 · PDP" (`3999:2901`)

Live check, 9 Dec: `/integrations` and `/integrations/microsoft-teams` both return 404, so the build is new.

## Answers

1. **First launch:** the overview page plus the Microsoft Teams detail page. Other integrations come later.
2. **All 12 integrations get their own detail page.** Each one is designed in Figma first, from Joe's Teams PDP, without images. The content is prepared now: see `CONTENT.md`, sourced from help.virtualfrontdesk.com, the knowledge base and the site.
3. **MCP for AI assistants isn't live yet.** Add it to the Webflow CMS as a **draft** item: built and ready, but not published. Because the overview cards will come from the CMS, it won't appear there either until it's published.
   - Note: the live /api page and the help center already describe MCP. Joe may want to check whether that's intended.
4. **Images:** one static image per integration for now. Later, up to 4 images each in a native Webflow slider.
   - CMS plan: create 4 image fields now, Image 1–4, where Image 1 is the main static image. Then the slider can be added later without changing the collection.
   - A native Webflow slider can't loop over a multi-image field, so each slide binds to one image field and is hidden when that field is empty.
5. **URLs:** the overview is at `/integrations`, and each detail page is at `/integrations/<slug>`.
   - Slugs: microsoft-teams, slack, whatsapp, outlook-calendar, google-calendar, okta, microsoft-entra-id, stripe-terminal, neat, rest-api, webhooks, mcp.
   - From now on, Joe wants questions as cards with suggested answers.
6. **Categories (front end)** (corrected 19:57 UTC: the Figma overview has **6** categories — Communication, Calendars, Sign-in & security, Payments, Devices, Developer tools — and the CMS uses those): works like /features. A sticky category list sits on the left; clicking a category scrolls the right-hand content to that category's group.
   **Build plan, Webflow-native with no custom code** (the live /features page uses a custom code embed with `data-ft` CSS and a scroll script; this page won't):
   - CMS: one `Category` **option field** with 5 options: Communication, Calendars, Sign-in, Hardware & payments, Developers.
     - Add an `Order` number field for sorting inside a group.
   - Page: 5 static sections with IDs (`#communication`, `#calendars`, `#sign-in`, `#hardware-payments`, `#developers`).
     - Each section holds a native Collection List filtered by Category and sorted by Order. That's 5 lists, well under Webflow's per-page limit.
   - Left nav: a native sticky column (position: sticky) holding 5 link blocks with link type "Section".
     - Webflow scrolls smoothly to the section and applies its native **Current** state (`w--current`) to the link while that section is in view. The active highlight is styled in the Designer, with no script.
   - A reference collection was not chosen: it would need nested lists (plan limits), and element IDs can't be bound to CMS fields. With 5 fixed categories it isn't worth it.
7. **Launch scope (updates answer 1):** publish all 11 detail pages together with the overview. MCP stays a CMS draft.
   - Every category section is full at launch.
   - Before publishing, the ⚠ lines in CONTENT.md must be checked: 8 open items covering Teams auto attendants and plan, Slack/WhatsApp card lines, the Entra prerequisite, API key roles and the webhook event list.
8. **Fact check:** build now with the current text and check the ⚠ items before Joe publishes. The open list lives in CONTENT.md.
9. **CTAs:** hard-coded on the template page, with no CMS fields. Start free trial → `/free-demo-trial`, Contact sales → `/contact-us`, Privacy Policy → `/privacy-policy`.
10. **More integrations row:** a `Related integrations` multi-reference field pointing to its own collection, with 3 hand-picked items per page, filled from CONTENT.md. The template page shows it as a native nested Collection List.
11. **SEO:** add `SEO title` and `Meta description` (about 150 characters) fields, and Claude writes all 12. They're bound in the template page's native SEO settings. The Open Graph image comes from Image 1.
12. **Linking:** add "Integrations" → `/integrations` to the main nav dropdown and to the footer, both shared components edited in the Designer.
    - Not chosen for now: re-pointing the homepage Teams button (it stays on `#ms_integration`), cross-links with /api and /neat, and a link from /features.
13. **Images for the first build:**
    - The 12 partner logos are exported from Figma as SVG into Webflow Assets.
    - Image 1 gets a neutral placeholder (logo on brand background) so preview looks complete; Joe swaps it later.
    - Image 2–4 fields are created now and left empty.
    - Standing rule: Joe sees all logos and placeholders side by side before anything is uploaded.
13b. **Joe: placeholder images must load from Bunny** (cdn.virtualfrontdesk.com/optimized/). Bunny upload rules apply: new files only, 404 check before each PUT, sha check after. How the CMS references them is Q15.
14. **Logo colours:** no pick; Joe answered with 13b instead. Going with two fields: `Logo` for cards and the optional `Logo for dark background` for the hero tile, falling back to `Logo`. Joe can override.
15. **All product images come from Bunny, placeholders now and real images later.** In the CMS, `Image 1`–`Image 4` are **Link fields** holding cdn.virtualfrontdesk.com/optimized/ URLs. No Webflow Image fields are used for them.
    - Display: a native Image element can't bind to a Link field, so the template uses one small CMS-bound Code Embed: `<img src="{Image 1}" alt="{Name}" width height loading="lazy">`.
      - It's hidden natively (conditional visibility) when the field is empty.
      - The later 4-image slider uses the same embed per slide.
    - The Open Graph image (updates answer 11): Webflow's OG binding only accepts Image fields, so `og:image` is set in the template page's head custom code using the `{Image 1}` field.
    - Logos: see answer 16.
16. **Logos from Bunny too.** `Logo` and `Logo for dark background` are Link fields pointing to SVGs at cdn.virtualfrontdesk.com/optimized/integrations/, shown with the same CMS embed pattern. Every image on these pages is served from Bunny.

### CMS collection "Integrations" — draft schema (from answers 1–16)
| Field | Type | Notes |
|---|---|---|
| Name | Plain text (built-in) | e.g. Microsoft Teams |
| Slug | built-in | see answer 5 |
| Category | Option | Communication · Calendars · Sign-in · Hardware & payments · Developers |
| Order | Number | sort within category |
| Card line | Plain text | overview card + hero sub line |
| Breadcrumb label | Plain text | |
| H1 | Plain text | |
| About heading | Plain text | |
| About body | Rich text | |
| Benefits | Rich text | 5 bullets |
| Requirement 1 / 2 | Plain text | sidebar checks |
| Plan | Plain text | |
| User guide | Link | help.virtualfrontdesk.com article |
| Partner website | Link | |
| Logo | Link (Bunny SVG) | cards |
| Logo for dark background | Link (Bunny SVG) | hero tile, optional, falls back to Logo |
| Image 1–4 | Link (Bunny) | Image 1 = placeholder now; 2–4 for slider later |
| Related integrations | Multi-reference → Integrations | 3 hand-picked |
| SEO title | Plain text | |
| Meta description | Plain text | ~150 chars |
| MCP item | — | kept as **draft** |
17. **Teams text:** the CMS uses the corrected CONTENT.md text. Claude also updates the **text layers only** in Joe's Teams frame 3999:2901, with no layout changes, logged in the CHANGELOG with node IDs. The unclear points (auto attendant, plan) stay ⚠ for the pre-publish check.
