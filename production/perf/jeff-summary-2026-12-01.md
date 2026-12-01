Hi Jeff :wave: here's where the mobile speed work on the ad landing pages stands.

Same test you used (Google PageSpeed Insights, mobile): *score out of 100* and *how long the main content takes to appear*. Google's "good" is under 2.5 s.

:chart_with_upwards_trend: *Results*

*/ai-receptionist*
• Score: 61 → 89*
• Main content: 70.9 s → *3.2 s*
• Page size: 15 MB → *about 1.2 MB*†

*/video-reception*
• Score: 41 → 79*
• Main content: 28.5 s → *4.8 s*
• Page size: 26 MB → *about 3 MB*

*/solutions/healthcare*
• Score: 62 → 72*
• Main content: 16.2 s → *7.0 s*
• Phone download: 12 MB → *2.2 MB*

*/visitor-management*
• Score: 69 in your test, 92 in ours before we changed anything (same page, different run)
• Now live: hero video 3.1 → 1.6 MB, images 2.6 → 0.3 MB, a layout jump on phones fixed. New score to follow.

:hammer_and_wrench: *What we did*
Images converted to WebP at the same sharpness (every one compared side by side before swapping), videos re-compressed and loaded only when they come into view, desktop-only media no longer downloaded on phones, fonts hosted on our own site, layout jumps removed. Every change is logged with date, time and how to undo it.

_* These are the best single runs. PageSpeed scores change from run to run even when nothing on the page changes: each test simulates a mid-range phone on slow 4G and loads every third-party script fresh, so results typically move by about ±10 points. Google recommends judging by the median of several runs. Across our runs after the changes the ranges were: AI receptionist 77–89, video reception 63–79, healthcare 70–72, so a typical run is somewhat below the best. The "real users" section at the top of the report is a 28-day average and will catch up over the coming weeks._

_† Google's two reports earlier tonight still showed 11 MB for this page. The product video further down was set to fetch a small first chunk as the page opened; on Google's very fast test connection the whole 9.6 MB came through before the browser stopped it, while a real phone only got about 0.2 MB. Since 00:10 tonight the video downloads nothing until a visitor scrolls near it. The same Lighthouse version Google uses now measures the page at about 1.2 MB; a fresh Google run will confirm it._

:point_right: *Needs your decision*
Images and video are no longer the main issue; third-party scripts are. We tested the healthcare page as it is against the same page with tracking scripts switched off (cookie banner kept): the score went from *62–64 to 81–88*, and the time the phone is blocked dropped from about 800 ms to about 60 ms.

The three changes that would make the biggest difference:
1. *Google Analytics is installed twice*, once through Webflow's built-in setting and once inside Google Tag Manager, with the same ID. Page views are probably counted twice. Removing the Webflow copy saves a 212 KB script on every page and makes the numbers cleaner.
2. *reCAPTCHA loads on every page* (353 KB, about 0.75 s delay) although it only protects forms. Turning it off would leave forms to Webflow's own spam filter. We've left it on for now.
3. *Tag Manager and Microsoft Clarity could load a moment after the page appears* instead of before it (about 0.7 s saved). Tracking keeps working; the trade-off is that visitors who leave in the first second or two might not be recorded.

The cookie banner stays first either way for legal reasons.

:house: *Homepage: separate topic*
Most of its weight is content (several video sections and a long page), so the fix is a content decision as much as a technical one: a shorter, lighter page if speed is the priority, or keep the full story and accept a slower load. Worth a short conversation on which matters more there.

All reports, test data and the change log are documented if you want to look closer.
