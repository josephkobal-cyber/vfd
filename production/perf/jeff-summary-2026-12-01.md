Hi Jeff 👋 an update on the mobile speed of the GPT ad landing pages.

**Main finding:** we've optimized everything that was ours to optimize (images, videos, fonts, layout). The pages are now much lighter and faster, but none meets Google's "good" level for main content yet (under 2.5 s). The remaining bottleneck is **background scripts** (tracking, reCAPTCHA, analytics) loading before the page can show. Getting further doesn't mean dropping our tools; it means changing **how and when they load**, which needs a few decisions from you.

📏 **What the numbers mean**
- **Score (0–100):** Google's lab test on a simulated mid-range phone on slow 4G. Useful for diagnosis, but *not* what Google uses for search ranking.
- **Main content:** when the main part of the first screen has appeared. Google's target is under 2.5 s.
- **Real-user data:** what Google actually ranks on, measured from real Chrome visitors over 28 days (top of each report).

📈 **Where we are after optimizing images and video (lab test)**

**/ai-receptionist**
- Score: 61 → 89\*
- Main content: 70.9 s → 3.2 s
- Page size: 15 MB → about 1.2 MB

**/video-reception**
- Score: 41 → 79\*
- Main content: 28.5 s → 4.8 s
- Page size: 26 MB → about 3 MB

**/solutions/healthcare**
- Score: 62 → 72\*
- Main content: 16.2 s → 7.0 s
- Phone download: 12 MB → 2.2 MB

**/visitor-management**
- Score: 69 → 95\*
- Main content: 4.7 s → 2.8 s
- Phone download: 5.3 MB → 3.1 MB

*\* Best single run. Lab scores change from run to run even when nothing on the page changes, typically by about ±10 points. Google recommends judging by the median of several runs. Our ranges after the changes: AI receptionist 77–89, video reception 63–79, healthcare 70–72, visitor management 88–95.*

🏁 **Benchmark: Envoy**
Envoy is our closest competitor and is also built on Webflow with similar tools (Tag Manager, Clarity, marketing forms). Their homepage scores **51** in the same test, with main content at **14.0 s**. In real-user data they're at 3.0 s and also miss Google's 2.5 s target; our site is at 3.3 s (a 28-day average, mostly from before today's changes). Background scripts are the common bottleneck across the industry. The sites that pass don't drop their tools; they control when the tools load.

🔍 **Evidence that scripts are now our bottleneck**
We tested the healthcare page as it is against the same page with the background scripts switched off. The cookie banner kept loading first, as it must for legal reasons. The score went from **62–64 to 81–88**. The time the phone is blocked dropped from **about 800 ms to about 60 ms**. So the gain is achievable while staying compliant.

👉 **Decisions for the weekly**
Each of these can be done in our current Webflow and Tag Manager setup:
1. **Remove the duplicate Google Analytics.** It's installed twice (Webflow setting and Tag Manager, same ID). We keep the Tag Manager one after checking Google Ads tracking is covered there. This saves a 212 KB script per page and stops page views being counted twice.
2. **Switch off reCAPTCHA now; add targeted protection only if needed.** reCAPTCHA is connected through Webflow's apps, which makes Webflow load it on every page before the page can show (353 KB, about 0.75 s), and Webflow can't limit it to specific pages. Its form validation is currently switched off, so removing it doesn't reduce our protection; Webflow's built-in spam filter stays. If spam increases, we can add a lighter captcha as a small custom build, only on the two pages with important forms and only when someone starts filling a form in. It would be checked on a server so bots can't skip it. That would take about 1–2 days of setup and can run on free plans. Submissions would still arrive as email notifications, just as today.
3. **Load Microsoft Clarity through Tag Manager** instead of the Webflow app, so it no longer holds up the page. Session recordings keep working.
4. **Load Tag Manager right after the page appears** instead of before it (about 0.7 s saved). The trade-off: visitors who leave within the first second or two might not be counted, including in ad conversion tracking.
5. **Review which tracking tools we still use.** Besides Analytics and Clarity, the site loads Google Ads, Bing Ads, the OpenAI pixel (for the GPT ads), Mixpanel, G2, Apollo, Ahrefs and FirstPromoter. Each one we no longer use can be removed in minutes, with less for phones to load and less personal data collected. It's also worth confirming they all wait for cookie consent.

🏠 **Homepage**
Not optimized yet, on purpose. Most of its weight is content (several video sections, a long page), so it needs a content decision first: shorter and lighter for speed, or keep the full story at a slower load.

I'd suggest we go through these at the weekly. All reports, test data, the Envoy benchmark and the dated change log are documented.
