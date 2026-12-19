# Integrations: CMS → static pages, cutover checklist

Prepared 18 Dec 2026 (UTC). Everything below is **not published**. Joe publishes.

## Why
Jeff's brief needs the Teams page at `/integrations/microsoft-teams`. The CMS collection "Integrations" (slug `integrations`) owns every `/integrations/*` path, so a static page can't live there. Joe decided to remove the collection and rebuild every integration as a static page in an `integrations` folder.

## What is ready (all drafts)
- Site backup taken before any change: **6b252c3aa76bfb421d2f0b96** (18 Dec 2026 12:51 UTC). Restore from Site settings → Backups if needed.
- Folder `6b252c5c59ce6d0952cdfb63`. The API ignored the name, so it is called "Untitled", slug `untitled`.
- 11 static pages in that folder. Each one is a duplicate of the template page, so the layout, styles and classes are unchanged. Content comes from the CMS item.

| Page | Page id | Slug | Media |
|---|---|---|---|
| Slack | 6b252c655a8492edd0d409e5 | slack | 2-image slider |
| WhatsApp | 6b25303c423aa8dc5c6eabaf | whatsapp | image |
| Outlook Calendar | 6b25303d113d78386abe4483 | outlook-calendar | image |
| Google Calendar | 6b25303d783eb8aadac6ef68 | google-calendar | image |
| Okta | 6b25303ec1008067a4f1f4ab | okta | image |
| Microsoft sign-in & Azure groups | 6b25303f9fe34e1c4eeeef40 | microsoft-entra-id | image |
| Stripe Terminal | 6b25303f9fe34e1c4eeeef7f | stripe-terminal | 3-image slider |
| Neat | 6b2530409fe34e1c4eeeefac | neat | image |
| REST API | 6b253040437e6852841ee88e | rest-api | image |
| Webhooks | 6b253041f291ce602d70d904 | webhooks | image |
| MCP for AI assistants | 6b253042f291ce602d70d976 | mcp | image (keep as draft: the CMS item was a draft) |

- Every page has its SEO title, meta description and OG image (Bunny `open graph images/`) copied from the CMS item.
- The "More integrations" cards are static and use **page links**, which follow the pages after the folder rename. Teams links to your Teams page. The MCP card is hidden on REST API and Webhooks while MCP is a draft.
- On the **Integrations overview** page (`6b19ccb2b49873dccd47445c`), the 6 Collection Lists were replaced with static `int_grid` / `int_card` grids. The classes and the order are the same, and MCP is left out, as before. All its cards use page links, so they open the static pages now (at `/untitled/<slug>`) and follow them after the rename.
- Full CMS export: `cms-export-2026-12-18.json` (all 12 items, every field).

## Cutover steps for Joe (in this order)
1. ✅ (Joe, 19 Dec 2026) **Remove the CMS collection** "Integrations" (or, to keep it as an archive, change its collection slug to e.g. `integrations-cms`). This deletes the template page and frees `/integrations/*`.
2. ✅ (Joe, 19 Dec 2026 20:43 UTC) **Rename the folder**: "Untitled" → name "Integrations", slug `integrations`.
3. ~~Move the Teams page~~ — the empty page `microsoft-teams-integration` (`6b219407190bb3184f315f56`) is deleted. The new MS Teams page is built fresh in the folder with slug `microsoft-teams` (`/integrations/microsoft-teams`). (19 Dec 2026)
4. ✅ (19 Dec 2026) Webflow accepted the shared slug: the API reports the overview at `/integrations` and the pages at `/integrations/<slug>`. ⚠ Still to confirm on a staging publish. **Overview page**: it keeps the slug `integrations` at the site root. ⚠ Not verified: whether Webflow lets a root page and a folder share the slug `integrations`. Forum posts say it works and the page loads at `/integrations`, but this is not official documentation. If Webflow refuses, tell me and I'll move the overview into the folder as its index page.
5. ✅ (Claude, 19 Dec 2026 20:44 UTC; bulk update was refused with 403, so one call per page) **Un-draft** the 10 pages and the overview. Leave MCP as a draft; when it goes live, also turn its hidden card back on on the REST API and Webhooks pages.
6. ~~Redirects~~ — dropped 19 Dec 2026: Joe doesn't need the `/microsoft-teams-integration` slug. No 301; after the live publish it returns 404.
7. **Header and footer**: the hidden "Integrations" links can be shown again when you want.
8. **Publish**, then check: `/integrations`, `/integrations/slack`, `/integrations/stripe-terminal` (slider), and `/integrations/microsoft-teams`.

## Not done yet
- Visual check in the Designer. The Designer connection timed out in this session, so the pages are verified through the Data API only: the structure, text, links and attributes are all correct.
- After cutover, the Teams page is Joe's own new design (in Figma), not this template.
