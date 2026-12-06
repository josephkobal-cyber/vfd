# Features page — /features

Webflow page id `6b15d074373379e3f208fec1` (site 67581630da28ae25cc79b080). Built 6 Dec 2026. **Not published**: Joe publishes.
Design: Figma "VFD – UX/UI Showcase 2026", node 3904-4 (Option B, approved by Joe).

## Joe's decisions
- Mobile hero: same as /visitor-management (tablet video above the text).
- Cards link only where a page exists. Content is static on the page (no CMS).
- Category menu: first asked for native Webflow tabs (swipeable on mobile). **Changed 6 Dec ~22:20 CET**: Joe confirmed the intent was a sticky category nav on the left with anchor links that scroll the content on the right (scroll-spy). The tabs were replaced (see log).
- Nav label: the navbar already had a hidden placeholder item "All Features" under Product. It was reused, so the label is Title Case like the other menu items ("All Features"), also in the footer.

## Page structure (component = page id)
- Custom Code · Navbar v2 instance · Grid Guide
- Wrapper `#vm-page` (5b954fab-…7d39)
  - HtmlEmbed 14635ff3-4785-7979-a6cd-212e8585f6bd: page CSS = `features-embed.min.html` (readable source: `features-embed.html`)
  - Hero `#vm-hero` (05dfa65b-…) — eyebrow "Features", H1 "All features", subtext, Start Free Trial → /free-demo-trial, VM tablet video (aria-label set)
  - Section `#ft-browse` (4d09743d-c154-7c8e-ec84-a186b96727f2), aria-label "All features by category"
    - u-container > `[data-ft=layout]` (7398ae04-ab2f-4e24-53a7-bfebbe888144)
      - `<nav data-ft=nav aria-label="Feature categories">` (71b4f3a1-…): "Categories", 6 anchor links `[data-ft=nav-link]` (href `#slug`, data-ft-slug), "41 features in total"
      - `[data-ft=content]` (ab745b23-e8b5-67d3-a0b1-a73e57376be3): 6 × `<section data-ft=group id=slug aria-labelledby=slug-title>` with H2 (id slug-title), count pill, description, grid of cards
- Footer instance

Category anchors: `#ai-and-live-reception` (7), `#visitor-check-in` (8), `#stations-and-devices` (8), `#notifications-and-integrations` (7), `#admin-and-reporting` (6), `#security-and-operations` (5) = 41 cards.

Linked cards (8): AI receptionist → /ai-receptionist · Live video reception → /video-reception · Visitor sign-in & sign-out → /visitor-management · Works on your devices → /devices · API & webhooks → /api · MCP for AI assistants → /api · History & reporting → /analytics · Security & compliance → /solutions/building-security-compliance.

## Custom code
- Page head: `<style>[data-vm="hero-visual"] video.g_native_video{aspect-ratio:1012/1388 !important;height:auto}</style>` (reserves the hero video box: no CLS; copied from /visitor-management).
- Page footer: `features-footer.html` (scroll-spy: highlights the category in view with aria-current, smooth-scrolls on click with Lenis if present, keeps the URL hash, centres the active chip on mobile). Sync inline, ~2.3 KB, no libraries.
- Behaviour: desktop = nav sticky at 6.5rem on the left; ≤991px = nav becomes a sticky swipeable chip row under the navbar (`--ft-top: var(--nav--height, 4.5rem)`).

## SEO / AI visibility
- SEO title: "All Features: AI Reception, Visitor Check-In & More | Virtual Front Desk"
- Meta description: "Every Virtual Front Desk feature in one place: AI and live video reception, visitor check-in, stations and devices, Teams and Slack notifications, admin, reporting and security."
- Open Graph: title/description copied from SEO; image = dedicated features OG image https://cdn.virtualfrontdesk.com/open%20graph%20images/open-graph-virtual-front-desk-features.png (1200×630, provided by Joe, uploaded 7 Dec; was the homepage OG image). JSON-LD primaryImageOfPage points to the same file.
- JSON-LD (Webflow page schema field): `features-schema.json` — @graph with WebPage, BreadcrumbList (Home › Features), SoftwareApplication (same facts as the homepage: AggregateOffer $29–$109/station/month, 30-day trial; featureList = 41 features), ItemList of the 41 features (name, description, url = linked page or /features#category).
- All 41 features are real HTML text (H2 per category, H3 per feature) visible without JS: crawlable by Google and AI crawlers. Canonical is automatic.
- Navbar Product dropdown + footer Product column link to /features (internal linking from every page). The navbar has TWO Product lists: desktop mega menu ("Nav / Mega link" instance 5dc53919-…, Show row on, 7 Dec) and mobile list (ListItem 94e7e39f-…d87e, 6 Dec).

## Performance
- No new requests: icons are inline SVG, CSS is one inline block, JS is one small inline script. Hero = the same optimised video setup as /visitor-management (93–96 mobile).
- To measure after Joe publishes: PSI mobile + desktop.

## To check after publishing (staging)
- Navbar measured on live: fixed, 65 px, --nav--height 4rem (offsets set accordingly, 6 Dec).
- Sticky works with the live page wrapper (no ancestor with overflow:hidden).
- PSI mobile + desktop.
