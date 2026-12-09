# Integration detail pages: content for all 12 integrations

Prepared 9 Dec 2026 for Joe. Each section fills the fields of Joe's Microsoft Teams detail page ("INTEGRATIONS · OPTION 2 · PDP"), so it can go straight into Figma and later into the Webflow CMS. Images are not included yet.

**Sources, checked 9 Dec 2026:**
- The VFD help center (help.virtualfrontdesk.com/en). It is the newest source, so it wins wherever sources disagree.
- The older knowledge base on virtualfrontdesk.com.
- The /features, /api, /visitor-management and /neat pages.
- Jeff's correction (Teams cannot text back to the station).

**Lines marked ⚠** couldn't be confirmed from those sources and need a check with the product team before launch.

**Fields per page** (these are also the planned CMS fields):
- Name
- Slug
- Category
- Card / hero line: one sentence, used on the overview card and under the H1
- Breadcrumb
- H1
- About: heading and body
- Benefits: 4–5 bullets
- Install requirements: 2 rows in the sidebar
- Plan
- Helpful resources: user guide and partner website
- More in category: which cards to show

Every page uses the same sidebar CTA, **Start free trial**, and the same "Need more information?" links: **Contact sales** and **Privacy Policy**.

---

## 1. Microsoft Teams · Communication · `/integrations/microsoft-teams`

This is Joe's page. The content is already in his frame, and I haven't changed it except for Jeff's texting correction. The source check found five issues; each needs Joe's decision before launch:

1. **"There is no separate app to install"** is only half true.
   - Video calls connect through Azure Communication Services, with no app.
   - Text notifications need the free **Virtual Front Desk SMS** app installed in Teams.
   - Suggested wording: "Video calls need no extra app or connector. For text notifications, install the free Virtual Front Desk SMS app in Teams."
2. **Licences.** Video calls in Teams need a Teams Phone calling plan for the Microsoft administrator, plus a **Teams Phone Standard** licence for each user who answers. Text notifications need no extra licences. The sidebar should say this.
   - Suggested requirement rows: "Teams Phone licence (video calls)" and "Microsoft SSO + Entra ID users".
3. **Auto attendants.** ⚠ The old knowledge base says an auto attendant reached through a group phone number is audio only. The help center lets you import an auto attendant like a user, but doesn't say whether video works. Product team to confirm before "auto attendants" sits next to "video calls".
4. **Limitations worth stating in an FAQ, not on the main page:**
   - Calls answered in Teams don't include VFD call tools: ID capture, screenshots, PDFs to screen or printer, payments, QR codes.
   - Live translated captions do work.
5. **Users must come from Entra ID (Azure AD).** Users invited by email can't receive Teams calls or texts.

- **Plan:** ⚠ not stated in the sources. Video calls aren't included on Essential, so Teams video calls need Professional or Enterprise.
- **User guide:** https://help.virtualfrontdesk.com/en/article/ms-teams-integration-for-video-calls-call-queue-auto-attendant (and /sms-for-microsoft-teams)
- **Partner website:** https://www.microsoft.com/microsoft-teams

---

## 2. Slack · Communication · `/integrations/slack`

- **Card / hero line:** Get a Slack message, and an optional channel post, when a visitor taps your station button.
- **Breadcrumb:** Integration hub › Slack integration
- **H1:** Virtual Front Desk and Slack
- **About heading:** About the Virtual Front Desk and Slack integration
- **About body:** When a visitor presses a station button that calls you, Virtual Front Desk sends you an Incoming Call message in Slack, with the station, the location and the button pressed. Messages always arrive as a direct message, and each person can also post them to a team channel. An administrator connects your Slack workspace once, then each person links their own Slack account in a few clicks.
- **Benefits:**
  - Get a direct message in Slack when a visitor calls you
  - Post the same alert in a team channel so anyone can step in
  - See the station, location and button in every message
  - Admin connects the workspace once; each person links their own account
  - Available on all plans
- **Install requirements:** Slack workspace admin (one-time) · Any VFD plan
- **User guide:** https://help.virtualfrontdesk.com/en/article/slack-integration
- **Partner website:** https://slack.com
- **More in Communication:** Microsoft Teams, WhatsApp
- ⚠ The overview card says "Send an instant message to a channel or person". The help center says the direct message always goes out, and the channel post is optional. The new card line above is more exact.

## 3. WhatsApp · Communication · `/integrations/whatsapp`

