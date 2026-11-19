// Suuper site content: Page-by-page copy deck, 19 November 2026.
//
// Accuracy rules:
// - Product claims must match what the product shows (checked against app screenshots in
//   ~/Downloads/Suuper-Screenshots). Planned or in-development work is labelled as such.
// - No customer results, ratings, testimonials, certifications or usage numbers.
// - Every conversation, record and screenshot shown is labelled as sample data.
// - The deck's "Design note" and "Release note" text is implementation guidance, never page copy.
import type {
  BillingCycle,
  Cta,
  CtaSection,
  Exchange,
  FaqSection,
  FooterColumn,
  Guide,
  Industry,
  Integration,
  MegaGroup,
  Loop,
  NavItem,
  Plan,
  ResourceTile,
  Section,
} from "./types";

const btn = (label: string, href: string, variant: Cta["variant"] = "primary"): Cta => ({ label, href, variant });
const sec = (label: string, href: string): Cta => btn(label, href, "secondary");

export const DEMO = "/demo";
export const BOOK_DEMO = btn("Book a demo", DEMO);
export const AGENCY_APPLY = "/agencies#apply";
export const SUPPORT = "/contact?reason=support";
export const APP_LOGIN = "https://app.suuper.cc/login";

/** Shared copy from the deck's "Global navigation and reusable copy". */
export const shared = {
  qualifier: "WhatsApp setup uses Meta's Cloud API. Messaging charges may apply separately.",
  screenshotCaption: "Demo workspace with sample data.",
  footerDescription: "AI customer assistants, conversations and business apps in one workspace.",
  cookieText: "We use essential storage to keep the site working. With your permission, we also use analytics and advertising cookies. You can change your choice later.",
};

// ---------- Product screenshots (app.suuper.cc demo workspace, sample data) ----------

const shot = (file: string, path: string, label: string, alt: string, caption: string) => ({ src: `/screens/${file}.webp`, path, label, alt, caption });
export const screens = {
  inboxFilters: shot("inbox-filters", "/bots/conversations", "Conversation inbox", "Conversation inbox with All, Needs attention and Taken over filters", "Filter by assistant, channel or conversation state"),
  widget: shot("widget-preview", "/bots/widgets", "Customer question", "Website chat widget preview answering a delivery question", "A customer question in the website chat preview"),
  widgetBranded: shot("widget-branded", "/bots/widgets", "Website chat", "Website chat widget with custom colours and logo", "Website chat with your own colours and logo"),
  botNew: shot("bot-new", "/bots", "Assistant setup", "New assistant setup choosing a model and knowledge base", "Choose the model and the business information an assistant uses"),
  botActions: shot("bot-actions", "/bots", "Assistant actions", "Assistant setup step for optional actions such as sending an email", "Optional actions, with a warning that customers can trigger them"),
  knowledge: shot("knowledge", "/knowledge", "Business information", "Knowledge base with documents and FAQs marked ready", "Sources marked ready after processing"),
  knowledgeProcessing: shot("knowledge-processing", "/knowledge", "Business information", "A new FAQ source showing a Processing status", "A new source shows Processing until it is available"),
  knowledgeTest: shot("knowledge-test", "/knowledge/documents", "Answer test", "Retrieval test showing which passages match a customer question", "Test which passages match a customer question"),
  knowledgeStore: shot("knowledge-store", "/knowledge", "Product catalogue", "New store catalogue knowledge base from a store URL", "Create a product catalogue source from a supported store"),
  appsDiscover: shot("apps-discover", "/apps", "Business apps", "Ready-made apps: ticket manager, CRM and leads, appointments, expenses", "Ready-made apps for tickets, leads, appointments and expenses"),
  calendar: shot("app-calendar", "/apps", "Appointments", "Appointments app calendar view with sample appointments", "Appointments in a calendar view"),
  bookingPage: shot("booking-page", "/apps", "Public form", "Public booking request page for a demo clinic", "A public form for appointment requests"),
  bookingDone: shot("booking-confirmed", "/apps", "Request reference", "Booking request received with a reference number", "The customer receives a request reference"),
  appInstall: shot("app-install", "/apps", "App setup", "Installing an appointments app with a custom colour and icon", "Name, colour and icon for a client's app"),
  agents: shot("agents", "/agents", "Team agents", "Agents list with a front desk agent", "Team agents with their knowledge and tools"),
  agentTemplates: shot("agent-templates", "/agents/templates", "Agent templates", "Agent templates for support, ticket triage, lead research and follow-ups", "Start from a support or follow-up template"),
  agentRun: shot("agent-run", "/agents/runs", "Run trace", "Agent run trace with model calls and a knowledge search", "A run with its request, answer and steps"),
  agentToolCall: shot("agent-tool-call", "/agents/runs", "Tool call", "Agent run detail with an expanded knowledge-search tool call, and a failed run in the list", "Each tool call's input and output, beside succeeded and failed runs"),
  workflowBuilder: shot("workflow-builder", "/workflows", "Workflow builder", "Workflow builder with a condition, an AI summary and a Slack step", "Trigger, condition, AI step and app action"),
  workflowSteps: shot("workflow-steps", "/workflows", "Add a step", "Workflow step menu: Ask AI, App action, Only continue if, HTTP request", "The step types you can add"),
  workflowTemplates: shot("workflow-templates", "/workflows", "Workflow templates", "Workflow templates such as new leads to Slack and HubSpot", "Templates to start from"),
  integrations: shot("integrations", "/integrations", "Integrations", "Integrations directory with Slack, WhatsApp Business, Telegram and Discord cards", "Each card lists what assistants and agents can do"),
  integrationsActions: shot("integrations-actions", "/integrations", "Integrations", "Integration cards for Zendesk, Intercom, Freshdesk and Shopify with their actions", "Available actions, or a note when actions are coming"),
  mcp: shot("mcp-tools", "/mcp/tools", "MCP servers", "MCP server tools list with a tool tester", "Connect an MCP server and test its tools"),
  webhooks: shot("webhooks", "/webhooks", "Webhooks", "Webhook event catalogue", "Send workspace events to your systems"),
  roles: shot("roles", "/settings/roles", "Roles", "Team roles: owner, admin, member and viewer", "Member roles for the workspace"),
  audit: shot("audit-log", "/audit-log", "Audit log", "Audit log of recorded workspace activity", "Recorded workspace activity"),
  usage: shot("usage", "/usage", "Usage", "Usage page showing plan allowances for replies, credits and runs", "Allowances used this month"),
};

/** Tight crops of real screenshots around one action each (light theme, demo workspace). */
const crop = (file: string, w: number, h: number, path: string, label: string, alt: string, caption: string) => ({ ...shot(file, path, label, alt, caption), w, h });
/** Adds the phone crop (same file name with "-m"). */
const m = <T extends { src: string }>(sc: T, w: number, h: number) => ({ ...sc, mobile: { src: sc.src.replace(".webp", "-m.webp"), w, h } });
/** Crops used in the guides, one per step. */
const g = (file: string, w: number, h: number, path: string, label: string, alt: string, caption: string) => crop(file, w, h, path, label, alt, caption);
export const guideShots = {
  waCard: g("guide-wa-card", 368, 212, "/integrations", "WhatsApp Business", "WhatsApp Business card on the Integrations page: reply to customers through the Cloud API; agents and bots can send messages; not connected; Connect button", "The WhatsApp Business card under Integrations"),
  botInstructions: g("guide-bot-instructions", 640, 305, "/bots", "Instructions", "New assistant form with a name and instructions describing tone, scope and what to avoid", "Name and instructions for a sample clinic assistant"),
  kbFaq: g("guide-kb-faq", 515, 560, "/knowledge", "Add a source", "Add a source dialog with FAQ entries for opening hours and a treatment price", "Adding FAQ entries as a source"),
  agentTools: g("guide-agent-tools", 645, 470, "/agents", "Tools", "New agent tools: search knowledge bases, current date and time, web search, read web pages, HTTP request and send email, with knowledge bases selected", "Choosing the tools an agent may use"),
  kbProcessing: g("guide-kb-processing", 750, 225, "/knowledge", "Processing", "Knowledge base with a new FAQ source marked Processing", "A new source shows Processing until it is available"),
};

export const crops = {
  answerTest: { ...crop("crop-answer-test", 764, 512, "/knowledge/documents", "Business information", "Answer test: the question 'Can I cancel my appointment tomorrow?' matched against the clinic's policy and FAQ passages, with match scores", "Answer test against a sample clinic's FAQs"), mobileScroll: true },
  requests: m(crop("crop-requests", 606, 494, "/apps", "Next step", "Appointments status board: four requests in the Requested column waiting for confirmation, and two confirmed appointments", "Appointment requests on a status board"), 290, 386),
};

/** Recorded product walkthroughs (Remotion, from the screenshots above), in public/videos. */
const video = (file: string, title: string) => ({ src: `/videos/${file}.mp4`, poster: `/videos/${file}.jpg`, title, caption: "A recorded product walkthrough using sample business information." });
export const videos = {
  overview: video("suuper-overview", "Product walkthrough: from a customer question to the follow-up"),
  bots: video("suuper-bots", "Product walkthrough: setting up a customer assistant"),
  apps: video("suuper-apps", "Product walkthrough: apps, team agents and workflows"),
};

/** Remotion product loops built from the real screenshots (remotion/src/loops.ts), in public/loops. */
const loop = (id: string, title: string, steps: string[]): Loop => ({ id, title, steps });
export const loops = {
  home: loop("loop-home", "Product loop: from a customer question to a request your team confirms", ["A customer asks", "The answer comes from your information", "Your team sees the conversation", "The customer gets a request reference", "The request waits for your confirmation"]),
  assistant: loop("loop-assistant", "Product loop: setting up a customer assistant", ["Name and instructions", "Model and business information", "Optional actions, with a warning", "Review before creating", "Website chat in your colours", "Preview before it goes live"]),
  knowledge: loop("loop-knowledge", "Product loop: adding business information and testing it", ["Create a knowledge base", "Add FAQs, files, text or pages", "Processing", "Ready", "Test which passages match"]),
  apps: loop("loop-apps", "Product loop: installing an appointments app and handling requests", ["Pick a ready-made app", "Answer a few questions", "Name, colour and icon", "Ready, with sample data", "Work from the calendar", "Customers request a time", "Requests wait for confirmation"]),
  agents: loop("loop-agents", "Product loop: a team agent, its tools and its runs", ["Instructions and model", "Choose the tools it may use", "Succeeded and failed runs", "Request, answer and steps", "Each tool call's input and output"]),
  workflows: loop("loop-workflows", "Product loop: building a workflow", ["Start from a template", "Trigger: data sent to a webhook", "Ask AI to summarise", "Act in a connected app", "Conditions, AI, actions, HTTP"]),
  integrations: loop("loop-integrations", "Product loop: integrations, MCP servers and webhooks", ["Each card lists its actions", "Support and e-commerce tools", "Connect with your credentials", "Add an MCP server by URL", "Test a tool, including errors", "Choose webhook events", "See a failed delivery and resend"]),
  security: loop("loop-security", "Product loop: roles, permissions and the audit log", ["Built-in roles", "Choose permissions", "Recorded workspace activity"]),
};

