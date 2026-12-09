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
