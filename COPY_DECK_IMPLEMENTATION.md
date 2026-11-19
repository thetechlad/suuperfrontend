# Copy deck implementation: 19 November 2026

Implements `Suuper_Page_by_Page_Copy.pdf` on branch `copy/page-by-page-nov19`. **Not deployed.**

## Contents

- [Route map](#route-map)
- [Discrepancies between the deck and the site](#discrepancies-between-the-deck-and-the-site)
- [Claims checked against the product](#claims-checked-against-the-product)
- [Not verifiable from here](#not-verifiable-from-here)
- [Blockers before publishing](#blockers-before-publishing)
- [Dashboard work (separate repository)](#dashboard-work-separate-repository)
- [Design system changes](#design-system-changes)
- [Checks run](#checks-run)

## Route map

Every route the deck covers already existed; no route was renamed.

| Deck section | Route | Notes |
|---|---|---|
| 1 Homepage | `/` | Eight sections, as the deck's composition. |
| 2 Customer assistant | `/chat` | |
| 3 Conversation inbox | `/inbox` | Annotated screenshot with three callouts. |
| 4 Business information | `/knowledge` | Add, process, test sequence with real "Processing" status. |
| 5 Business apps | `/apps` | Four app tabs. |
| 6 Team agents | `/agents` | Real run trace with a tool call. |
| 7 Automations | `/workflows` | One concrete recipe first. |
| 8 Integrations | `/connectors` | Searchable cards with actions, setup and status. |
| 9 Pricing | `/pricing` | Light surface, three cards, detailed table. |
| 10 Agency pilot | `/agencies` | Application form now at `/agencies#apply`. |
| 11 Demo | `/demo` | `/signup` still redirects here. |
| 12–17 Industries | `/industries/local`, `ecommerce`, `clinics`, `restaurants`, `realestate`, `gyms` | |
| 18 About | `/about` | |
| 19 Security | `/security` | |
| 20 Contact | `/contact` | |
| 21 Guides index | `/resources` | |
| 22–26 Guides | `/resources/whatsapp`, `sales-assistant`, `customer-questions`, `ai-agent`, `small-business` | |
| 27 Legal | `/privacy`, `/terms`, `/refunds` | See blockers. |
| *(not in deck)* | `/industries` | Kept as a simple index of the six solution pages. |

## Discrepancies between the deck and the site

1. **Billing periods.** The deck says "Monthly / Yearly" and "do not invent annual pricing".
   - The site keeps the four periods the owner approved on 12 Nov: monthly, quarterly −10%, half-yearly −15%, yearly with 2 months free.
   - The app's billing screen says "Billed monthly in USD", so longer terms aren't purchasable in the product.
   - The pricing page now says prepaid terms are arranged with the team, and shows the full amount due.
   - **Owner decision needed:** keep the periods, or cut to monthly only.
2. **Agency application.** It used to be a mode of `/demo?for=agency`. The deck puts the form on `/agencies`.
   - It is now at `/agencies#apply`.
   - `/demo` keeps the "I run a business / I run an agency" choice the deck asks for.
3. **Header labels.** "Industries" is now "Solutions" and "Resources" is now "Guides", in the deck's order.
   - The agency announcement bar and the hero's "Agency pilot" badge are kept at the owner's request, although the deck asks for a single agency prompt.
4. **Integration cards.** The deck's "View details" label is not shown, because there is no details page.
   - The cards show "Available actions", "Setup requirements" and "Status" inline instead.
5. **Removed from the site:**
   - ROI calculator (per the deck's release note)
   - "Most popular" plan badge
   - model comparison and credit-per-reply estimates
   - before/after slider, scripted channel demo and comparison table
6. **Floating scripted demo chat.**
   - Kept on tablet and desktop, relabelled "Scripted demo · answers are pre-written examples".
   - Its answers were rewritten so they no longer imply holding stock or starting returns.
   - Hidden on phones, and on `/demo` and the legal pages.

## Claims checked against the product

Checked against the app screenshots in `~/Downloads/Suuper-Screenshots`:

- **Plans and allowances:** $97, $297 and $497, plus every allowance in the comparison table (Settings → Billing).
- **Channels:** website widget, WhatsApp and Telegram. WhatsApp and Telegram are connected under Integrations with credentials, then an assistant is chosen. (Bots → Channels.)
- **Inbox:**
  - All, Needs attention and Taken over tabs
  - search over messages, numbers and sites
  - assistant and channel filters
  - takeover on WhatsApp and Telegram (UI text)
  - Playground chats appear in the list
- **Knowledge:** documents, FAQs, text, website pages and store catalogues; "Processing" and "Syncing" status; the retrieval test.
- **Assistant actions:** an optional step with a warning that customers can trigger the actions.
- **Integration actions,** copied from each card:
  - Slack: send message, list channels
  - WhatsApp Business: send message
  - Zendesk and Freshdesk: create ticket, get ticket
  - Shopify: look up order, search products
  - SendGrid: send email
  - Intercom: "Agent actions coming soon", so it is shown as **Planned**
- **Slack setup:** bot token, signing secret and an optional default channel.
- **Workflows:** a webhook trigger plus the step types "Only continue if", "Ask AI", "App action" and "HTTP request".
- **Team agents:** templates, run traces with tool-call input and output, and succeeded and failed runs.
- **Business apps:**
  - Ticket Manager, CRM & Leads, Appointments & Bookings and Expense Tracker, with their listed views
  - sample-data banner
  - public booking page with a request reference
- **Workspace controls:** roles (owner, admin, member, viewer, custom), audit log, and the business/workspace switcher.
- **Webhooks:** event catalogue and signing secret.

## Not verifiable from here

The marketing site has no access to the app's code, so these come from the deck's 17 Nov audit and are not independently confirmed:

- The WhatsApp form fields (phone number ID, business account ID, access token, app secret). The guide now says "account details" instead of listing them.
- Whether automatic record creation from a conversation works end to end. Following the deck, the homepage shows the inbox as the next step rather than a created record.
- Website-chat reply and takeover support. The copy uses the deck's hedged wording.
- What happens when a plan limit is reached (stop, queue or overage).
- The WhatsApp Business card exists on Integrations, but the Channels card has a known overflow bug (`99-bugs/bug-channels-cards-overflow.png`), so that screen isn't used.
- **No screenshots exist** for these views; the tabs show the ready-made app card instead:
  - leads, ticket and expense app views
  - a workflow run and a failed workflow run

## Blockers before publishing

1. **Legal pages.** The operator's legal entity, contact address, retention periods, providers and governing terms are unknown.
   - The existing interim text is kept so links keep working, with no `[placeholder]` fields.
   - The pages still need factual and legal review before they can be called final.
2. **Pilot terms.** "First three client setups", "free agency workspace during the pilot" and "wholesale pricing agreed during onboarding" need owner confirmation. "For life" has been removed.
3. **Prices.** These match the billing screen, but Stripe is not connected ("Payments aren't connected on this server yet").
4. **Billing periods.** The owner needs to decide (see Discrepancies 1).
5. **Lead notifications.** Leads are still saved only to `data/leads.jsonl`, because `LEAD_NOTIFY_EMAIL` is not set.
6. **Analytics IDs.** `NEXT_PUBLIC_GA4_ID` and `NEXT_PUBLIC_META_PIXEL_ID` are not set.
   - Consent is now separate for analytics (GA4) and advertising (Meta Pixel and server-side Conversions API).
   - The cookie preferences dialog reopens from the footer, so "you can change your choice later" is true.
7. **Provider help link.** The WhatsApp guide should link to Meta's current Cloud API documentation once someone checks the correct URL.
8. **Founder photo and bio.** Optional, per the deck. None has been added.

## Dashboard work (separate repository)

The deck's dashboard direction and "Product interface copy appendix" apply to `app.suuper.cc`, which is not in this repository, so none of it is implemented here:

- launch checklist and operations home
- an Advanced group for MCP and webhooks
- channel states (Not connected / Setup incomplete / Ready to test / Verified)
- inbox, knowledge, usage and support copy
- error messages

## Design system

At the owner's request (19 Nov), the site keeps its **original design language**; only the copy, SEO, claims and functionality follow the deck. So the deck's visual recommendations are **not** applied. Those were light reading surfaces, a single font family, removing the "suuper" wordmark from the hero, and a single agency prompt.

- **Homepage banner:** the original hero with headline, wordmark, phone mockup and channel strip, filled with the deck's copy. The phone shows a labelled sample conversation that hands over to the team; it does not claim a booking.
- **Retained from the original:**
  - the teal announcement bar ("Agency pilot")
  - mega-menu header and original footer
  - centred page heroes with the serif underline accent and floating labels
  - numbered kicker pills and alternating dotted bands
  - colour tiles
  - the teal dotted closing band on every page
- **Fonts:** Space Grotesk, Inter, Instrument Serif and JetBrains Mono.
- **Kept from this work:**
  - every sample conversation, record and screenshot labelled as sample data
  - the skip link and `main` landmark
  - FAQs on `details`/`summary`
  - ARIA tabs with arrow keys
  - Escape closes the mobile menu
  - visible form labels
  - `role=alert` and `role=status` messages
  - minimum 44 px targets on new controls
  - muted text kept at 55% opacity or above on dark (at least 5.8:1)
- **Videos:** the three Remotion walkthroughs were re-rendered with captions that match the deck's voice (`remotion/src/videos.ts`).

## Checks run

- `npm run lint`: clean. `server.js` now has a CommonJS exception.
- `tsc --noEmit`: clean.
- `next build`: 41 static pages.
- Headless Chrome at 390, 768 and 1280 px across 30 pages: no horizontal overflow, one `h1`, every image has `alt`.
- Unknown URLs return HTTP 404.
- Form tests against the local server, writing to a temporary leads file:
  - contact form with `?reason=support` preselection and the conditional field
  - demo request with `?plan=growth` carried through
  - agency application
- Cookie banner, preferences dialog (saved "analytics" only), and the skip link as the first tab stop.

## Visuals (19 Nov, second pass)

- **Stock photos:** all 28 removed. 25 were AI-generated (glowing dashboards, invented UI, a fake "SmileCare" brand), the other 3 were decorative stock people, and none had a licence record.
- **Product loops:** 8 Remotion loops (`remotion/src/loops.ts`, rendered to `public/loops/`), each with a landscape cut (1280×800) and a portrait phone cut (720×900).
  - Every scene is a real screenshot from the demo workspace. The camera moves to the relevant control and draws a highlight ring.
  - The only text inside the video is a short step label. The same steps are listed as text on the page and in the captions for screen readers.
  - A loop plays only while it is on screen, has a pause/play control, and doesn't autoplay when the visitor has asked for reduced motion.
- **Homepage:** a large "after hello" loop, then the three benefits, then a six-part product showcase, one loop per product area.
- **Product pages:** the assistant, business information, apps, team agents, automations, integrations and security heroes each use their own loop.
- **Readable crops:** the inbox, answer test and appointment-request crops sit on the pages that need them, with narrower phone crops.
- **Failure states shown:** a failed agent run, an MCP tool error, and a failed webhook delivery with "Resend now".
- **Header menus:** the product menu uses loop posters. The solutions menu shows each industry's sample conversation instead of a photo.
- **Social card:** `public/og-suuper.jpg`, rendered from a real inbox screen.
- **Personal data:**
  - the account handle is blanked on every audit-log row, including the live `/security` screenshot
  - screens with phone numbers (Today list, app dashboard, Ask AI) are not used
  - the conversation whose price answer contradicts the clinic FAQ is not used
- **Still missing (to request):**
  - leads/CRM, ticket and expense app views
  - workflow run history, including a failure
  - the WhatsApp connection form, with no credentials
  - a taken-over conversation, with numbers masked
  - 2× or mobile-width captures, so loops can zoom further without softening
