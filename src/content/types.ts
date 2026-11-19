export type ButtonVariant = "primary" | "secondary" | "outline" | "dark" | "outlineDark";

export type Cta = { label: string; href: string; variant?: ButtonVariant };

/** Dark (forest) or light (paper) section surface. */
export type Tone = "dark" | "light";

type Base = { id?: string };

/** A real product screenshot (files in public/screens). */
export type Screen = {
  src: string;
  alt: string;
  label: string;
  caption: string;
  path: string;
  /** Intrinsic size; full-page screenshots are 1054×634. */
  w?: number;
  h?: number;
  /** A narrower crop of the same screen for phones, shown near actual size instead of shrinking. */
  mobile?: { src: string; w: number; h: number };
  /** On phones, show the image at actual size in a sideways-scrolling frame (when no narrower crop reads well). */
  mobileScroll?: boolean;
};

/** A sample customer exchange, optionally with the request record it leads to. Always labelled as sample data. */
export type Exchange = {
  channel: string;
  lines: { me: boolean; text: string }[];
  record?: { title: string; status: string; fields: [string, string][] };
  caption: string;
};

/** A Remotion product loop (public/loops): `id`.mp4 landscape and `id`-m.mp4 portrait for phones. */
export type Loop = { id: string; title: string; steps: string[] };

export type HeroVisual =
  | { kind: "loop"; loop: Loop }
  | { kind: "screen"; screen: Screen }
  | { kind: "exchange"; exchange: Exchange }
  /** Homepage: a sample conversation, then the inbox where the team picks it up. */
  | { kind: "home"; exchange: Exchange; screen: Screen; step: string };

export type PageHeroSection = Base & {
  type: "pagehero";
  eyebrow?: string;
  title: string;
  body: string;
  ctas: Cta[];
  note?: string;
  visual?: HeroVisual;
  /** Floating labels around the hero (original design). */
  orbit?: string[];
};

/** The original homepage banner: headline, wordmark, phone mockup and channel strip. */
export type OHeroSection = Base & {
  type: "ohero";
  badge: string;
  title: string;
  accent: string;
  body: string;
  links: Cta[];
  ctas: Cta[];
  tagline: string;
  note?: string;
  qualifier?: string;
  phone: { name: string; status: string; channel: string; time: string; lines: { me: boolean; text: string; check?: string }[] };
  channels: { label: string; icon: string }[];
};

/** Compact row of channel names. */
export type StripSection = Base & { type: "strip"; label: string; items: string[]; note?: string };

/** Text items in columns, separated by hairlines rather than boxed. */
export type FeaturesSection = Base & {
  type: "features";
  tone?: Tone;
  eyebrow?: string;
  title: string;
  sub?: string;
  items: { title: string; body: string; link?: Cta }[];
  cols?: 2 | 3 | 4;
};

/** Numbered sequence with an optional action. */
export type StepsSection = Base & {
  type: "steps";
  tone?: Tone;
  eyebrow?: string;
  title: string;
  sub?: string;
  items: { title: string; body: string }[];
  cta?: Cta;
};

/** "What happens after hello": labelled product steps plus an optional recorded walkthrough. */
export type WalkSection = Base & {
  type: "walk";
  title: string;
  body: string;
  loop: Loop;
  video: Video;
  videoLabel: string;
};

/** Alternating rows, one product area each, with its loop. */
export type ShowcaseSection = Base & {
  type: "showcase";
  eyebrow?: string;
  title: string;
  sub?: string;
  rows: { eyebrow: string; title: string; body: string; link: Cta; loop: Loop }[];
};

/** A large screenshot with numbered callouts placed over it (x and y are percentages). */
export type AnnotatedSection = Base & {
  type: "annotated";
  tone?: Tone;
  eyebrow?: string;
  title: string;
  body?: string;
  screen: Screen;
  callouts: { x: number; y: number; title: string; body: string }[];
};

/** Text beside one framed product screenshot. */
export type ShotSection = Base & {
  type: "shot";
  tone?: Tone;
  flip?: boolean;
  eyebrow?: string;
  title: string;
  body: string;
  points?: string[];
  ctas?: Cta[];
  screen: Screen;
};

export type Video = { src: string; poster: string; title: string; caption: string };
export type VideoSection = Base & { type: "video"; tone?: Tone; title: string; sub?: string; video: Video };