- **Card / hero line:** Get a WhatsApp alert, or a tap-to-join video call link, when a visitor calls you.
- **Breadcrumb:** Integration hub › WhatsApp integration
- **H1:** Virtual Front Desk and WhatsApp
- **About heading:** About the Virtual Front Desk and WhatsApp integration
- **About body:** Get notified in WhatsApp whenever a visitor presses a station button that calls you. Choose a text alert, or a video call link you tap to talk to the visitor by video, right from your phone. Each person sets it up in their own settings by turning on WhatsApp and entering the number linked to their WhatsApp account.
- **Benefits:**
  - Get a WhatsApp text alert when a visitor calls you
  - Or get a video call link and answer the visitor by video from your phone
  - No extra app: use the WhatsApp you already have
  - Each person sets it up in their own settings in a minute
  - Available on all plans
- **Install requirements:** WhatsApp on your phone · Any VFD plan
- **User guide:** https://help.virtualfrontdesk.com/en/article/integration-with-whatsapp
- **Partner website:** https://www.whatsapp.com
- **More in Communication:** Microsoft Teams, Slack
- ⚠ The overview card says "Get a visitor's SMS … and answer from your phone". The visitor doesn't send an SMS: you get an alert or a video link. Same issue as Jeff's Teams note, so the card line above replaces it.

## 4. Outlook Calendar · Calendars · `/integrations/outlook-calendar`

- **Card / hero line:** Pre-register visitors while you schedule the meeting in Outlook. (unchanged)
- **Breadcrumb:** Integration hub › Outlook Calendar integration
- **H1:** Virtual Front Desk and Outlook Calendar
- **About heading:** About the Virtual Front Desk and Outlook Calendar integration
- **About body:** With the Virtual Front Desk for Outlook add-in, hosts pre-register their visitors while they create the meeting, without opening the Virtual Front Desk dashboard. Choose the location, the host and the sign-in form, and your guests get an email to complete the form in advance. They then receive a QR code or a 4-digit code for Express sign-in when they arrive at the station.
- **Benefits:**
  - Pre-register visitors from a new Outlook meeting in a few clicks
  - External guests are selected automatically; leave out internal colleagues
  - Visitors complete their sign-in form before they arrive
  - Express sign-in at the station with a QR code or 4-digit code
  - Track every pre-registration in the dashboard's history
- **Install requirements:** Microsoft 365 admin (installs the add-in) · Any VFD plan
- **User guide:** https://help.virtualfrontdesk.com/en/article/outlook-calendar-add-in-for-pre-registration-or-express-qr-code-sign-in
- **Partner website:** https://www.microsoft.com/microsoft-365/outlook
- **More in Calendars:** Google Calendar
- Note for an FAQ: the add-in works in the Outlook calendar, not in the Teams calendar.

## 5. Google Calendar · Calendars · `/integrations/google-calendar`

- **Card / hero line:** Pre-register visitors and send QR sign-in codes from Google Calendar. (unchanged)
- **Breadcrumb:** Integration hub › Google Calendar integration
- **H1:** Virtual Front Desk and Google Calendar
- **About heading:** About the Virtual Front Desk and Google Calendar integration
- **About body:** The Virtual Front Desk add-on for Google Calendar lets hosts pre-register visitors straight from a calendar event. Open the saved event, pick the guests, the location, the host and the sign-in form, and send. Visitors complete the form in advance and receive a QR code or a 4-digit code for Express sign-in at the station. Hosts are signed in automatically with their Google email, with no extra password.
- **Benefits:**
  - Pre-register visitors from any Google Calendar event
  - Automatic sign-in with your Google email, in your region
  - Visitors get their QR code or 4-digit code before they arrive
  - See existing pre-registrations and add guests later
  - Install for your whole organization from the Google Admin console
- **Install requirements:** Google Workspace (Calendar on the web) · Any VFD plan
- **User guide:** https://help.virtualfrontdesk.com/en/article/google-calendar-add-on-for-pre-registration-and-express-qr-code-sign-in
- **Partner website:** https://workspace.google.com/products/calendar/
- **More in Calendars:** Outlook Calendar
- Note for an FAQ: only the organizer of an event can create pre-registrations.

## 6. Okta · Sign-in & security · `/integrations/okta`

- **Card / hero line:** Let your team sign in with Okta, require SSO, and enforce MFA through your Okta policy.
- **Breadcrumb:** Integration hub › Okta integration
- **H1:** Virtual Front Desk and Okta
- **About heading:** About the Virtual Front Desk and Okta integration
- **About body:** Connect Okta so your team signs in to Virtual Front Desk with the Okta credentials they already use. Virtual Front Desk connects with OIDC (OpenID Connect). Admins can require SSO for everyone, so nobody signs in with an email and password, and you can enforce multi-factor authentication through your Okta sign-on policy. Users invited with an email in your domain are sent to Okta automatically.
- **Benefits:**
  - Sign in to Virtual Front Desk with existing Okta credentials
  - Require SSO for the whole organization
  - Enforce MFA through your Okta sign-on policy
  - Users in your domain are routed to Okta automatically
  - Available on all plans, in every hosting region
