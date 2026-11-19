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
3. **Header label.** "Industries" is now "Solutions", and the "Resources" menu is now "Guides".
   - The agency announcement bar, the floating "Agencies: free pilot workspace" pill and the hero agency badge are gone. The deck allows one agency nav link and one agency section.
4. **Integration cards.** The deck's "View details" label is not shown, because there is no details page.
   - The cards show "Available actions", "Setup requirements" and "Status" inline instead.
5. **Removed from the site:**
   - ROI calculator (per the deck's release note)
   - "Most popular" plan badge
   - model comparison and credit-per-reply estimates
   - before/after slider, scripted channel demo and comparison table
   - large "AI EMPLOYEES" wordmark block
   - Space Grotesk and the serif italic accents (one sans-serif family now)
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

## Design system changes

- **Colours:**
  - New tokens: forest `#10261F` (hero and closing panels), surface `#F5F7F4` (light reading surfaces), ink2 `#17231D` and mint-deep `#0A6F5F` (links on light).
  - The existing mint `#00C2A8` stays.
  - Measured contrast:

    | Text | Background | Ratio |
    |---|---|---|
    | mint | forest | 7.0:1 |
    | ink | mint button | 8.3:1 |
    | ink2 | surface | 15:1 |
    | mint-deep | surface | 5.6:1 |
    | muted text | surface | 6.2:1 |
    | muted text | dark | ≥5.8:1 |
- **Type:** Inter only. Hero is 36–60 px, section titles 30–40 px, body 16.5–17.5 px.
- **Layout:** content width 1180 px; section spacing 56 px on mobile and 96 px on desktop.
- **Buttons:** one filled mint primary button with dark text; secondary actions are outlined. Minimum height is 44–48 px.
- **Screenshots:**
  - plain browser frame
  - caption plus "Demo workspace with sample data."
  - every sample conversation and record carries a "Sample data" label
- **Accessibility:**
  - skip link and `main` landmark
  - one `h1` per page
  - FAQs use `details`/`summary`
  - tabs follow the ARIA pattern with arrow keys
  - the mobile menu is a modal dialog that closes on Escape
  - form labels are visible
  - errors use `role=alert` and success messages use `role=status`
  - motion reduced (no looping animations; the existing reduced-motion rule is kept)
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
