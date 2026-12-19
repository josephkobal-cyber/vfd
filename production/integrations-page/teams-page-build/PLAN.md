# MS Teams page build — Webflow (started 19 Dec 2026 20:56 UTC)

Page: `6b26f0018a4917192a1c0a34` "Microsoft Teams", folder `integrations`, slug `microsoft-teams`, **draft**.
Made with `create_page duplicateOf` /video-reception (`6ae052371d91b879288ec900`), so it inherits Custom Code (first), Navbar v2, footer, the head preloads and the page styles.
Backup before: task `dbc5906d-…` (19 Dec 20:56 UTC).
Figma source: frame `4307:5372` on page "↳ MS TEAMS PAGE" `4289:4585`.

## Section map (Figma → page)
| # | Figma section | Webflow section (from /video-reception) | Plan |
|---|---|---|---|
| 1 | Hero `4307:5373` | `vr-hero` | copy; add Book a demo + trust line; hero visual = laptop + Teams call video (asset step) |
| 2 | Trust bar `4307:5452` | — | new: heading + text + Siemens/Ricoh/Allstate logos |
| 3 | What is `4307:5492` + walkthrough | `overview` | copy; 4 step cards = walkthrough steps 1–4; image = walkthrough visual (asset step) |
| 4 | Video calls band `4307:5536` + cards `4307:5559` | `vr-live` | copy + 3 card visuals |
| 5 | Call routing band `4307:5679` + cards `4307:5696` | `vr-routing` | copy + 3 card visuals |
| 6 | Visitor mgmt band `4307:5817` + 6 cards `4313:18605` | `vr-workflow` | copy; 6 image cards |
| 7 | Multi-location `4309:18311` | — | new dark section, 2 cards |
| 8 | AI band `4307:6315` + 3 cards `4307:6345` | `vr-ai` | copy + cards |
| 9 | Devices `4307:6429` | `vr-devices` | copy |
| 10 | Teams Displays `4307:6573` | section `427703c2…` | copy |
| 11 | Industries `4307:6741` | — | new: 9 icon cards |
| 12 | Setup guide `4307:6860` | — | new dark: 5 steps (KB) |
| 13 | Licensing `4307:6925` | — | new: 4 icon cards |
| 14 | Pricing `4307:6976` | — | new dark: Professional + Enterprise |
| 15 | CTA `4307:6968` | CTA 2 component | props |
| 16 | FAQ `4307:7195` (13) | `vr-faq` | 13 Card/FAQ items + FAQPage JSON-LD |

## Walkthrough steps (component `4344:1783`)
1. The visitor checks in — The visitor taps Check-In on the station. No app, Teams account or meeting link needed.
2. They find their host — They search the employee directory, imported from Microsoft Entra ID, and tap the person they're visiting.
3. The call rings in Teams — The host gets a real Microsoft Teams video call from Virtual Front Desk, on their desktop or phone.
4. Face to face on video — The host answers in Teams, then sees, hears and talks to the visitor on the station screen.

## Setup steps (help center, 19 Dec 2026)
1. Allow Virtual Front Desk to call into Microsoft Teams — External access in the Teams admin center, add the VFD ACS resource, turn on Enterprise Voice for every user who answers.
2. Connect your Azure directory — Settings → Organization → Integrations → Microsoft Azure directory; a Microsoft admin grants the permission.
3. Import your Microsoft Teams users — User management → Users → Microsoft Teams integration section.
4. Check each user's Teams settings — Teams video call, text notification, "This is a Call Queue or Auto Attendant"; Sync Teams checks.
5. Add users to your station — Video call user / Video call group button.