- **Install requirements:** Okta admin (creates an OIDC app) · VFD Admin role
- **User guide:** https://help.virtualfrontdesk.com/en/article/okta-integration
- **Partner website:** https://www.okta.com
- **More in Sign-in & security:** Microsoft sign-in & Azure groups
- Note for an FAQ: there's no SCIM user provisioning. Bulk-import users with Microsoft Entra ID, or add them manually.

## 7. Microsoft sign-in & Azure groups · Sign-in & security · `/integrations/microsoft-entra-id`

- **Card / hero line:** Sign in with Microsoft accounts and sync users from Azure groups. (unchanged)
- **Breadcrumb:** Integration hub › Microsoft sign-in & Azure groups
- **H1:** Virtual Front Desk and Microsoft Entra ID
- **About heading:** About Microsoft sign-in and Azure groups
- **About body:** Sign in to Virtual Front Desk with your Microsoft work account, then connect your Microsoft Entra ID (Azure AD) directory to import users without typing them in. Import single users or whole Azure groups. A synced Azure group becomes an employee directory on your station, so visitors can find the person they're there to see. When people join or leave the group in Azure, the change syncs to Virtual Front Desk automatically.
- **Benefits:**
  - Sign in with your Microsoft work account
  - Import users from Entra ID instead of adding them one by one
  - Turn an Azure group into a station employee directory
  - Group changes in Azure sync automatically
  - Required for Microsoft Teams calls and text notifications
- **Install requirements:** Microsoft admin consent (directory access) · VFD Admin role
- **User guide:** https://help.virtualfrontdesk.com/en/article/azure-groups (and /sign-up-regions-microsoft-sso-and-google-sso-log-in)
- **Partner website:** https://www.microsoft.com/security/business/identity-access/microsoft-entra-id
- **More in Sign-in & security:** Okta
- ⚠ The Azure groups article says you must complete the Microsoft Teams integration first. To check: is that still true for customers who only want sign-in and directory sync?
- ⚠ Slug: `microsoft-entra-id` is the current Microsoft name. Keep "Microsoft sign-in & Azure groups" as the display name if Joe prefers.

## 8. Stripe Terminal · Payments · `/integrations/stripe-terminal`

- **Card / hero line:** Take card payments at the station with a Stripe Terminal card reader. (unchanged)
- **Breadcrumb:** Integration hub › Stripe Terminal integration
- **H1:** Virtual Front Desk and Stripe Terminal
- **About heading:** About the Virtual Front Desk and Stripe Terminal integration
- **About body:** Take credit and debit card payments at a station during a live video call. The receptionist sends an invoice to the station screen and a payment request to a Stripe Terminal S700 card reader next to it. The visitor taps, inserts or swipes their card, and automatically receives the invoice and receipt by email. Every payment is logged in Virtual Front Desk and in your Stripe dashboard.
- **Benefits:**
  - Send an invoice and payment request during a live video call
  - Visitors pay on a Stripe Terminal S700 next to the station
  - Invoice and receipt emailed automatically
  - Every transaction logged in VFD and in Stripe
  - Card data handled end to end by Stripe; VFD never stores it
- **Install requirements:** Stripe account + Terminal S700 · Enterprise plan
- **User guide:** https://help.virtualfrontdesk.com/en/article/stripe-terminal-credit-and-debit-card-reader-pos-point-of-sales
- **Partner website:** https://stripe.com/terminal
- **More in Payments:** no other payment integration. Show "More integrations" with Neat and Webhooks, or hide the section; Joe to decide.

## 9. Neat · Devices · `/integrations/neat`

- **Card / hero line:** Run stations on Neat Frame and Neat Board, and manage them remotely with Neat Pulse. (unchanged)
- **Breadcrumb:** Integration hub › Neat integration
- **H1:** Virtual Front Desk and Neat
- **About heading:** About the Virtual Front Desk and Neat integration
- **About body:** As an official Neat partner, Virtual Front Desk is available in the Neat Pulse app hub. Turn a Neat Frame or Neat Board into a ready-made reception station with a sharp display, a high-quality camera and built-in speakers, all in one device. The station runs in kiosk mode automatically. If a station goes offline, restart or control the device remotely from Neat Pulse.
- **Benefits:**
  - Install Virtual Front Desk from the Neat Pulse app hub
  - Built-in kiosk mode: visitors can't leave the station
  - Display, camera, microphones and speakers in one device
  - Restart or control devices remotely with Neat Pulse
  - Floor and wall stands available from Virtual Front Desk (North America)
