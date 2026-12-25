# Generates the /pricing comparison table markup from Jeff's final content (emails of 23 Dec 2026).
import html, json
Y, N = 'Y', 'N'
groups = [
 ("Pricing &amp; usage", [
  ("Price per station / month", ["$29", "$49", "$109"], "You pay for each active station, including stations that are offline. All prices are in USD."),
  ("With $1,000+ prepaid credit (25% bonus)", ["$23", "$39", "$87"], "Effective monthly price when you buy $1,000 or more in credit. Credit never expires and is non-refundable."),
  ("Video call pricing", [N, "$0.07 per call", "Unlimited"], "Charged per video call, on top of the station price. Enterprise has no per-call charge."),
  ("Users", ["1", "5 included, then $7 each / month", "Unlimited"], "People in your organization who can receive visitor calls and notifications."),
  ("Add and import users", [N, Y, Y], "Invite people one by one or import several at once. Essential is for a single user."),
  ("Groups", [N, "1 included, then $7 each / month", "Unlimited"], "Several users behind one station button, such as Reception or HR."),
  ("30-day free trial", [Y, Y, Y], "Starts on the Enterprise plan once you add a credit card. Cancel anytime."),
  ("Setup and support fees", ["None", "None", "None"], "There are no setup fees, and customer support is included."),
 ]),
 ("Visitor sign-in", [
  ("Visitor sign-in", [Y, Y, Y], "Visitors fill in your custom form at the station."),
  ("Visitor sign-out", [Y, Y, Y], "Visitors sign out at the station, so you know who is still on site."),
  ("Pre-registration with QR code check-in", [Y, Y, Y], "Invite visitors by email or SMS. They check in with a QR code or 4-digit code."),
  ("SMS text notifications", [Y, Y, Y], "Text the host when their visitor arrives."),
  ("Email notifications", [Y, Y, Y], "Email the host when their visitor arrives."),
  ("Emergency message", [Y, Y, Y], "Text every visitor who signed in today, left a mobile number and hasn't signed out."),
  ("QR code / PDF display buttons", [N, Y, Y], "Station buttons that show visitors a QR code or a PDF document."),
  ("Customization / branding", [Y, Y, Y], "Add your own logo, colors, welcome text and background image or video."),
  ("Station themes", [N, Y, Y], "Ready-made designs that change the whole look of your station in one click."),
  ("Remove our logo", [N, N, Y], "Hide the Virtual Front Desk logo on your stations."),
  ("Print badges or documents", [N, N, Y], "Print visitor badges after sign-in, or documents during a call. Requires a Windows PC and a printer."),
  ("Digital Scanner", [N, N, Y], "During a call, visitors scan a QR code and photograph their ID or documents with their own phone."),
 ]),
 ("Video reception", [
  ("Video calls", [N, (Y, "$0.07 per call"), (Y, "Unlimited")], "Visitors tap a button to start a live video call with your staff."),
  ("Phone calls", [N, (Y, "No extra charge"), (Y, "No extra charge")], "Station buttons can call a phone number you set, and unanswered calls can be forwarded to a phone."),
  ("Send PDF to screen live", [N, Y, Y], "Show a PDF on the station screen during a call."),
  ("Station status / call back", [N, Y, Y], "See which stations are online, and call a station from your dashboard."),
  ("Call hours", [N, Y, Y], "Each user chooses when stations can call them."),
  ("Monitoring / live streaming", [N, N, Y], "See a live view of your lobby from the dashboard and start a call in one click."),
  ("Call queues", [N, N, Y], "Calls ring group members one at a time, in the order you choose."),
 ]),
 ("Integrations", [
  ("Microsoft Teams integration", [N, Y, Y], "Answer station calls directly in Microsoft Teams. Requires a Teams Phone license for each person answering."),
  ("Azure Employee Directory", [N, Y, Y], "Import your users from Microsoft Entra ID (Azure AD)."),
  ("API and webhooks", [N, Y, Y], "Connect Virtual Front Desk to your own software, for example when a visitor signs in."),
  ("Stripe payment terminal", [N, N, Y], "Take card payments at the station during a call, using your own Stripe account."),
 ]),
 ("Employees", [
  ("Clock in / out for employees", [N, N, Y], "Employees clock in and out, and you view their timesheets in the dashboard."),
 ]),
 ("AI Assistant add-on", [
  ("AI Assistant (voice assistant)", ["Optional add-on"] * 3, "Greets visitors, answers common questions and connects them to your staff when needed."),
  ("Per station using the AI Assistant", ["$9.99 / month"] * 3, "Charged only for stations where you turn it on."),
  ("Conversation time", ["$0.10 / min"] * 3, "Charged for the time visitors spend talking with the AI Assistant."),
 ]),
 ("Billing", [
  ("Monthly subscription, cancel anytime", [Y, Y, Y], "No contract. Your plan stays active until the end of the paid period."),
  ("Prepaid credit bonus (up to 25%)", [Y, Y, Y], "Get 20% extra credit from $500, or 25% from $1,000. It also covers the AI Assistant."),
 ]),
]
plans = ["Essential", "Professional", "Enterprise"]
e = html.escape
def cell(v):
    if v == Y: return '<span class="cmp_yes"><span class="cmp_sr">Included</span></span>'
    if v == N: return '<span class="cmp_no"><span class="cmp_sr">Not included</span></span>'
    if isinstance(v, tuple): return '<span class="cmp_yes"><span class="cmp_sr">Included,</span></span><span class="cmp_val">' + e(v[1]) + '</span>'
    return '<span class="cmp_val">' + e(v) + '</span>'