export type Availability = "Available" | "In development" | "Planned";
export type AvailabilitySection = Base & {
  type: "availability";
  tone?: Tone;
  eyebrow?: string;
  title: string;
  sub?: string;
  rows: [string, Availability][];
};

export type Integration = {
  name: string;
  category: string;
  desc: string;
  /** Actions shown on the integration's card in the product. Empty when the product lists none. */
  actions: string[];
  setup: string;
  status: Availability;
};
export type CatalogSection = Base & { type: "catalog"; title: string; sub?: string; items: Integration[]; note: string };

export type AppTabsSection = Base & {
  type: "apptabs";
  tone?: Tone;
  title: string;
  sub?: string;
  tabs: { label: string; title: string; body: string; screens: Screen[]; note?: string }[];
};

/** A short block of text with actions: price preview, agency pointer, "help me choose". */
export type CalloutSection = Base & { type: "callout"; tone?: Tone; eyebrow?: string; title: string; body: string; ctas: Cta[] };

export type FaqSection = Base & { type: "faq"; tone?: Tone; title: string; items: [string, string][] };

/** Closing call to action on a dark panel. */
export type CtaSection = Base & { type: "cta"; title: string; body?: string; ctas: Cta[] };

export type GuideCard = { href: string; subject: string; title: string; summary: string; read: string; checked: string };
export type GuidesSection = Base & { type: "guides"; title: string; items: GuideCard[] };

export type ArticleBlock = {
  h: string;
  p?: string[];
  list?: string[];
  links?: { label: string; href: string }[];
  figure?: Screen;
  table?: { head: string[]; rows: string[][] };
  example?: Exchange;
};
export type ArticleSection = Base & {
  type: "article";
  subject: string;
  read: string;
  checked: string;
  title: string;
  lead: string[];
  blocks: ArticleBlock[];
  figure?: Screen;
  cta: Cta & { text: string };
  related: { title: string; href: string }[];
};

export type LegalSection = Base & { type: "legal"; title: string; updated: string; sections: { h: string; p: string }[] };

export type PricingSection = Base & { type: "pricing"; title: string; body: string };

/** Editable value worksheet: every assumption is an input and every step of the maths is shown. */
export type WorksheetSection = Base & { type: "worksheet"; eyebrow?: string; title: string; sub: string; note: string };

/** Demo request page (/demo). */
export type BookSection = Base & { type: "book"; title: string; body: string; cover: string[]; prep: string; qualifier: string };

export type ContactSection = Base & { type: "contact"; title: string; body: string; reasons: string[]; helper: string };

/** Agency pilot application form. */
export type ApplySection = Base & { type: "apply"; title: string; body: string };

export type Section =
  | OHeroSection
  | PageHeroSection
  | StripSection
  | FeaturesSection
  | StepsSection
  | WalkSection
  | ShowcaseSection
  | AnnotatedSection
  | ShotSection
  | VideoSection
  | AvailabilitySection
  | CatalogSection
  | AppTabsSection
  | CalloutSection
  | FaqSection
  | CtaSection
  | GuidesSection
  | ArticleSection
  | LegalSection
  | PricingSection
  | BookSection
  | WorksheetSection
  | ContactSection
  | ApplySection;

export type NavItem = { label: string; href: string; desc: string; tag: string };
export type MegaGroup = { label: string; items: string[] };
export type ResourceTile = { label: string; href: string; color: string; icon: string; isNew?: boolean };
export type Industry = { key: string; name: string; href: string; desc: string; sample: { q: string; a: string } };
/** A plan feature line. */
export type Plan = {
  name: string;
  /** Monthly list price in USD. */
  n: number;
  desc: string;
  /** Monthly AI credits (1 credit = $0.01 of model cost). */
  credits: number;
  replies: number;
  bots: number;
  seats: number;
  agentRuns: number;
  workflowRuns: number;
  storage: string;
  records: number;
};
export type BillingCycle = { key: "monthly" | "quarterly" | "halfyearly" | "yearly"; label: string; months: number; discount: number; badge?: string };
export type FooterColumn = { title: string; links: [string, string][] };

/** A guide (/resources/[slug]). */
export type Guide = {
  slug: string;
  subject: string;
  seoTitle: string;
  description: string;
  title: string;
  summary: string;
  lead: string[];
  blocks: ArticleBlock[];
  figure?: Screen;
  cta: Cta & { text: string };
};