- **Install requirements:** Neat Frame or Board · Free Neat Pulse account
- **User guide:** https://help.virtualfrontdesk.com/en/article/neat-frame-or-board (and /neat-pulse-and-setting-your-neat-frame-with-virtual-front-desk)
- **Partner website:** https://www.neat.no
- **More in Devices:** no other device integration. Show "More integrations" with Microsoft Teams and Stripe Terminal, or hide the section.
- Link to the existing /neat page as a third resource.

## 10. REST API · Developer tools · `/integrations/rest-api`

- **Card / hero line:** Connect visitor, call, and station data to your own systems with scoped API keys. (unchanged)
- **Breadcrumb:** Integration hub › REST API
- **H1:** Virtual Front Desk REST API
- **About heading:** About the Virtual Front Desk API
- **About body:** The Virtual Front Desk API lets your systems exchange visitor, call and station information with Virtual Front Desk automatically, instead of copying it by hand. Keep internal tools up to date when visitors arrive or leave, sign visitors in from a queue system or appointment app, and bring visitor and call data into your reporting tools. Each API key gets only the permissions it needs.
- **Benefits:**
  - Read visitor sign-ins, call history and station status
  - Sign visitors in from another system, with host notification and badge printing
  - Scoped keys: full access, read only, write only or custom
  - Optional expiry dates, replace a secret, or revoke a key instantly
  - Usage and errors by endpoint for the last 14 days
- **Install requirements:** Professional or Enterprise plan · Owner, Admin or Manager role
- **User guide:** https://help.virtualfrontdesk.com/en/article/virtual-front-desk-api-overview-and-getting-started
- **Partner website:** replace with **API reference** and link the /api page.
- **More in Developer tools:** Webhooks, MCP for AI assistants
- ⚠ The /api page FAQ says only Owners and Admins can manage API keys. The help center adds Managers. Align the website FAQ.

## 11. Webhooks · Developer tools · `/integrations/webhooks`

- **Card / hero line:** Get signed event notifications, such as a missed call, in the systems you choose. (unchanged)
- **Breadcrumb:** Integration hub › Webhooks
- **H1:** Virtual Front Desk webhooks
- **About heading:** About Virtual Front Desk webhooks
- **About body:** Webhooks notify your systems the moment something happens at the front desk, such as a visitor signing in or a call going unanswered. Add an endpoint in the API settings, and Virtual Front Desk sends each event to it. Every notification is signed, so your system can verify that it really comes from Virtual Front Desk.
- **Benefits:**
  - React in real time when a visitor signs in or a call is missed
  - Signed notifications your system can verify
  - Send events to the tools your team already uses
  - Managed in the same place as your API keys
  - Combine with the API to build complete workflows
- **Install requirements:** Professional or Enterprise plan · An HTTPS endpoint
- **User guide:** https://help.virtualfrontdesk.com/en/article/virtual-front-desk-api-overview-and-getting-started
- **Partner website:** replace with **API reference**.
- **More in Developer tools:** REST API, MCP for AI assistants
- ⚠ Event names: the /api page shows `visit.created` and `call.missed`. Is there a full public list to link to?

## 12. MCP for AI assistants · Developer tools · `/integrations/mcp`

- **Card / hero line:** Let compatible AI assistants answer questions about your visitor and station data. (unchanged)
- **Breadcrumb:** Integration hub › MCP for AI assistants
- **H1:** Virtual Front Desk MCP for AI assistants
- **About heading:** About the Virtual Front Desk MCP connection
- **About body:** Connect an AI assistant such as Claude Code, Cursor or VS Code to your Virtual Front Desk data, and ask questions about visitors, calls and stations in plain language, with no code. The connection is read-only by default. Write access can be turned on when the API key has the right permissions. The API settings give you a ready-to-copy setup command for each tool.
- **Benefits:**
  - Ask about visitors, calls and stations in plain language
  - Read-only by default; write access only when you allow it
  - Ready-to-copy setup for Claude Code, Cursor and VS Code
  - Use a dedicated API key with an expiry date
  - No code needed
- **Install requirements:** Professional or Enterprise plan · A compatible AI assistant
- **User guide:** https://help.virtualfrontdesk.com/en/article/virtual-front-desk-api-overview-and-getting-started
- **Partner website:** replace with **API reference**.
- **More in Developer tools:** REST API, Webhooks
- Privacy note for an FAQ (from the help center): the information the assistant reads, including visitor details, is sent to the AI provider.