rows_md = []
out = []
out.append('<div class="cmp_frame" id="compare-plans">')
out.append('<div class="cmp_panel">')
out.append('<div class="cmp_bar"><h2 class="cmp_title" id="cmp-title">Compare all pricing plans</h2>'
           '<button type="button" class="cmp_close" aria-label="Hide comparison table" aria-controls="compare-plans"><span class="cmp_close_x"></span></button></div>')
out.append('<table class="cmp_table" role="table" aria-labelledby="cmp-title">')
out.append('<thead class="cmp_thead" role="rowgroup"><tr class="cmp_tr cmp_headrow" role="row">'
           '<th class="cmp_th cmp_feat" role="columnheader" scope="col">Features</th>' +
           ''.join('<th class="cmp_th cmp_plan" role="columnheader" scope="col">%s</th>' % p for p in plans) + '</tr></thead>')
rid = 0
for gi, (gname, rows) in enumerate(groups, 1):
    # All groups are open in the markup (the Designer shows every group for editing);
    # the embed script closes groups 2-7 on the live page (Joe, 25 Dec 2026).
    closed = False
    out.append('<tbody class="cmp_group%s" role="rowgroup" id="cmp-g%d">' % (' is-closed' if closed else '', gi))
    out.append('<tr class="cmp_tr cmp_grouprow" role="row"><th class="cmp_grouphead" role="rowheader" scope="rowgroup" colspan="4">'
               '<button type="button" class="cmp_group_btn" aria-expanded="%s" aria-controls="cmp-g%d"><span class="cmp_group_name">%s</span><span class="cmp_pm%s"></span></button></th></tr>'
               % ('false' if closed else 'true', gi, gname, ' is-plus' if closed else ''))
    for (label, vals, note) in rows:
        rid += 1
        out.append('<tr class="cmp_tr cmp_row" role="row">'
                   '<th class="cmp_rowhead" role="rowheader" scope="row"><span class="cmp_label_line"><span class="cmp_label">%s</span>'
                   '<button type="button" class="cmp_info" aria-expanded="false" aria-controls="cmp-n%d" aria-label="About %s"></button></span>'
                   '<span class="cmp_note" id="cmp-n%d">%s</span></th>' % (e(label), rid, e(label), rid, e(note)) +
                   ''.join('<td class="cmp_td" role="cell">%s</td>' % cell(v) for v in vals) + '</tr>')
        def t(v): return 'Included' if v == Y else 'Not included' if v == N else ('Included, ' + v[1]) if isinstance(v, tuple) else v
        rows_md.append('| %s | %s | %s | %s | %s | %s |' % (html.unescape(gname), label, t(vals[0]), t(vals[1]), t(vals[2]), note))
    out.append('</tbody>')
out.append('</table></div></div>')
table = ''.join(out)
root = ('<div class="cmp_wrap" data-cmp="">' + table +
        '<div class="cmp_foot"><p class="cmp_usd">All prices in USD</p>'
        '<button type="button" class="cmp_toggle" aria-expanded="false" aria-controls="compare-plans"><span class="cmp_toggle_text">Compare all pricing plans</span></button></div></div>')
open('table.html', 'w').write(root)
open('content.md', 'w').write('# /pricing comparison table: content (Jeff, emails of 23 Dec 2026)\n\n| Group | Feature | Essential | Professional | Enterprise | "i" text |\n|---|---|---|---|---|---|\n' + '\n'.join(rows_md) + '\n')
print(len(root), 'chars,', rid, 'rows')