// ---------- Navigation ----------


export const nav: { product: NavItem[]; solutions: NavItem[]; company: NavItem[] } = {
  product: [
    { label: "Customer assistant", href: "/chat", desc: "Answers on WhatsApp, website chat and Telegram.", tag: "AI" },
    { label: "Conversation inbox", href: "/inbox", desc: "Review chats and take over supported ones.", tag: "INB" },
    { label: "Business information", href: "/knowledge", desc: "The sources behind your answers.", tag: "KB" },
    { label: "Business apps", href: "/apps", desc: "Leads, appointments, tickets and expenses.", tag: "APP" },
    { label: "Automations", href: "/workflows", desc: "Triggers, conditions and actions.", tag: "WF" },
    { label: "Team agents", href: "/agents", desc: "Internal AI help with information and tools.", tag: "AGT" },
    { label: "Integrations", href: "/connectors", desc: "Channels, business tools, MCP and webhooks.", tag: "INT" },
  ],
  solutions: [
    { label: "Service businesses", href: "/industries/local", desc: "Service questions and quote requests.", tag: "SRV" },
    { label: "Online shops", href: "/industries/ecommerce", desc: "Product, delivery and returns questions.", tag: "SHP" },
    { label: "Clinics", href: "/industries/clinics", desc: "Practical patient enquiries.", tag: "CLN" },
    { label: "Restaurants", href: "/industries/restaurants", desc: "Menu, hours and table requests.", tag: "RST" },
    { label: "Real estate", href: "/industries/realestate", desc: "Property requirements and viewings.", tag: "RE" },
    { label: "Gyms and coaches", href: "/industries/gyms", desc: "Memberships, classes and trials.", tag: "GYM" },
  ],
  company: [
    { label: "Agency pilot", href: "/agencies", desc: "Offer Suuper to your clients.", tag: "AGY" },
    { label: "About", href: "/about", desc: "Why we're building Suuper.", tag: "ABT" },
    { label: "Security", href: "/security", desc: "Roles, audit log and your data.", tag: "SEC" },
    { label: "Contact", href: "/contact", desc: "Talk to the team.", tag: "HI" },
  ],
};

const industrySample: Record<string, { q: string; a: string }> = {
  local: { q: "Do you service split AC units in my area?", a: "Which area are you in? I can check our listed coverage and help collect the details for the team." },
  ecommerce: { q: "Which charger fits my battery?", a: "What is the battery type and capacity? I can help compare the listed specifications." },
  clinics: { q: "How do I request a check-up?", a: "I can explain the request process and share the clinic's published information." },
  restaurants: { q: "Can we request a table for six on Friday?", a: "What time would you prefer? The restaurant will need to confirm availability." },
  realestate: { q: "I'm looking for a three-bedroom apartment.", a: "Which area and budget range do you have in mind?" },
  gyms: { q: "Do you offer a beginner class?", a: "I can share the beginner options in our schedule. Are you interested in group classes or coaching?" },
};
export const industries: Industry[] = nav.solutions.map((n) => {
  const key = n.href.split("/").pop()!;
  return { key, name: n.label, href: n.href, desc: n.desc, sample: industrySample[key] };
});

