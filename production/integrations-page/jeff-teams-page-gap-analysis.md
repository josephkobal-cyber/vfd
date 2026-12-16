# Jeff's Microsoft Teams page brief: gap analysis against the Figma Teams LP

16 Dec 2026, UTC. Compares Jeff's 19-section brief (written with ChatGPT and based on Peec AI) with Figma page `4153:3260` as it stands now. Nothing has been built yet.

## The big decision first
- **What the brief asks for:** a broad *pillar* page titled "Microsoft Teams visitor management & video reception". It has 19 sections and covers visitor management, AI, hardware, industries and pricing.
- **What Figma has now:** a focused *integration* page with 11 visible sections. It covers video calls, SMS, groups, setup and FAQ.
- **Recommendation:** adopt Jeff's positioning, SEO and proof sections. Summarise the general product sections and link out to their pages, so they don't duplicate them.

## Critical (blocks the brief's goal or is wrong as written)
1. **URL conflict.** `/integrations/microsoft-teams` is live today as the CMS template item. Joe's static page is `/microsoft-teams-integration`. Pick one URL and redirect the other. ⚠ How Webflow behaves with a static page under the CMS path has not been checked.
2. **Hero H1 is missing the main keyword.** It is now "Microsoft Teams Integration for video calls, SMS, call queue & auto attendant", with no "visitor management". The hero also needs "Book a Demo" and the trust line.
3. **The differentiator section is missing** (brief section 5: notifications vs live video, the comparison table, the Marketplace demo video and transcript). This is where Jeff's "most important sentence" belongs.
4. **No proof on the page:**
   - customer logos for Siemens, Ricoh and Allstate (✓ already on the homepage with Teams use cases);
   - the 22-lobbies case study (✓ facts match the blog post).
5. **The FAQ needs the buyer questions.** Figma has about 11 accurate KB answers. The brief adds the search-intent questions: which software integrates with Teams, Teams as a virtual receptionist, calling without a Teams account, iPad, Neat Frame, Teams Displays alternative, Envoy, cost.
6. **Fact errors to fix before any build:**
   - **Auto attendant:** the brief says "auto attendant phone numbers … audio calls". The KB says a station button calls the auto attendant's resource account through a Video call user button. It mentions neither phone numbers nor audio-only calls. ⚠ Rewrite or confirm with the product team.
   - **Marketplace link:** the product id contains `test_vfd_1`. Check that it is the public listing.
   - **Links:** remove `?utm_source=chatgpt.com` from every link.

## Important (adds clear value, medium effort)
- **S3 definition:** a short "What is Microsoft Teams visitor management?" text block. Strong for SEO and AI answers; text only.
- **S6 visitor journey:** "How Microsoft Teams reception works". Figma's 5 steps are admin setup. Partly covered by the intro carousel.
- **S9 multi-location:** only the "Answer from anywhere" card covers it today.
- **S13 Teams Displays alternative:** a small section that targets high-intent searches. ✓ Microsoft Learn confirms end of support on 3 Sep 2025.
- **S12 hardware:** at least Neat Frame, iPad and Android, with a link to Devices.
- **S15 Microsoft technologies table:** the requirements section already names ACS.
- **S4 feature cards:** mostly covered by the video-calls cards, groups cards, and SMS + captions cards. Mainly needs H3 headings with keywords.

## Nice to have, or keep short with a link
- **S7 visitor management:** the brief lists 8 features. Show 3–4 with a link to the Visitor Management page.
- **S8 Entra ID:** Figma has an Azure groups card and FAQ entries. The brief also wants a screenshot of the dashboard import screen.
- **S11 AI receptionist:** ⚠ "the AI receptionist can initiate a Teams call" is not checked yet.
- **S14 industries:** generic, low value on this page.
- **S17 pricing:**
  - ✓ $49 / $109, $0.07 per call and up to 20 % prepaid are correct.
  - ⚠ The brief's per-plan feature split needs a row-by-row check against /pricing.
  - Leaves out the $29 Essential plan and the $87 annual Enterprise price.
  - Recommend a short pricing teaser, because a full table goes stale.
- **Microsoft logos strip:** subject to Microsoft brand guidelines.

## Already covered in Figma (keep ours)
- **S16 setup and licensing:**
  - Figma's requirements tiles and 5-step accordion follow the KB.
  - The brief's step 1, "register with Microsoft SSO", is not one of the KB steps.
  - ✓ The licensing lines match the KB: Teams Phone calling plan for the admin, Teams Phone Standard for everyone who answers, Enterprise Voice, the resource account licence.
- **S19 final CTA:** exists. Add "Book a Demo".
- **In Figma but not in the brief:**
  - SMS for Microsoft Teams;
  - live translated captions;
  - the list of call tools not available in Teams (ID capture, screenshots, PDFs, payments, QR codes).
  - Keep them: they are accurate and they set expectations.

## Other checks
- **Comparison claims:** the Envoy FAQ and the "notification-only integration" table are competitive claims. Check the wording before publishing.
- **Case study source:** the post says the directory is "synced from Microsoft Teams"; the brief says Entra ID. Use one term.
- **Navigation:** the Integrations links in the header and footer are currently hidden (Joe's decision on 15 Dec). The footer already has "MS Teams" under Product.

## Sources
- KB: Ms Teams integration for video calls, call queue & auto attendant (help.virtualfrontdesk.com/en/article/ms-teams-integration-for-video-calls-call-queue-auto-attendant)
- KB: MS Teams Call Queue vs Auto Attendant Explained (help.virtualfrontdesk.com/en/article/ms-teams-call-queue-vs-auto-attendant-explained)
- virtualfrontdesk.com/pricing; the homepage (customer logos); the 22-lobbies blog post; the Teams Displays upgrade post
- Microsoft Learn, Teams displays: https://learn.microsoft.com/microsoftteams/devices/teams-displays