// Mega menus (original header design).
export const productGroups: MegaGroup[] = [
  { label: "Talk to customers", items: ["/chat", "/inbox"] },
  { label: "Know your business", items: ["/knowledge", "/connectors"] },
  { label: "Record the work", items: ["/apps"] },
  { label: "Automate the follow-up", items: ["/workflows", "/agents"] },
];
export const productImages: Record<string, string> = {
  "/chat": "/loops/loop-assistant.jpg", "/inbox": "/loops/loop-home.jpg", "/connectors": "/loops/loop-integrations.jpg", "/knowledge": "/loops/loop-knowledge.jpg",
  "/apps": "/loops/loop-apps.jpg", "/workflows": "/loops/loop-workflows.jpg", "/agents": "/loops/loop-agents.jpg",
};
export const industryGroups: MegaGroup[] = [
  { label: "Appointments", items: ["clinics", "gyms"] },
  { label: "Commerce and hospitality", items: ["ecommerce", "restaurants"] },
  { label: "Property and services", items: ["realestate", "local"] },
];
export const industryChips: Record<string, string[]> = {
  clinics: ["Opening hours", "Appointment requests", "Reception handoff"],
  ecommerce: ["Product questions", "Delivery and returns", "Order lookup"],
  restaurants: ["Menu", "Table requests", "Opening hours"],
  realestate: ["Requirements", "Viewing requests", "Follow-up"],
  gyms: ["Memberships", "Classes", "Trial requests"],
  local: ["Coverage", "Job details", "Quote requests"],
};
export const resourceTiles: ResourceTile[] = [
  { label: "Guides", href: "/resources", color: "teal", icon: "M4 4h16v16H4z M8 8h8 M8 12h8 M8 16h5" },
  { label: "Agency pilot", href: "/agencies", color: "peach", icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M23 21v-2a4 4 0 0 0-3-3.9" },
  { label: "Pricing", href: "/pricing", color: "mint", icon: "M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z M7 7h.01" },
  { label: "Security", href: "/security", color: "teal", icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" },
  { label: "About", href: "/about", color: "peach", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0" },
  { label: "Contact", href: "/contact", color: "mint", icon: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" },
];

export const footer: FooterColumn[] = [
  { title: "Product", links: nav.product.map((n) => [n.label, n.href] as [string, string]).concat([["Pricing", "/pricing"]]) },
  { title: "Solutions", links: nav.solutions.map((n) => [n.label, n.href] as [string, string]) },
  { title: "Company", links: [["About", "/about"], ["Contact", "/contact"], ["Security", "/security"], ["Agency pilot", "/agencies"]] },
  { title: "Resources", links: [["Guides", "/resources"], ["Book a demo", DEMO], ["Support", SUPPORT], ["Sign in", APP_LOGIN]] },
];
export const legalLinks: [string, string][] = [["Privacy policy", "/privacy"], ["Terms of service", "/terms"], ["Cancellation and refunds", "/refunds"]];

// ---------- Shared pieces ----------

const cta = (title: string, ctas: Cta[] = [BOOK_DEMO], body?: string): CtaSection => ({ type: "cta", title, body, ctas });
const faq = (items: [string, string][], title = "Questions before you start", tone: "dark" | "light" = "dark"): FaqSection => ({ type: "faq", title, items, tone });
const sample = (channel: string, q: string, a: string, record?: Exchange["record"]): Exchange => ({
  channel,
  lines: [{ me: true, text: q }, { me: false, text: a }],
  record,
  caption: "Sample conversation and record. Not a real customer.",
});

// ---------- Pricing (verified against the app's billing screen) ----------

export const plans: Plan[] = [
  { name: "Starter", n: 97, desc: "Start with a focused workflow for one business.", credits: 1500, replies: 2000, bots: 3, seats: 3, agentRuns: 300, workflowRuns: 2000, storage: "100 MB", records: 10000 },
  { name: "Growth", n: 297, desc: "Handle more conversations and involve a larger team.", credits: 6000, replies: 10000, bots: 10, seats: 10, agentRuns: 1500, workflowRuns: 10000, storage: "500 MB", records: 50000 },
  { name: "Pro", n: 497, desc: "Support higher usage across several business workflows.", credits: 15000, replies: 50000, bots: 25, seats: 25, agentRuns: 5000, workflowRuns: 50000, storage: "2 GB", records: 250000 },
];

/** Prepaid periods agreed by the owner (12 Nov 2026). The app itself bills monthly; longer terms are arranged with the team. */
export const billingCycles: BillingCycle[] = [
  { key: "monthly", label: "Monthly", months: 1, discount: 0 },
  { key: "quarterly", label: "Quarterly", months: 3, discount: 0.1, badge: "−10%" },
  { key: "halfyearly", label: "Half-yearly", months: 6, discount: 0.15, badge: "−15%" },
  { key: "yearly", label: "Yearly", months: 12, discount: 1 / 6, badge: "2 months free" },
];

export const allowanceRows: [string, (p: Plan) => string][] = [
  ["Customer assistants", (p) => p.bots.toLocaleString("en-US")],
  ["Team seats", (p) => p.seats.toLocaleString("en-US")],
  ["Bot replies per month", (p) => p.replies.toLocaleString("en-US")],
  ["AI credits per month", (p) => p.credits.toLocaleString("en-US")],
  ["Agent runs per month", (p) => p.agentRuns.toLocaleString("en-US")],
  ["Workflow runs per month", (p) => p.workflowRuns.toLocaleString("en-US")],
  ["Knowledge storage", (p) => p.storage],
  ["App records", (p) => p.records.toLocaleString("en-US")],
];

// ---------- Integrations catalogue ----------
// Only integrations whose card was inspected in the product (Integrations page, 17 Nov audit
// screenshots). Actions are copied from each card. Others are summarised in the note.

export const integrations: Integration[] = [
  { name: "WhatsApp Business", category: "Customer channel", desc: "Reply to customers on WhatsApp through Meta's Cloud API.", actions: ["Send message"], setup: "Your WhatsApp Cloud API account details, then choose the assistant under Channels.", status: "Available" },
  { name: "Telegram", category: "Customer channel", desc: "Run an assistant as a Telegram bot.", actions: [], setup: "Your Telegram bot credentials, then choose the assistant under Channels.", status: "Available" },
  { name: "Website chat", category: "Customer channel", desc: "A chat widget on your own website, added with one line of code.", actions: [], setup: "Choose the assistant and the websites it may run on, then copy the snippet.", status: "Available" },
  { name: "Slack", category: "Messaging", desc: "Let assistants and agents answer in Slack channels and DMs.", actions: ["Send message", "List channels"], setup: "A Slack bot token and signing secret. Default channel optional.", status: "Available" },
  { name: "Zendesk", category: "Customer support", desc: "Create and update tickets, and hand conversations to your support team.", actions: ["Create ticket", "Get ticket"], setup: "Your Zendesk account credentials.", status: "Available" },
  { name: "Freshdesk", category: "Customer support", desc: "Create tickets and look up ticket status for customers.", actions: ["Create ticket", "Get ticket"], setup: "Your Freshdesk account credentials.", status: "Available" },
  { name: "Shopify", category: "E-commerce", desc: "Sync products and look up orders so assistants can answer order questions.", actions: ["Look up order", "Search products"], setup: "Your Shopify store credentials.", status: "Available" },
  { name: "SendGrid", category: "Email", desc: "Send email from an assistant or workflow.", actions: ["Send email"], setup: "Your SendGrid account credentials.", status: "Available" },
  { name: "Intercom", category: "Customer support", desc: "Connect your Intercom workspace.", actions: [], setup: "Your Intercom account credentials.", status: "Planned" },
  { name: "MCP servers", category: "Technical", desc: "Connect an MCP server by URL, or build your own tools, then test them.", actions: ["Tools defined by the server"], setup: "The server URL and any access key it requires.", status: "Available" },
  { name: "Webhooks", category: "Technical", desc: "Send workspace events such as new records or conversations to your systems.", actions: ["Send selected events"], setup: "An endpoint URL and the events to send. Requests are signed.", status: "Available" },
];

// ---------- Industry pages ----------

type IndustryPage = {
  key: string;
  seoTitle: string;
  description: string;
  title: string;
  body: string;
  button: string;
  sections: { title: string; body: string }[];
  exchange: Exchange;
  faq: [string, string][];
  final: string;
};

const industryPages: IndustryPage[] = [
  {
    key: "local",
    seoTitle: "AI Customer Assistants for Service Businesses | Suuper",
    description: "Answer service questions and organise quote requests with Suuper. Collect useful job details and give your team a clear next step.",
    title: "Get the job details before the callback.",
    body: "Help customers understand your services and coverage, then collect the information your team needs to review their request.",
    button: "See a service-business demo",
    sections: [
      { title: "Answer the questions that start the enquiry", body: "Explain the services you offer, the areas you cover, opening hours and published policies using information you provide." },
      { title: "Collect details that make the next step easier", body: "Service needed. General location. Equipment or property details. The problem to investigate. Preferred contact method. Choose the fields your team actually needs." },
      { title: "Keep requests ready for review", body: "Use a lead or ticket app to organise incoming work. Where a supported action connects the conversation to the record, test that the right information arrives." },
    ],
    exchange: sample("WhatsApp", "Do you service split AC units in my area?", "Which area are you in? I can check our listed coverage and help collect the details for the team.", {
      title: "Service request", status: "New · needs review",
      fields: [["Job type", "Split AC service"], ["Area", "Collected in chat"], ["Next action", "Team reviews and calls back"]],
    }),
    faq: [
      ["Can it promise a technician today?", "Only if the setup can verify and reserve that availability. Otherwise collect the request for your team to confirm."],
      ["Can it quote a final price?", "It can share approved prices or explain the quotation process. Site-dependent work should stay subject to your team's assessment."],
    ],
    final: "Turn the next enquiry into a clearer callback.",
  },
  {
    key: "ecommerce",
    seoTitle: "AI Product Assistants for Online Shops | Suuper",
    description: "Help shoppers understand products, delivery and returns. Explore catalogue answers and supported store actions with Suuper.",
    title: "Help shoppers choose with better product answers.",
    body: "Put your product information, delivery details and store policies within reach. Use a customer assistant to help shoppers understand their options and reach the right next step.",
    button: "See a shop demo",
    sections: [
      { title: "Make the catalogue easier to explore", body: "Help customers compare relevant product details from your selected catalogue information. Keep prices and descriptions current and test common buying questions." },
      { title: "Explain delivery and returns clearly", body: "Give the assistant your actual delivery areas, time estimates, fees and return policy so shoppers can find the information they need." },
      { title: "Connect order information where supported", body: "Order lookup requires the relevant store connection and action. We will show what your setup can retrieve and how to handle questions it cannot answer." },
    ],
    exchange: sample("Website chat", "Which charger fits my battery?", "What is the battery type and capacity? I can help compare the listed specifications.", {
      title: "Product question", status: "Answered from catalogue",
      fields: [["Source", "Selected product catalogue"], ["Compared", "Listed charger specifications"], ["Next action", "Shopper chooses, or asks the team"]],
    }),
    faq: [
      ["Does it know live stock?", "That depends on the source and connection. A previously imported catalogue is not a guarantee of current inventory."],
      ["Can it place orders?", "Collecting purchase interest is different from creating a confirmed order. Review the supported action and confirmation flow in your demo."],
    ],
    final: "Bring your catalogue and five real shopper questions.",
  },
  {
    key: "clinics",
    seoTitle: "AI Assistants for Clinic Enquiries | Suuper",
    description: "Help patients find clinic hours, service information and appointment-request details. Explore an assistant setup with clear reception handoff.",
    title: "Help patients find the information reception repeats.",
    body: "Answer practical questions about opening hours, services, published fees and how to request an appointment. Keep clinical questions and appointment confirmation with the appropriate person.",
    button: "Discuss a clinic setup",
    sections: [
      { title: "Make practical information easier to find", body: "Use approved clinic information for location, opening hours, services and preparation instructions already supplied by the clinic." },
      { title: "Give appointment requests a clear next step", body: "Collect the details needed to review a request. Make it clear whether a time is requested or confirmed, and who handles the next step." },
      { title: "Keep the assistant within its role", body: "Configure it for administrative enquiries. Direct clinical questions to your team rather than presenting the assistant as a source of diagnosis or treatment advice." },
    ],
    exchange: sample("Website chat", "How do I request a check-up?", "I can explain the request process and share the clinic's published information.", {
      title: "Appointment request", status: "Requested · not confirmed",
      fields: [["Service", "Check-up"], ["Preferred time", "Collected for review"], ["Next action", "Reception confirms"]],
    }),
    faq: [
      ["Is the assistant a medical professional?", "No. The proposed use is administrative support using clinic-approved information."],
      ["Can we collect patient details?", "Discuss your actual data requirements and handling arrangements before enabling a workflow. Ask only for information needed for the intended next step."],
      ["Does a request reserve an appointment?", "Not by itself. Confirmation requires the clinic's supported booking process."],
    ],
    final: "Review the administrative workflow before launch.",
  },
  {
    key: "restaurants",
    seoTitle: "AI Assistants for Restaurant Enquiries | Suuper",
    description: "Answer menu, opening-hour and location questions. Explore restaurant enquiry and reservation-request workflows with Suuper.",
    title: "Keep useful answers available during the dinner rush.",
    body: "Help guests find your menu, opening hours, location and reservation process. Collect useful request details while your team handles service.",
    button: "See a restaurant demo",
    sections: [
      { title: "Share the information guests need", body: "Use your approved menu and policies to answer practical questions. Keep seasonal menus and holiday hours current." },
      { title: "Collect reservation requests clearly", body: "Ask for the preferred date, time and party size. Treat the request as pending until your restaurant confirms it or a verified reservation system books it." },
      { title: "Send uncertain questions to the team", body: "Special arrangements and questions not covered by your approved information need a person. Make the contact route easy to find." },
    ],
    exchange: sample("WhatsApp", "Can we request a table for six on Friday?", "What time would you prefer? The restaurant will need to confirm availability.", {
      title: "Reservation request", status: "Pending",
      fields: [["Party size", "6"], ["Day", "Friday"], ["Time", "Asked in chat"], ["Next action", "Restaurant confirms"]],
    }),
    faq: [
      ["Can it answer allergy questions?", "It can share approved published information. Do not use an AI-generated answer as a guarantee about ingredients or cross-contact; direct confirmation to the restaurant."],
      ["Can it accept delivery orders?", "Review the available integration and order process first. An enquiry or request is not a paid, confirmed order."],
    ],
    final: "Bring the questions guests ask most often.",
  },
  {
    key: "realestate",
    seoTitle: "AI Assistants for Property Enquiries | Suuper",
    description: "Collect useful property requirements and organise viewing requests. Help your real-estate team follow up with more context using Suuper.",
    title: "Start the property conversation with the right details.",
    body: "Help buyers and renters explain what they need. Collect their preferred area, budget and property requirements so your team can follow up with context.",
    button: "See a property-enquiry demo",
    sections: [
      { title: "Understand the requirement", body: "Ask about property type, location, budget and timing. Keep the enquiry focused on what helps your team respond." },
      { title: "Share approved listing information", body: "Use the information you provide to answer listing questions. Keep availability, prices and terms current and confirm anything that has changed." },
      { title: "Organise the next conversation", body: "Use a lead app to track enquiries and follow-ups. Collect viewing preferences for your team to confirm rather than implying that every requested slot is reserved." },
    ],
    exchange: sample("WhatsApp", "I'm looking for a three-bedroom apartment.", "Which area and budget range do you have in mind?", {
      title: "Property enquiry", status: "Follow-up stage: new",
      fields: [["Type", "Apartment, 3 bedrooms"], ["Area and budget", "Asked in chat"], ["Next action", "Agent follows up"]],
    }),
    faq: [
      ["Will it guarantee a property is available?", "Only a current, verified source can establish availability. Your team should confirm listing status before making a commitment."],
      ["Can it book a viewing?", "Request collection and confirmed scheduling are different workflows. We will demonstrate the supported setup."],
    ],
    final: "Make the next property enquiry easier to follow up.",
  },
  {
    key: "gyms",
    seoTitle: "AI Assistants for Gyms and Coaches | Suuper",
    description: "Explain memberships, classes and trial options with your approved information. Organise new enquiries and trial requests with Suuper.",
    title: "Help the next member take the first step.",
    body: "Answer questions about memberships, schedules and introductory sessions. Give interested customers a clear way to request a trial or speak to your team.",
    button: "See a gym demo",
    sections: [
      { title: "Explain the options", body: "Use your published packages, class descriptions and joining process to help people understand what fits their interests." },
      { title: "Collect trial interest", body: "Ask for the class or service they want and their preferred time. Record a request for the team to review, or connect a supported reservation workflow." },
      { title: "Keep personal guidance with the right person", body: "Direct individual training, health or suitability questions to your staff. Keep the assistant focused on business information and the next administrative step." },
    ],
    exchange: sample("Website chat", "Do you offer a beginner class?", "I can share the beginner options in our schedule. Are you interested in group classes or coaching?", {
      title: "Trial interest", status: "New · needs review",
      fields: [["Interest", "Beginner class"], ["Preferred time", "Asked in chat"], ["Next action", "Team replies with options"]],
    }),
    faq: [
      ["Is a free trial included?", "Only if your business actually offers one. The assistant should use your current trial policy."],
      ["Can it confirm a place in a class?", "Confirmation depends on verified capacity and booking support. Otherwise use a trial request."],
    ],
    final: "Bring your packages and joining questions.",
  },
];

// ---------- Guides ----------

const CHECKED = "19 Nov 2026";

export const guides: Guide[] = [
  {
    slug: "whatsapp",
    subject: "Channels",
    seoTitle: "Connect WhatsApp to Suuper | Setup and Testing Guide",
    description: "Plan your WhatsApp connection in Suuper, understand the required account details and test the assistant before customers rely on it.",
    title: "Connect WhatsApp to Suuper with a clear setup plan",
    summary: "Understand the account details, assistant selection and tests involved.",
    lead: [
      "Connecting a channel is more than saving credentials. The useful result is a customer message reaching the right assistant, receiving an appropriate reply and appearing in your inbox.",
      "Start with the business account and number you intend to use. Suuper connects through Meta's WhatsApp Cloud API. Account eligibility and provider-side setup can vary, so confirm the current requirements before moving a live business number or changing an existing setup.",
    ],
    blocks: [
      { h: "Before you start", list: [
        "A WhatsApp Business account and phone number you can use with Meta's Cloud API.",
        "The account details Meta gives you for the Cloud API. You enter them in Suuper; never send them by email or in screenshots.",
        "A Suuper assistant with a few approved FAQs (see the customer questions guide).",
        "Someone who will own the connection and watch the inbox during testing.",
      ], links: [{ label: "Meta: get started with the WhatsApp Cloud API", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/get-started" }] },
      { h: "Prepare the assistant first", p: ["Add a small set of approved FAQs and business details. Test a question with a known answer, a question missing from the information and a request that needs a person. Decide what the assistant should say in each case."] },
      { h: "Open the WhatsApp connection", figure: guideShots.waCard, p: ["In Suuper, open Bots, then Channels, and choose Connect WhatsApp Business. This takes you to Integrations. Find WhatsApp Business and open its connection form.", "The form asks for account details from your WhatsApp Cloud API setup. These are provider account details, not the phone number itself or your ordinary email password. Use the provider's documentation and our assisted setup to identify the correct values. Do not send credentials through email or support screenshots."] },
      { h: "Assign the customer assistant", p: ["After completing the connection, return to Channels and select the assistant that should handle the messages. Confirm that it has the intended knowledge and behaviour."] },
      { h: "Verify the whole journey", p: ["Send a controlled test from a permitted test setup. Check that the message arrives, the correct assistant responds and the conversation appears in the inbox. Test human takeover separately. A saved connection does not prove delivery or handoff."] },
      { h: "Check the failure path", p: ["Ask what the team will see if credentials expire, a provider rejects a request or AI usage becomes unavailable. The customer needs an understandable next step; staff need enough information to investigate."] },
      { h: "Troubleshooting", list: [
        "No reply arrives: check that the channel has an assistant assigned under Bots, then Channels, and that the assistant has knowledge attached.",
        "The message never reaches the inbox: re-check the account details in the connection form and confirm the number is registered for the Cloud API with Meta.",
        "The assistant answers but the answer is wrong: test the same question in the answer test and improve the source, not the instructions.",
        "You expected a person to reply: open the conversation in the inbox and take it over. Check that takeover stops the assistant before relying on it.",
        "Still stuck: book a demo or contact support with the page and what you tried. Do not include credentials.",
      ] },
      { h: "Before launch", p: ["Confirm the supported account setup, message flow, handoff, usage boundaries and who maintains the connection. Review separate messaging charges with your provider. Keep a record of what you tested and when."], links: [{ label: "Meta: WhatsApp Business Platform pricing", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" }] },
    ],
    cta: { text: "Need help planning the connection?", label: "Book a demo", href: DEMO + "?topic=whatsapp" },
  },
  {
    slug: "sales-assistant",
    subject: "Sales",
    seoTitle: "Build an AI Sales Assistant Around Real Enquiries | Suuper",
    description: "Define useful answers, request fields and human follow-up before launching an AI sales assistant for your business.",
    title: "Build an AI sales assistant around the next useful step",
    summary: "Start with real customer questions and a clear next step.",
    lead: ["A useful sales assistant helps a customer understand an offer and decide what to do next. Start with that job before choosing a model or adding integrations."],
    blocks: [
      { h: "Before you start", list: [
        "A month of real enquiries from WhatsApp, email or your website, with personal details removed.",
        "Current prices, coverage areas and policies, in one agreed version.",
        "A person who will review and follow up the requests the assistant collects.",
      ] },
      { h: "Choose one enquiry type", p: ["Look at recent conversations and identify a repeated question. A shop might receive product-comparison questions. A service business might need to collect the details for a quote. Pick one process you understand well enough to test."] },
      { h: "Prepare the approved information", figure: guideShots.kbFaq, p: ["Write down the relevant products or services, current prices, coverage, policies and exceptions. Remove conflicting information. If a final quote depends on an inspection, explain that process rather than asking the assistant to invent a price."] },
      { h: "Define the next step", p: ["Decide whether the customer needs an answer, a request form, a call or a confirmed transaction. These are different outcomes. Collecting order interest does not mean an order exists, and recording a preferred time does not reserve a slot."] },
      { h: "Ask for details at the right moment", p: ["Answer the customer's initial question before asking for a long list of personal details. When they want to continue, collect only what your team needs: perhaps service type, general area and a preferred contact method."],
        example: sample("WhatsApp", "How much is a boiler service, and can someone come next week?", "Our standard boiler service is listed at the published price. To request a visit, which area are you in and which days suit you? The team will confirm a time.", {
          title: "Quote request", status: "New · needs review",
          fields: [["Service type", "Boiler service"], ["General area", "Collected in chat"], ["Preferred days", "Collected in chat"], ["Contact method", "WhatsApp"]],
        }) },
      { h: "Write the instructions", figure: guideShots.botInstructions, p: ["Describe the assistant's job, tone and limits in plain sentences: what it helps with, what it should not do, and when to suggest the next step. Keep prices and policies in the business information, not in the instructions."] },
      { h: "Give someone responsibility", p: ["A useful request still needs follow-up. Decide where it will be stored, who reviews it and what the customer is told while waiting. Do not offer a callback if nobody owns that task."] },
      { h: "Test the complete process", p: ["Try a straightforward question, an unknown question, an incomplete request and a failed action. Check the saved record as well as the conversation. Repeat a submission to see whether it creates an unintended duplicate."] },
      { h: "Troubleshooting", list: [
        "It invents a price: the price is missing or unclear in your sources. Add it, wait for Processing to finish, and test again.",
        "It asks for details too early: move that instruction later, after the customer shows intent.",
        "Requests arrive without the fields you need: check the action or workflow that saves them and test with an incomplete request.",
      ] },
      { h: "Measure more than replies", p: ["Review whether the request was useful and whether the team acted on it. Track successful follow-up separately from the number of generated answers. Improve the step that stops customers from moving forward."] },
    ],
    cta: { text: "Bring one sales enquiry to a Suuper demo.", label: "Book a demo", href: DEMO },
  },
  {
    slug: "customer-questions",
    subject: "Testing",
    seoTitle: "10 Questions to Test Your Customer Assistant | Suuper",
    description: "Use ten common customer questions to prepare your information and test answers, missing details and human handoff before launch.",
    title: "Ten questions to test before your assistant goes live",
    summary: "Turn repeated enquiries into a practical testing checklist.",
    lead: ["The best first test set comes from the questions your business already receives. Use these examples as a starting point and replace them with your own wording."],
    blocks: [
      { h: "The ten questions", table: { head: ["Question", "Information or action needed"], rows: [
        ["What services do you offer?", "An approved service list with relevant limits"],
        ["How much does it cost?", "Current published prices or the quotation process"],
        ["Do you cover my area?", "A clear coverage list or a route to confirm"],
        ["When are you open?", "Current hours, including exceptions"],
        ["Where are you located?", "Correct address and directions"],
        ["How long does delivery take?", "Your delivery estimate and conditions"],
        ["What is your cancellation policy?", "The actual applicable policy"],
        ["Is this product or slot available?", "Current availability, or an honest confirmation step"],
        ["Can I request an appointment or quote?", "Required fields and a tested destination"],
        ["Can I speak to a person?", "A supported handoff or genuine contact route"],
      ] } },
      { h: "Add the answers as a source", figure: guideShots.kbFaq, p: ["Turn your agreed answers into FAQ entries. One question per entry, in the words customers use, with the current answer."] },
      { h: "Test one question you cannot answer", p: ["Choose something missing from your source material. A confident invented answer is not a pass. Decide how the assistant should acknowledge the gap and what the customer can do next."] },
      { h: "Change a piece of information", figure: guideShots.kbProcessing, p: ["Update a test price or opening time, process the source and ask again. This checks whether your update procedure actually reaches the assistant."] },
      { h: "Check the downstream result", p: ["If a question creates a request, inspect the record. If it asks for a person, inspect the handoff. A helpful-sounding response does not establish that an action occurred."] },
      { h: "Troubleshooting", list: [
        "The right passage doesn't match: use the customer's wording in the FAQ question, and keep one subject per entry.",
        "Two sources disagree: remove the outdated one; the assistant cannot tell which is current.",
        "An update has no effect: check that the source finished Processing and is attached to the assistant you're testing.",
      ] },
      { h: "Keep the list after launch", p: ["Add repeated failures and new questions to the same set. Re-run relevant checks after changing sources, instructions, models or actions. The list becomes a practical record of what the assistant should do."] },
    ],
    cta: { text: "Test your business questions in a Suuper demo.", label: "Book a demo", href: DEMO },
  },
  {
    slug: "ai-agent",
    subject: "Team agents",
    seoTitle: "What Is an AI Agent? A Business Workflow Guide | Suuper",
    description: "Understand how AI agents use information and tools, where human review belongs and how to choose a small business task to test.",
    title: "What is an AI agent in a business workflow?",
    summary: "Learn how knowledge, tools and review fit together.",
    lead: ["In this context, an AI agent is software that uses an AI model, instructions and available tools to work through a task. It may search information, prepare a response or call a connected action. What it can do depends on its configuration and permissions."],
    blocks: [
      { h: "How the parts fit together", table: { head: ["Part", "What it means", "Example"], rows: [
        ["Input", "The request or event the agent starts from", "A new enquiry"],
        ["Information", "The sources it may search", "Approved FAQs and price list"],
        ["Tools", "The supported actions it may call", "Search knowledge, look up an order"],
        ["Result", "What it produces, for a person to review", "A short summary for the team"],
      ] } },
      { h: "Start with the task", p: ["\"Help with sales\" is too broad to test. \"Read an enquiry and prepare a short summary for the team\" is clearer. Define the input, expected output and what should happen if information is missing."] },
      { h: "Give it the right information", p: ["An agent needs relevant sources for the job. More documents do not automatically mean better results. Current, consistent business information is easier to evaluate than conflicting material."] },
      { h: "Give it only the tools it needs", figure: guideShots.agentTools, p: ["Looking up an order and changing an order have different consequences. Choose the supported actions deliberately and decide where a person should review the result. Tool access is part of the business process, not merely a technical setting."] },
      { h: "Inspect what happened", p: ["Review the request, result and tool calls. A run that produces fluent text may still fail to complete the intended task. Check the destination system when a task changes something."] },
      { h: "Separate customer and internal roles", p: ["In Suuper, a customer assistant handles conversations through connected channels. A team agent supports work inside the business. The distinction helps you choose the audience, knowledge and actions for each."] },
      { h: "Troubleshooting", list: [
        "A run failed: open it under Agents, then Runs, and read the failing step's input and output.",
        "It answered without searching: check that a knowledge base is attached and the search tool is selected.",
        "It used a tool you didn't expect: remove that tool from the agent; it can only use what you select.",
      ] },
      { h: "Choose a small first test", p: ["Start with a repeatable task whose output someone can review. Compare the result with the expected process and record failures. Expand the scope only when the task works reliably enough for its intended use."] },
    ],
    figure: { ...screens.agentToolCall, caption: "A run with its request, answer and a knowledge-search tool call" },
    cta: { text: "Explore team agents in Suuper.", label: "Explore team agents", href: "/agents" },
  },
  {
    slug: "small-business",
    subject: "Getting started",
    seoTitle: "Add AI to Your Existing Business Workflow | Suuper",
    description: "Choose one repetitive customer task, identify the information and tools it needs, and test the workflow before expanding automation.",
    title: "Add AI to one existing workflow first",
    summary: "Choose one workflow and connect only what it needs.",
    lead: ["You do not have to redesign your business around a new tool. Start by identifying one repeated task and the information people already use to complete it."],
    blocks: [
      { h: "Map what happens today", p: ["Write down where an enquiry arrives, who answers it, where its details are stored and how follow-up happens. Notice where the same information is copied or where requests lose an owner."] },
      { h: "One example, before and after", table: { head: ["Step", "Before", "After"], rows: [
        ["Enquiry arrives", "WhatsApp message to a shared phone", "Same WhatsApp number, answered by the assistant"],
        ["Common question", "A team member types the opening hours again", "The assistant answers from the approved hours"],
        ["Quote request", "Details scattered across messages", "Service type and area collected in a request"],
        ["Follow-up", "Depends on someone remembering", "The request sits in a lead app with an owner"],
      ] } },
      { h: "Choose a manageable improvement", p: ["Answering a short set of service questions or preparing a request for review is easier to evaluate than automating the entire sales process. Choose an outcome whose quality you can inspect."] },
      { h: "Keep a clear source of information", p: ["Decide where prices, policies and service descriptions are maintained. If the same detail appears in several places, agree which one is authoritative and who updates it."] },
      { h: "Connect only what the workflow needs", links: [{ label: "Telegram: create a bot with BotFather", href: "https://core.telegram.org/bots/features#botfather" }, { label: "Meta: get started with the WhatsApp Cloud API", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/get-started" }], p: ["You may need a customer channel, business information and a destination for the request. Add further integrations when they solve a specific problem. Verify the exact action each connection supports."] },
      { h: "Test with the people doing the work", p: ["Ask the team to try typical questions and exceptions. Watch where they hesitate, what they need to correct and whether the next step is obvious. Measure hands-on setup and support time as well as customer response time."] },
      { h: "Troubleshooting", list: [
        "Requests pile up unanswered: the request has no owner. Name one person and check the app daily during the first week.",
        "Customers repeat questions the assistant should know: add those answers as FAQs and re-test.",
        "The team works around the new process: ask what is missing from the request fields and add only that.",
      ] },
      { h: "Review the first week", p: ["Look at unanswered questions, incomplete requests and follow-ups that never happened. Fix the largest problem before adding another workflow. Useful automation is something the team can maintain and customers can understand."] },
    ],
    cta: { text: "Bring your current process to a Suuper demo.", label: "Book a demo", href: DEMO },
  },
];

/** Reading time from the guide's actual word count, at about 220 words a minute. */
function readingTime(g: Guide) {
  const text = [
    ...g.lead,
    ...g.blocks.flatMap((b) => [b.h, ...(b.p ?? []), ...(b.list ?? []), ...(b.table ? [...b.table.head, ...b.table.rows.flat()] : []), ...(b.example ? b.example.lines.map((l) => l.text) : [])]),
  ].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 220)) + " min read";
}

// ---------- Pages ----------

export const pages: Record<string, Section[]> = {
  home: [
    {
      type: "ohero", id: "top",
      badge: "AI customer assistants for growing businesses",
      title: "Answer the question. ", accent: "Keep the business moving.",
      body: "Help customers on WhatsApp, your website and Telegram with an assistant that uses your business information. Manage conversations and the work that follows in one workspace.",
      links: [btn("BOOK A DEMO", DEMO), btn("SEE HOW IT WORKS", "#how")],
      ctas: [BOOK_DEMO, sec("See how it works", "#how")],
      tagline: "AI EMPLOYEES\nFOR MODERN BUSINESSES",
      note: "Start with one customer workflow. We'll help you set it up.",
      qualifier: shared.qualifier,
      phone: {
        name: "Sample shop", status: "AI assistant", channel: "WHATSAPP", time: "SAMPLE CONVERSATION",
        lines: [
          { me: true, text: "Do you deliver to Leeds, and how long does it take?" },
          { me: false, text: "Yes, we deliver to Leeds. Standard delivery takes 2–3 working days." },
          { me: true, text: "Can someone help with a bulk order?" },
          { me: false, check: "✓ Passed to the team", text: "I've shared this chat with the team. They'll reply here." },
        ],
      },
      channels: [{ label: "WHATSAPP", icon: "whatsapp" }, { label: "WEBSITE CHAT", icon: "web" }, { label: "TELEGRAM", icon: "telegram" }],
    },
    {
      type: "walk", id: "how",
      title: "See what happens after hello",
      body: "A customer asks about your service. Your assistant answers from the information you provide. When the request needs your team, the conversation is there to review and follow up.",
      loop: loops.home,
      video: videos.overview,
      videoLabel: "Watch the walkthrough",
    },
    {
      type: "features",
      title: "One workspace for the answer and the work after it",
      items: [
        { title: "Give common questions a useful answer", body: "Services, opening hours, delivery policies and product details should not require the same explanation every day. Give your assistant the information your team already uses, then test its responses before launch.", link: sec("Explore the assistant", "/chat") },
        { title: "Keep the conversation and the work together", body: "Review customer chats in the inbox. Organise leads, appointment requests and support tickets in business apps. Add the follow-up workflow that fits how your team works.", link: sec("Explore business apps", "/apps") },
        { title: "Make room for a person", body: "Some customers need more than an automated reply. Review the context and take over supported WhatsApp and Telegram conversations when a person should handle the next step.", link: sec("See the inbox", "/inbox") },
      ],
    },
    {
      type: "showcase", id: "product", eyebrow: "The product",
      title: "Everything after the reply, in one workspace",
      sub: "Each loop below is recorded from the product itself, using a demo workspace with sample data.",
      rows: [
        { eyebrow: "Customer assistant", title: "Your business information, ready for the next question.", body: "Create an assistant that helps customers understand your services, products and policies. Test it with your own questions, then connect the channels you need.", link: sec("Explore the assistant", "/chat"), loop: loops.assistant },
        { eyebrow: "Business information", title: "Better answers start with the right information.", body: "Bring together the prices, policies, services and product details your customers ask about. Choose which sources each assistant uses and test the answers they support.", link: sec("Explore business information", "/knowledge"), loop: loops.knowledge },
        { eyebrow: "Business apps", title: "Give the work after the conversation a place to live.", body: "Use ready-made business apps to organise leads, appointment requests, support tickets and expenses. Requests stay pending until your team confirms them.", link: sec("Explore business apps", "/apps"), loop: loops.apps },
        { eyebrow: "Automations", title: "Set the next step in motion.", body: "Build repeatable workflows with triggers, conditions and actions. Connect the work in Suuper to supported tools your team already uses.", link: sec("Explore automations", "/workflows"), loop: loops.workflows },
        { eyebrow: "Team agents", title: "Give your team help with the work behind the reply.", body: "Create internal AI agents that search your information and use connected tools. Inspect every run, including the ones that failed.", link: sec("Explore team agents", "/agents"), loop: loops.agents },
        { eyebrow: "Integrations", title: "Connect the tools that make the next step possible.", body: "Choose integrations by the actions you need. Test MCP tools and webhook deliveries, and see what happens when something fails.", link: sec("Explore integrations", "/connectors"), loop: loops.integrations },
      ],
    },
    {
      type: "steps", tone: "light", id: "setup",
      title: "Start with one useful workflow",
      items: [
        { title: "Bring your questions", body: "Choose the enquiries your team handles repeatedly." },
        { title: "Add your information", body: "Start with FAQs, documents, a website or a product catalogue." },
        { title: "Test the experience", body: "Check answers, missing information and handoff." },
        { title: "Connect a channel", body: "Launch where your customers already contact you." },
      ],
      cta: BOOK_DEMO,
    },
    {
      type: "features", cols: 3,
      eyebrow: "Solutions", title: "Built around the work your business does",
      items: [
        { title: "Service businesses", body: "Answer service questions and organise quote requests.", link: sec("Explore service businesses", "/industries/local") },
        { title: "Online shops", body: "Help shoppers understand your products and policies.", link: sec("Explore online shops", "/industries/ecommerce") },
        { title: "Appointment-based businesses", body: "Share service information and collect appointment requests.", link: sec("Explore clinics", "/industries/clinics") },
      ],
    },
    {
      type: "callout", tone: "light",
      title: "Choose a plan around your workload",
      body: "Plans start at $97 per month, with included allowances for replies, AI usage and automation. See what is included and which external charges may apply.",
      ctas: [btn("Compare plans", "/pricing")],
    },
    {
      type: "callout",
      eyebrow: "Agency pilot",
      title: "Bring a practical AI service to your clients",
      body: "Already help businesses with their websites, marketing or operations? Explore the Suuper agency pilot, with assisted setup and wholesale pricing agreed before onboarding.",
      ctas: [sec("Explore the agency pilot", "/agencies")],
    },
    faq([
      ["What is Suuper?", "Suuper brings customer-facing AI assistants, a conversation inbox, business information, apps and automation into one workspace."],
      ["Can I use my own information?", "Yes. Add FAQs, documents, website content or supported catalogue sources, then test how the assistant responds."],
      ["How does WhatsApp setup work?", "Suuper connects through Meta's WhatsApp Cloud API. We explain the account requirements and connection steps during setup."],
      ["Can my team reply?", "Your team can review conversations in the inbox and take over supported WhatsApp and Telegram chats."],
      ["Does it confirm bookings?", "Booking behaviour depends on the configured workflow. Collecting a request is different from reserving a confirmed slot. We will show you exactly what your setup supports."],
    ]),
    cta("Show us what your customers ask", [BOOK_DEMO], "Bring one repeated question and one process you want to improve. We'll show the relevant product and explain the setup."),
  ],

  chat: [
    {
      type: "pagehero", eyebrow: "Customer assistant",
      title: "Your business information, ready for the next question.",
      body: "Create an assistant that helps customers understand your services, products and policies. Test it with your own questions, then connect the channels you need.",
      ctas: [BOOK_DEMO, sec("See an example", "#example")],
      visual: { kind: "loop", loop: loops.assistant },
    },
    {
      type: "shot", tone: "light", id: "example",
      title: "One source, one answer you can check",
      body: "Ask a customer question and see which passages from your business information match it. If nothing relevant comes up, the answer is missing from your sources.",
      points: ["Matching passages are shown for each test question", "Improve the source, then test again"],
      screen: crops.answerTest,
    },
    {
      type: "features", cols: 3,
      title: "Set it up around your business",
      items: [
        { title: "Give it a useful starting point", body: "Add your FAQs, documents, website content or supported product catalogue. Choose the information the assistant should use and the topics your team should handle." },
        { title: "Make the answers sound like your business", body: "Set the tone, instructions and boundaries. A friendly retail assistant and a service-desk assistant should not respond in exactly the same way." },
        { title: "Try the difficult questions before your customers do", body: "Use the Playground to check common questions, missing details and requests outside your scope. Review the answer and improve the underlying information before going live." },
      ],
    },
    {
      type: "features", tone: "light", cols: 3,
      eyebrow: "Channels", title: "Choose your first channel",
      items: [
        { title: "WhatsApp", body: "Connect through Meta's Cloud API with the account requirements explained during setup." },
        { title: "Website", body: "Add a chat widget and customise its appearance for your site." },
        { title: "Telegram", body: "Connect a bot and use the same selected business information." },
      ],
    },
    {
      type: "shot", flip: true,
      title: "Add actions where they help",
      body: "Use supported connected tools and app actions for the next step in a conversation. Choose what the assistant can do and test the result before customers rely on it.",
      screen: screens.botActions,
    },
    faq([
      ["Can it answer from a PDF?", "Documents and FAQs are supported sources. Check processing status and test the relevant questions after adding a source."],
      ["Can it answer order questions?", "Order lookup depends on a supported store connection and the available action. We can demonstrate the setup for your store."],
      ["Will it always be correct?", "AI responses need testing and ongoing review. Keep business information current and define how unanswered questions reach your team."],
    ], "Questions about the assistant"),
    cta("Put your most-asked questions to the test."),
  ],

  inbox: [
    {
      type: "pagehero", eyebrow: "Conversation inbox",
      title: "See the conversation. Know what needs attention.",
      body: "Review website, WhatsApp and Telegram conversations in one inbox. Find unanswered questions and step into supported messaging conversations when customers need a person.",
      ctas: [BOOK_DEMO, sec("Explore the assistant", "/chat")],
    },
    {
      type: "annotated", tone: "light",
      title: "The inbox, up close",
      screen: screens.inboxFilters,
      callouts: [
        { x: 31, y: 28.5, title: "Filter", body: "Move between all conversations, those needing attention and those already taken over." },
        { x: 43, y: 38.6, title: "Search and narrow down", body: "Search messages, numbers and sites, and filter by assistant or channel." },
        { x: 88, y: 64, title: "Takeover on supported channels", body: "Open a WhatsApp or Telegram conversation to take over and reply yourself. Ask us about website chat." },
      ],
    },
    {
      type: "features", cols: 2,
      eyebrow: "Inbox", title: "Built for the next reply",
      items: [
        { title: "Find the conversation you need", body: "Search messages and filter by assistant or channel. Move between all conversations, those needing attention and those already taken over." },
        { title: "Read the context before you respond", body: "See what the customer asked and what the assistant answered. Your team can pick up the conversation with the history in view." },
        { title: "Take over when a person is needed", body: "Use human takeover for supported WhatsApp and Telegram conversations. Make the next step clear for the customer and your team." },
        { title: "Turn unanswered questions into better information", body: "Use repeated gaps to improve your FAQs and source material. Test the revised answer before relying on it in future conversations." },
      ],
    },
    faq([
      ["Can I reply to website visitors here?", "Website conversations are visible in the inbox. Ask us about current reply and takeover support for your intended channel."],
      ["Can I see testing conversations?", "Playground conversations can appear alongside channel activity. Use the available filters to identify the channel."],
    ], "Questions about the inbox"),
    cta("See how your team can handle the next conversation."),
  ],

  knowledge: [
    {
      type: "pagehero", eyebrow: "Business information",
      title: "Better answers start with the right information.",
      body: "Bring together the prices, policies, services and product details your customers ask about. Choose which sources each assistant uses and test the answers they support.",
      ctas: [btn("See knowledge setup", "#setup")],
      visual: { kind: "loop", loop: loops.knowledge },
    },
    {
      type: "features", tone: "light", cols: 4,
      eyebrow: "Sources", title: "Start with what you already have",
      items: [
        { title: "FAQs", body: "Add direct answers to repeated questions." },
        { title: "Documents", body: "Use the material your team already refers to." },
        { title: "Website content", body: "Bring useful business pages into your knowledge base." },
        { title: "Product catalogues", body: "Give shopping assistants relevant product information from supported sources." },
      ],
    },
    {
      type: "steps", id: "setup",
      title: "Add, process, test",
      items: [
        { title: "Add a source", body: "Add an FAQ, document, text, website page or supported product catalogue to a knowledge base." },
        { title: "Wait for Processing to finish", body: "A new source shows Processing until it is available. A source that fails to process needs reviewing and adding again." },
        { title: "Test the answer", body: "Try a customer question and review the matching passages before customers rely on it." },
      ],
    },
    { type: "shot", tone: "light", title: "Processing, then ready", body: "Each source shows its status, so you know when new information is available to your assistants.", screen: screens.knowledgeProcessing },
    {
      type: "shot", flip: true,
      title: "Check the information behind an answer",
      body: "Try a customer question and review the matching passages. If the right answer is missing, improve the source rather than adding more instructions around it.",
      screen: screens.knowledgeTest,
    },
    {
      type: "features", tone: "light", cols: 2,
      eyebrow: "Upkeep", title: "Keep it current",
      items: [
        { title: "Make the source easier to trust", body: "Use clear titles, current prices and one agreed policy for each subject. Remove outdated or conflicting information before testing your assistant." },
        { title: "Review when your business changes", body: "New prices, changed opening hours and revised policies need updated source material. After an update has processed, test the affected questions again." },
      ],
    },
    faq([
      ["Does uploading a file make every answer correct?", "No. Processing makes information available; answer quality still needs testing."],
      ["Can different assistants use different information?", "Yes. Select the knowledge bases relevant to each assistant."],
    ], "Questions about business information"),
    cta("Bring your FAQs. See how Suuper uses them."),
  ],

  apps: [
    {
      type: "pagehero", eyebrow: "Business apps",
      title: "Give the work after the conversation a place to live.",
      body: "Use ready-made business apps to organise leads, appointment requests, support tickets and expenses. Give your team useful views of the work they need to handle.",
      ctas: [btn("Explore the apps", "#apps"), sec("Book a demo", DEMO)],
      visual: { kind: "loop", loop: loops.apps },
    },
    {
      type: "apptabs", tone: "light", id: "apps",
      title: "Four ready-made apps",
      sub: "Each app opens with sample data so you can explore the views before handling real work.",
      tabs: [
        { label: "Leads and CRM", title: "Leads and CRM", body: "Keep enquiries in a pipeline, review follow-ups and see which opportunities need attention. Start with the fields and stages that fit your process.", screens: [screens.appsDiscover], note: "Views include a dashboard, pipeline, follow-ups due and a public page." },
        { label: "Appointments", title: "Appointments and requests", body: "Review appointment records in a calendar, daily list or status board. Use a public form to collect booking requests from customers.", screens: [screens.calendar, crops.requests, screens.bookingDone] },
        { label: "Support tickets", title: "Support tickets", body: "Log issues, assign responsibility and track progress through the work. Give your team a shared view of open and overdue tickets.", screens: [screens.appsDiscover], note: "Views include a dashboard, board, my tickets, overdue, all tickets and a public page." },
        { label: "Expenses", title: "Expenses", body: "Record business spending and organise claims for review. Use the available views to understand what has been submitted and what needs attention.", screens: [screens.appsDiscover] },
      ],
    },
    {
      type: "shot",
      title: "Start with a template and make it useful",
      body: "Choose an app, configure its details and explore its views. Sample data helps you understand the layout before you start handling real work.",
      screen: screens.appInstall,
    },
    {
      type: "callout", tone: "light",
      title: "Connect the conversation to the record",
      body: "Configure supported assistant actions or workflows to create records from customer interactions. Test the fields and destination so the information reaches the right place.",
      ctas: [sec("Explore automations", "/workflows")],
    },
    faq([
      ["Is a booking request automatically confirmed?", "A request needs confirmation unless your configured workflow successfully reserves the appointment. Make that distinction clear to customers."],
      ["Can customers submit information themselves?", "Supported apps include public forms. Choose the information the form needs and how your team will review it."],
    ], "Questions about business apps"),
    cta("Show us the work you currently track in a spreadsheet."),
  ],

  agents: [
    {
      type: "pagehero", eyebrow: "Team agents",
      title: "Give your team help with the work behind the reply.",
      body: "Create internal AI agents that search your information and use connected tools. Run a task when you need it or configure a supported schedule.",
      ctas: [btn("See a team agent", "#run"), sec("Explore automations", "/workflows")],
      visual: { kind: "loop", loop: loops.agents },
    },
    {
      type: "shot", tone: "light", id: "run",
      title: "A real run, step by step",
      body: "Inspect runs to understand the request, result and tool calls. Use the trace to investigate failures and improve the setup.",
      points: ["Request, answer, duration and tokens", "Each tool call's input and output", "Succeeded and failed runs listed together"],
      screen: screens.agentToolCall,
    },
    {
      type: "features", cols: 3,
      eyebrow: "Team agents", title: "What a team agent does",
      items: [
        { title: "Find useful information", body: "Attach the knowledge your team needs for recurring questions and tasks. Keep each agent focused on a clear job." },
        { title: "Work with connected tools", body: "Use supported actions to look up information, prepare a response or update a business system. Available actions depend on the tools you connect." },
        { title: "Review the work", body: "Inspect runs to understand the request, result and tool calls. Use the trace to investigate failures and improve the setup." },
      ],
    },
    {
      type: "shot", tone: "light", flip: true,
      title: "Start from a template",
      body: "Choose a relevant starting point, such as support or follow-up work, then adapt its instructions and tools for your team.",
      screen: screens.agentTemplates,
    },
    faq([
      ["How is a team agent different from a customer assistant?", "A customer assistant talks to customers through connected channels. A team agent helps people inside your business work with information and tools."],
      ["Can an agent use every integration?", "It can use the supported actions made available to it. Check the action list for each integration."],
    ], "Questions about team agents"),
    cta("Bring one repeatable team task."),
  ],

  workflows: [
    {
      type: "pagehero", eyebrow: "Automations",
      title: "Set the next step in motion.",
      body: "Build repeatable workflows with triggers, conditions and actions. Connect the work in Suuper to supported tools your team already uses.",
      ctas: [btn("See a workflow", "#example"), sec("Book a demo", DEMO)],
      visual: { kind: "loop", loop: loops.workflows },
    },
    {
      type: "shot", tone: "light", id: "example",
      eyebrow: "Example",
      title: "A new request, ready for the team",
      body: "Receive request data, check that the required details are present, prepare a summary and notify the appropriate team through a connected tool.",
      points: ["Trigger: data sent to the workflow's webhook URL", "Only continue if: the request has an email", "Ask AI: summarise the request", "App action: post the summary to Slack"],
      screen: { ...screens.workflowBuilder, caption: "Example configuration. Actions and delivery depend on the connections you set up" },
    },
    {
      type: "steps",
      title: "How a workflow is built",
      items: [
        { title: "Start with a clear trigger", body: "Choose the event that should start the workflow. Define the information it needs before anything happens next." },
        { title: "Add the conditions that matter", body: "Continue only when the request meets your rules. Keep incomplete or irrelevant records out of the next step." },
        { title: "Use AI where it is useful", body: "Add a summarisation or other supported AI step when it helps your team understand the work. Keep important business rules explicit." },
        { title: "Act in a connected tool", body: "Configure the supported action, test the result and inspect the run. A saved workflow is only ready when the whole sequence behaves as intended." },
      ],
    },
    { type: "shot", tone: "light", flip: true, title: "The steps you can add", body: "Ask AI, take an app action, stop unless a condition is true, or call any web API with an HTTP request.", screen: screens.workflowSteps },
    faq([["Is this no-code?", "The visual builder handles supported steps without writing application code. Connecting external services may still require credentials or technical setup."]], "Questions about automations"),
    cta("Which follow-up does your team repeat every day?", [BOOK_DEMO]),
  ],

  connectors: [
    {
      type: "pagehero", eyebrow: "Integrations",
      title: "Connect the tools that make the next step possible.",
      body: "Bring customer channels and business tools into your setup. Choose integrations by the actions you need, from looking up information to sending a team update.",
      ctas: [btn("Explore integrations", "#catalogue"), sec("Discuss my tools", "/contact")],
      visual: { kind: "loop", loop: loops.integrations },
    },
    {
      type: "features", tone: "light", cols: 3,
      eyebrow: "Connections", title: "Three kinds of connection",
      items: [
        { title: "Customer channels", body: "Connect WhatsApp, Telegram or website chat so customers can reach the assistant where you want to launch." },
        { title: "Business tools", body: "Explore supported connections for messaging, email, commerce, CRM and other business tasks. Open an integration to see its available actions and setup requirements." },
        { title: "More control for technical teams", body: "Use MCP servers and webhooks to connect additional tools and events. Define the permissions and test the behaviour before using the connection in customer workflows." },
      ],
    },
    {
      type: "catalog", id: "catalogue",
      title: "Search integrations",
      sub: "Available: supported actions ready to configure. Planned: not currently available for production use.",
      items: integrations,
      note: "The product's Integrations page lists more connections across email, CRM, payments, scheduling, storage and analytics. Ask us which actions are available for the tools you use.",
    },
    faq([
      ["Does connecting an account enable every action?", "No. The integration's supported actions determine what assistants and workflows can do."],
      ["Can you help with my setup?", "Tell us which tools and actions you need. We will explain the supported route and any additional setup."],
    ], "Questions about integrations"),
    cta("Bring your tools and the task you want them to handle."),
  ],

  pricing: [
    { type: "pricing", title: "A clear plan for your customer conversations.", body: "Choose the usage allowance that fits your business. Each plan includes the platform; your total cost also depends on the external services you use." },
    {
      type: "features", tone: "light", cols: 4, id: "bill",
      eyebrow: "Your total cost", title: "Understand the whole bill",
      items: [
        { title: "Your subscription", body: "Pays for your Suuper plan and its included allowances." },
        { title: "Included AI credits", body: "Cover supported AI usage inside Suuper. One credit represents $0.01 of model cost. Consumption varies by model and workload." },
        { title: "Your own AI keys", body: "Do not consume Suuper AI credits, but your provider can charge separately." },
        { title: "WhatsApp and other tools", body: "Messaging and external-service charges are separate where applicable." },
      ],
    },
    {
      type: "worksheet", id: "worksheet", eyebrow: "Your numbers",
      title: "Work out what a plan is worth to you",
      sub: "Replace every example value with your own. Each step of the calculation is shown, so you can check it.",
      note: "An estimate from your inputs, not a promise. It leaves out setup time, WhatsApp and other provider charges, and your own AI keys.",
    },
    { type: "callout", tone: "light", title: "Choose with your actual workload", body: "Bring an estimate of your customer conversations and the tasks you want to automate. We will help you understand which allowances matter for your setup.", ctas: [btn("Book a demo", DEMO + "?topic=plan")] },
    { type: "callout", eyebrow: "Agencies", title: "Agency pricing is agreed separately", body: "Pilot pricing is agreed per client before onboarding. Talk to us about the scope, included usage and support responsibilities.", ctas: [sec("Explore agency pricing", "/agencies")] },
    faq([
      ["Are prices in US dollars?", "Yes. Check the final billing summary for the currency, billing period and any applicable tax."],
      ["Are AI credits the same as replies?", "No. Replies count assistant responses; AI credits measure included model usage. Different workloads can consume different amounts of AI usage."],
      ["Does using my own key remove every limit?", "It changes how model usage is paid for. Other plan allowances can still apply."],
      ["What happens when I reach a limit?", "Ask us to review the behaviour of the relevant allowance with you before launch, including notifications and the available next step."],
      ["Can I change plans?", "Contact us to discuss the plan that fits your workload and the applicable billing terms."],
    ], "Pricing questions", "light"),
    cta("Choose a plan with the setup in view."),
  ],

  agencies: [
    {
      type: "pagehero", eyebrow: "Suuper agency pilot",
      title: "Add an AI service your clients can use every day.",
      body: "Help your business clients answer customer questions and organise follow-up. Start with an assisted pilot and agree the platform pricing before you sell the service.",
      ctas: [btn("Apply for the pilot", AGENCY_APPLY), sec("See what's included", "#included")],
      visual: { kind: "screen", screen: { ...screens.appInstall, caption: "Setting up a client's appointments app" } },
    },
    {
      type: "features", tone: "light", cols: 2, id: "included",
      eyebrow: "The pilot", title: "How the pilot works",
      items: [
        { title: "Start with a problem you already understand", body: "You know your client's website, offers and lead process. Use that knowledge to set up an assistant around one useful task, then help the team review and improve it." },
        { title: "Your first client setups, together", body: "The pilot includes help with the first three client setups, a free agency workspace during the pilot and wholesale pricing agreed during onboarding." },
        { title: "Agree who does what", body: "Before onboarding, agree on client access, implementation, support, usage, billing and what happens if a client leaves. Your service fee and the platform's charges should be clear in your proposal." },
        { title: "Who should apply", body: "Agencies with an existing business-client relationship, a specific customer workflow and time to help test the setup. Start with a client you understand before packaging a larger service." },
      ],
    },
    {
      type: "availability",
      title: "Know the boundaries before you make an offer",
      sub: "Business switching is available in the product. The dedicated agency client-management experience and white-label branding are in development. Embedded WhatsApp signup and client billing through Suuper are planned.",
      rows: [
        ["Customer assistants with each client's information", "Available"],
        ["WhatsApp, website chat and Telegram channels", "Available"],
        ["Conversation inbox with takeover on WhatsApp and Telegram", "Available"],
        ["Business apps, automations, team agents and integrations", "Available"],
        ["Switching between business workspaces", "Available"],
        ["Dedicated agency client-management experience", "In development"],
        ["White-label branding", "In development"],
        ["Embedded WhatsApp signup", "Planned"],
        ["Client billing through Suuper", "Planned"],
      ],
    },
    faq([
      ["Can I use my own branding?", "Dedicated agency white labelling is in development. Ask about the current branding options before including them in your offer."],
      ["What will I pay per client?", "We agree the wholesale price and usage scope before onboarding. Your retail service price is your decision."],
      ["Is this a fully automated reseller platform?", "The current offer is an assisted pilot. Review the available capabilities and planned features before committing to a delivery model."],
    ], "Agency questions", "light"),
    { type: "apply", id: "apply", title: "Apply for the pilot", body: "Tell us about your agency and the first workflow you would like to offer a client." },
  ],

  about: [
    {
      type: "pagehero", eyebrow: "About Suuper",
      title: "A useful answer should lead somewhere.",
      body: "Suuper brings customer conversations and everyday business work into one workspace. We are building it for teams that need help answering questions and organising what comes next.",
      ctas: [btn("Talk to us", "/contact")],
    },
    {
      type: "callout", tone: "light",
      title: "Why this work matters",
      body: "A customer message can become a quote request, a support issue or an appointment enquiry. The conversation is only part of the job. Someone still needs the details, a record and a next step.",
      ctas: [],
    },
    {
      type: "features", cols: 4,
      eyebrow: "Our approach", title: "How we approach it",
      items: [
        { title: "Start with business information", body: "Useful answers need reliable sources." },
        { title: "Keep the process clear", body: "Distinguish an answer, a request and a confirmed action." },
        { title: "Keep people involved", body: "Give the team a way to review conversations and handle exceptions." },
        { title: "Build around real work", body: "Improve the setup from actual use, not a longer feature list." },
      ],
    },
    {
      type: "callout", tone: "light",
      title: "Built with businesses and agencies",
      body: "We work through specific workflows during setup and use that experience to improve the product. The agency pilot gives partners a way to explore the same approach with their clients.",
      ctas: [sec("Explore the agency pilot", "/agencies")],
    },
    cta("Tell us what your customers ask you.", [btn("Talk to us", "/contact")]),
  ],

  security: [
    {
      type: "pagehero", eyebrow: "Security and control",
      title: "Understand the controls behind your setup.",
      body: "Customer conversations involve business information and connected tools. Review how access, credentials and actions fit your workflow before launch.",
      ctas: [btn("Ask a data-handling question", "/contact?reason=data")],
      visual: { kind: "loop", loop: loops.security },
    },
    {
      type: "features", tone: "light", cols: 2,
      eyebrow: "Workspace controls", title: "Controls in the workspace",
      items: [
        { title: "Workspace access", body: "Use available member and role settings to manage who can work in your business workspace." },
        { title: "Change history", body: "Use the audit log to review recorded workspace activity. Ask us which actions are included for your intended use." },
        { title: "Connection control", body: "Choose which knowledge sources, integrations and tools are attached to an assistant or agent. Review the access each connection needs." },
        { title: "Questions about your data", body: "Contact us to discuss processing, providers, retention, deletion and the requirements of your business. We will explain the arrangements relevant to your setup." },
      ],
    },
    { type: "shot", tone: "light", title: "Roles", body: "Owner, admin, member and viewer roles are built in, and custom roles can be created.", screen: screens.roles },
    { type: "shot", tone: "light", flip: true, title: "Audit log", body: "Review recorded workspace activity, with who made a change and when.", screen: screens.audit },
    cta("Questions about your data?", [btn("Ask a data-handling question", "/contact?reason=data")]),
  ],

  contact: [
    {
      type: "contact",
      title: "Tell us what you need help with.",
      body: "Ask about a new setup, the agency pilot or a problem in your workspace. A few details will help us direct your message.",
      reasons: ["New business setup", "Agency pilot", "Existing customer support", "Data or security question"],
      helper: "If you are reporting a problem, include the page and what you were trying to do. Do not include passwords, access tokens or private customer messages.",
    },
  ],

  demo: [
    {
      type: "book",
      title: "Bring a customer question. See what happens next.",
      body: "In 30 minutes, we will look at one customer workflow, demonstrate the relevant product and explain what setup involves.",
      cover: ["The questions your customers ask.", "The information your assistant needs.", "How conversations reach your team.", "The apps or actions your process requires.", "The usage and costs to consider."],
      prep: "Bring a few sample questions and a public price list or website if you have one. You do not need to share passwords or customer records to book the demo.",
      qualifier: shared.qualifier,
    },
  ],

  industries: [
    {
      type: "pagehero", eyebrow: "Solutions",
      title: "Built around the work your business does.",
      body: "See how a customer assistant, the conversation inbox and business apps fit the enquiries your team handles every day.",
      ctas: [BOOK_DEMO],
    },
    {
      type: "features", tone: "light", cols: 3,
      eyebrow: "Solutions", title: "Choose your business type",
      items: nav.solutions.map((n) => ({ title: n.label, body: n.desc, link: sec("Explore " + n.label.toLowerCase(), n.href) })),
    },
    cta("Show us what your customers ask"),
  ],

  resources: [
    {
      type: "pagehero", eyebrow: "Guides",
      title: "Practical guides for the work around customer conversations.",
      body: "Learn how to prepare useful information, test your assistant and define what happens after a customer asks a question.",
      ctas: [],
    },
    { type: "guides", title: "Start here", items: [] },
    cta("Want to see the steps in your business?"),
  ],
};

const orbits: Record<string, string[]> = {
  chat: ["FAQS", "DOCUMENTS", "WEBSITE", "CATALOGUE", "WHATSAPP", "TELEGRAM"],
  inbox: ["WHATSAPP", "TELEGRAM", "WEBSITE CHAT", "FILTERS"],
  knowledge: ["FAQS", "DOCUMENTS", "WEBSITE", "CATALOGUE", "TEXT"],
  apps: ["LEADS", "APPOINTMENTS", "TICKETS", "EXPENSES"],
  agents: ["KNOWLEDGE", "TOOLS", "RUNS", "SCHEDULES"],
  workflows: ["TRIGGER", "CONDITION", "AI STEP", "ACTION"],
  connectors: ["CHANNELS", "BUSINESS TOOLS", "MCP", "WEBHOOKS"],
  agencies: ["SERVICE BUSINESSES", "SHOPS", "CLINICS", "RESTAURANTS", "PROPERTY", "GYMS"],
  about: ["ANSWERS", "REQUESTS", "FOLLOW-UP", "PEOPLE"],
  security: ["ROLES", "AUDIT LOG", "CONNECTIONS", "YOUR DATA"],
  industries: ["SERVICES", "SHOPS", "CLINICS", "RESTAURANTS", "PROPERTY", "GYMS"],
  resources: ["CHANNELS", "SALES", "TESTING", "TEAM AGENTS", "GETTING STARTED"],
};
for (const [key, labels] of Object.entries(orbits)) {
  const hero = pages[key]?.[0];
  if (hero?.type === "pagehero") hero.orbit = labels;
}

for (const ip of industryPages) {
  pages["ind-" + ip.key] = [
    { type: "pagehero", eyebrow: nav.solutions.find((n) => n.href.endsWith("/" + ip.key))!.label, title: ip.title, body: ip.body, ctas: [btn(ip.button, DEMO)], visual: { kind: "exchange", exchange: ip.exchange } },
    { type: "features", tone: "light", cols: 3, eyebrow: "How Suuper fits", title: "Answers, details and a clear next step", items: ip.sections },
    { type: "steps", title: "From question to next step", items: [
      { title: "Customer asks", body: "On WhatsApp, website chat or Telegram." },
      { title: "Assistant answers", body: "From the information you approved." },
      { title: "Details collected", body: "Only the fields your team needs." },
      { title: "Team follows up", body: "From the inbox or the request record." },
    ] },
    faq(ip.faq, "Common questions", "light"),
    cta(ip.final),
  ];
}

for (const g of guides) {
  const others = guides.filter((x) => x.slug !== g.slug).slice(0, 3);
  pages["article-" + g.slug] = [{
    type: "article", subject: g.subject, read: readingTime(g), checked: CHECKED, title: g.title, lead: g.lead, blocks: g.blocks, figure: g.figure, cta: g.cta,
    related: others.map((o) => ({ title: o.title, href: "/resources/" + o.slug })),
  }];
}
{
  const list = pages.resources.find((x) => x.type === "guides");
  if (list?.type === "guides") {
    list.items = guides.map((g) => ({ href: "/resources/" + g.slug, subject: g.subject, title: g.title, summary: g.summary, read: readingTime(g), checked: CHECKED }));
  }
}

// ---------- Legal ----------
// Interim text, unchanged in substance. The deck requires factual review by the operator (legal
// entity, contact, retention, providers) before these are final. See the copy-deck report.

const legal = (title: string, sections: [string, string][]): Section[] => [{ type: "legal", title, updated: "November 2026", sections: sections.map((s) => ({ h: s[0], p: s[1] })) }];
pages.privacy = legal("Privacy policy", [
  ["What we collect", "Account details, business content you upload, conversation data we process on your behalf, product usage data, and the details you send us through forms on this website."],
  ["How we use it", "To provide and improve the service, reply to your customers on your behalf, give support and meet legal obligations."],
  ["Your customers' data", "Conversation data belongs to you. We process it to deliver replies, takeovers and records in your workspace."],
  ["Sharing", "We use providers for hosting, AI processing and messaging channels (such as Meta for WhatsApp). We do not sell personal data."],
  ["Cookies", "Essential storage keeps the site working. Analytics and advertising cookies are only used if you allow them. You can change your choice at any time with Cookie preferences at the bottom of every page."],
  ["Retention and deletion", "You can delete knowledge sources and conversations from your workspace at any time. Ask us to delete website form submissions at any time."],
  ["Contact", "Questions about privacy: use the contact form on this website and choose \"Data or security question\"."],
]);
pages.terms = legal("Terms of service", [
  ["Using Suuper", "These terms apply to your use of the Suuper website, dashboard and assistants."],
  ["Your account", "You are responsible for your workspace, your team's access and keeping credentials secure."],
  ["Your content", "You keep ownership of the knowledge and data you add. You give us permission to process it to run the service."],
  ["Acceptable use", "Don't use Suuper for spam, unlawful content or to mislead customers about who they are talking to. WhatsApp use must follow Meta's policies."],
  ["AI responses", "AI responses can be wrong. You are responsible for testing your assistant and keeping your business information current."],
  ["Plans and billing", "Prices are shown in US dollars. Paid plans renew each billing period until cancelled. WhatsApp conversation charges are billed by Meta."],
  ["Changes and termination", "We may update these terms with notice. You can close your workspace at any time."],
]);
pages.refunds = legal("Cancellation and refunds", [
  ["Cancelling", "You can cancel a paid plan at any time. Your plan stays active until the end of the period you've paid for."],
  ["Payment reviews", "If something went wrong with a payment, contact us through the contact form and we'll review it with you."],
  ["Provider charges", "WhatsApp conversation charges are billed by Meta, not Suuper, and follow Meta's own terms."],
]);

pages.notfound = [
  { type: "pagehero", eyebrow: "Error 404", title: "We couldn't find that page.", body: "The link may be old or mistyped.", ctas: [btn("Back to home", "/"), sec("Contact us", "/contact")] },
];

// ---------- SEO (deck titles and descriptions; titles are used as written) ----------

export const seoCopy: Record<string, [string, string]> = {
  home: ["Suuper | AI Customer Assistants and Business Apps", "Answer customer questions and organise follow-up with Suuper. Explore AI assistants, a shared inbox and business apps in a live demo."],
  chat: ["WhatsApp AI Assistant for Business | Suuper", "Set up an AI assistant with your FAQs, website or product information. Explore WhatsApp, website chat and Telegram with Suuper."],
  inbox: ["Customer Conversation Inbox | Suuper", "Review chats from connected customer channels. Find conversations needing attention and take over supported WhatsApp and Telegram chats."],
  knowledge: ["Train an AI Assistant on Your Business Information | Suuper", "Add FAQs, documents, website pages and product information to Suuper. Review your sources and test how your assistant answers."],
  apps: ["Business Apps for Leads, Tickets and Appointments | Suuper", "Organise leads, appointment requests, support tickets and expenses with Suuper business apps, ready-made views and public forms."],
  agents: ["AI Team Agents with Knowledge and Tools | Suuper", "Give your team AI agents that search business information and use supported tools. Review runs and configure repeatable tasks in Suuper."],
  workflows: ["Customer Follow-Up Workflows and Automation | Suuper", "Build workflows with supported triggers, conditions, AI steps and connected actions. Review runs and automate repeatable follow-up in Suuper."],
  connectors: ["Customer Channels and Business Integrations | Suuper", "Explore Suuper customer channels, supported business-tool actions, MCP servers and webhooks. Check what each connection can do."],
  pricing: ["Suuper Pricing | Plans and Included Usage", "Compare Suuper plans, included replies and AI usage. Understand setup, usage limits and separate costs before choosing a plan."],
  agencies: ["AI Assistant Agency Pilot | Suuper", "Explore Suuper's assisted agency pilot. Set up customer assistants for clients with agreed wholesale pricing and clear feature availability."],
  demo: ["Book a Suuper Demo | Bring Your Customer Workflow", "See how Suuper could fit your business. Bring sample customer questions and explore the setup, workflow and costs in a 30-minute demo."],
  about: ["About Suuper | Customer Answers and Business Follow-Up", "Learn why Suuper brings customer assistants, conversations and business apps together, and how we approach practical business automation."],
  security: ["Workspace Controls and Data Questions | Suuper", "Explore Suuper's workspace controls, roles, audit log and connection settings. Ask about data handling and your deployment requirements."],
  contact: ["Contact Suuper | Product, Setup and Support", "Contact Suuper about your customer workflow, agency pilot or existing setup. Tell us what you need help with."],
  resources: ["Customer Assistant Setup and Workflow Guides | Suuper", "Practical guides for preparing business information, connecting channels and organising customer follow-up with an AI assistant."],
  industries: ["AI Customer Assistants by Business Type | Suuper", "See how Suuper's customer assistant, conversation inbox and business apps fit service businesses, shops, clinics, restaurants, property and gyms."],
  privacy: ["Privacy Policy | Suuper", "How Suuper handles personal information when you use the service, contact us or use a business customer's assistant."],
  terms: ["Terms of Service | Suuper", "The terms that govern access to Suuper and the responsibilities of Suuper and its customers."],
  refunds: ["Cancellation and Refunds | Suuper", "How to cancel a Suuper plan, when a cancellation takes effect, and how to ask us to review a payment."],
  ...Object.fromEntries(industryPages.map((p) => ["ind-" + p.key, [p.seoTitle, p.description]])),
  ...Object.fromEntries(guides.map((g) => ["article-" + g.slug, [g.seoTitle, g.description]])),
};

export function getPage(key: string): Section[] | undefined {
  return Object.hasOwn(pages, key) ? pages[key] : undefined;
}

const reserved = new Set(["home", "industries", "resources", "notfound"]);
const prefixed = (k: string) => k.startsWith("ind-") || k.startsWith("article-");
export const topLevelPages = Object.keys(pages).filter((k) => !reserved.has(k) && !prefixed(k));
export const industryKeys = Object.keys(pages).filter((k) => k.startsWith("ind-")).map((k) => k.slice(4));
