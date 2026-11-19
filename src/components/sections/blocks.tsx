import Image from "next/image";
import Link from "next/link";
import { legalLinks, shared } from "@/content/site";
import type {
  AnnotatedSection,
  ArticleSection,
  AvailabilitySection,
  CalloutSection,
  CtaSection,
  Exchange,
  FaqSection,
  FeaturesSection,
  GuidesSection,
  LegalSection,
  PageHeroSection,
  Screen,
  ShotSection,
  StepsSection,
  StripSection,
  Tone,
  VideoSection,
} from "@/content/types";
import { Button, Buttons, cx, Eyebrow, H2, muted, SampleTag, Surface, TextLink } from "@/components/ui";

/** A product screenshot, straight on, in a plain browser frame with its caption. */
export function BrowserFrame({
  screen,
  tone = "dark",
  priority = false,
  caption = true,
  overlay,
}: {
  screen: Screen;
  tone?: Tone;
  priority?: boolean;
  caption?: boolean;
  /** Positioned over the screenshot itself (for numbered callouts). */
  overlay?: React.ReactNode;
}) {
  return (
    <figure className="m-0">
      <div className={cx("overflow-hidden rounded-xl border", tone === "light" ? "border-ink2/15 bg-white shadow-[0_18px_50px_rgba(23,35,29,.12)]" : "border-paper/15 bg-[#101514] shadow-[0_24px_60px_rgba(0,0,0,.4)]")}>
        <div className={cx("flex items-center gap-2 border-b px-3 py-2", tone === "light" ? "border-ink2/10" : "border-paper/10")}>
          <span aria-hidden className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className={cx("size-2 rounded-full", tone === "light" ? "bg-ink2/18" : "bg-paper/22")} />
            ))}
          </span>
          <span className={cx("ml-1.5 min-w-0 truncate font-mono text-[11px]", tone === "light" ? "text-ink2/70" : "text-paper/65")}>app.suuper.cc{screen.path}</span>
        </div>
        <div className="relative">
          <Image src={screen.src} alt={screen.alt} width={1054} height={634} priority={priority} sizes="(max-width: 1180px) 100vw, 700px" className="block h-auto w-full" />
          {overlay}
        </div>
      </div>
      {caption && (
        <figcaption className={cx("mt-3 text-sm leading-snug", muted(tone))}>
          {screen.caption}. <span className="whitespace-nowrap">{shared.screenshotCaption}</span>
        </figcaption>
      )}
    </figure>
  );
}

/** A sample conversation, optionally followed by the request record it produced. */
export function ExchangeCard({ exchange, tone = "dark" }: { exchange: Exchange; tone?: Tone }) {
  const light = tone === "light";
  return (
    <figure className="m-0">
      <div className={cx("rounded-2xl border p-4 sm:p-5", light ? "border-ink2/12 bg-white" : "border-paper/14 bg-ink")}>
        <div className="flex items-center justify-between gap-3">
          <span className={cx("text-sm font-semibold", light ? "text-ink2" : "text-paper")}>{exchange.channel}</span>
          <SampleTag tone={tone} />
        </div>
        <div className="mt-4 flex flex-col gap-2.5 text-[15px] leading-[1.45]">
          {exchange.lines.map((l, i) => (
            <p
              key={i}
              className={cx(
                "m-0 max-w-[88%] px-3.5 py-2.5",
                l.me
                  ? cx("self-end rounded-[14px_14px_4px_14px]", light ? "bg-ink2 text-paper" : "bg-paper text-ink")
                  : "self-start rounded-[14px_14px_14px_4px] bg-teal text-ink",
              )}
            >
              <span className="sr-only">{l.me ? "Customer: " : "Assistant: "}</span>
              {l.text}
            </p>
          ))}
        </div>
        {exchange.record && (
          <div className={cx("mt-4 rounded-xl border p-4", light ? "border-ink2/12 bg-surface" : "border-paper/12 bg-panel")}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-semibold">{exchange.record.title}</span>
              <span className={cx("rounded-full px-2.5 py-1 text-xs font-semibold", light ? "bg-[#fdf1d8] text-[#7a4f0c]" : "bg-[#3a2f12] text-[#f6cf7a]")}>
                {exchange.record.status}
              </span>
            </div>
            <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-sm">
              {exchange.record.fields.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className={muted(tone)}>{k}</dt>
                  <dd className="m-0">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
      <figcaption className={cx("mt-3 text-sm", muted(tone))}>{exchange.caption}</figcaption>
    </figure>
  );
}

// ---------- Page hero ----------

export function PageHero({ s }: { s: PageHeroSection }) {
  const v = s.visual;
  return (
    <section className="px-3 pt-3 sm:px-4">
      <div className="mx-auto max-w-[1240px] rounded-[24px] bg-forest text-paper">
        <div
          className={cx(
            "mx-auto grid max-w-[1180px] items-center gap-10 px-5 py-12 sm:px-8 md:py-20",
            v && "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14",
          )}
        >
          <div className={cx(!v && "max-w-[46rem]")}>
            {s.eyebrow && <Eyebrow>{s.eyebrow}</Eyebrow>}
            <h1 className="mt-3 text-balance text-[clamp(36px,5.2vw,60px)] leading-[1.04] font-semibold tracking-[-.035em]">{s.title}</h1>
            <p className="mt-5 max-w-[36rem] text-pretty text-[17.5px] leading-[1.6] text-paper/80">{s.body}</p>
            <Buttons ctas={s.ctas} className="mt-8" />
            {s.note && <p className="mt-4 text-[15px] text-paper/72">{s.note}</p>}
          </div>
          {v?.kind === "screen" && <BrowserFrame screen={v.screen} priority />}
          {v?.kind === "exchange" && <ExchangeCard exchange={v.exchange} />}
          {v?.kind === "home" && (
            <div className="grid gap-4">
              <ExchangeCard exchange={v.exchange} />
              <p className="m-0 flex items-center gap-2 text-sm font-semibold text-teal">
                <span aria-hidden>↓</span>
                {v.step}
              </p>
              <BrowserFrame screen={v.screen} priority />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ---------- Simple sections ----------

export function Strip({ s }: { s: StripSection }) {
  return (
    <section aria-label={s.label} className="px-5 py-8 sm:px-6">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-x-8 gap-y-3">
        <span className="text-sm text-paper/72">{s.label}</span>
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {s.items.map((i) => (
            <li key={i} className="rounded-full border border-paper/20 px-4 py-2 text-[15px] font-semibold">
              {i}
            </li>
          ))}
        </ul>
        {s.note && <p className="m-0 text-sm text-paper/72 lg:ml-auto">{s.note}</p>}
      </div>
    </section>
  );
}

const colClass = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" } as const;

export function Features({ s }: { s: FeaturesSection }) {
  const tone = s.tone ?? "dark";
  const cols = s.cols ?? (s.items.length >= 4 ? 4 : s.items.length === 2 ? 2 : 3);
  return (
    <Surface tone={tone} id={s.id}>
      {s.eyebrow && <Eyebrow tone={tone}>{s.eyebrow}</Eyebrow>}
      <H2 className="max-w-[24ch]">{s.title}</H2>
      {s.sub && <p className={cx("mt-4 max-w-[42rem] text-[17px] leading-[1.6]", muted(tone))}>{s.sub}</p>}
      {s.items.length > 0 && (
        <div className={cx("mt-10 grid gap-x-10 gap-y-8", colClass[cols])}>
          {s.items.map((it) => (
            <div key={it.title} className={cx("border-t pt-5", tone === "light" ? "border-ink2/15" : "border-paper/15")}>
              <h3 className="text-[19px] leading-snug font-semibold tracking-[-.01em]">{it.title}</h3>
              <p className={cx("mt-2.5 text-[16.5px] leading-[1.6]", muted(tone))}>{it.body}</p>
              {it.link && (
                <p className="mt-4">
                  <TextLink cta={it.link} tone={tone} />
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </Surface>
  );
}

export function Steps({ s }: { s: StepsSection }) {
  const tone = s.tone ?? "dark";
  return (
    <Surface tone={tone} id={s.id}>
      {s.eyebrow && <Eyebrow tone={tone}>{s.eyebrow}</Eyebrow>}
      <H2 className="max-w-[24ch]">{s.title}</H2>
      {s.sub && <p className={cx("mt-4 max-w-[42rem] text-[17px] leading-[1.6]", muted(tone))}>{s.sub}</p>}
      <ol className={cx("m-0 mt-10 grid list-none gap-x-8 gap-y-8 p-0", s.items.length >= 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3")}>
        {s.items.map((it, i) => (
          <li key={it.title} className="flex gap-4 md:block">
            <span
              aria-hidden
              className={cx("grid size-9 flex-none place-items-center rounded-full text-[15px] font-semibold", tone === "light" ? "bg-ink2 text-paper" : "bg-teal text-ink")}
            >
              {i + 1}
            </span>
            <div className="md:mt-4">
              <h3 className="text-[19px] leading-snug font-semibold">
                <span className="sr-only">Step {i + 1}: </span>
                {it.title}
              </h3>
              <p className={cx("mt-2 text-[16.5px] leading-[1.6]", muted(tone))}>{it.body}</p>
            </div>
          </li>
        ))}
      </ol>
      {s.cta && <Button cta={s.cta} tone={tone} className="mt-10" />}
    </Surface>
  );
}

export function Callout({ s }: { s: CalloutSection }) {
  const tone = s.tone ?? "dark";
  return (
    <Surface tone={tone} id={s.id}>
      <div className="grid items-end gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12">
        <div>
          {s.eyebrow && <Eyebrow tone={tone}>{s.eyebrow}</Eyebrow>}
          <H2 className="mt-2 max-w-[24ch]">{s.title}</H2>
          <p className={cx("mt-4 max-w-[44rem] text-[17px] leading-[1.6]", muted(tone))}>{s.body}</p>
        </div>
        <Buttons ctas={s.ctas} tone={tone} />
      </div>
    </Surface>
  );
}

export function Shot({ s }: { s: ShotSection }) {
  const tone = s.tone ?? "dark";
  return (
    <Surface tone={tone} id={s.id}>
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-14">
        <div className={cx(s.flip && "lg:order-2")}>
          {s.eyebrow && <Eyebrow tone={tone}>{s.eyebrow}</Eyebrow>}
          <H2 className="mt-2">{s.title}</H2>
          <p className={cx("mt-4 text-[17px] leading-[1.6]", muted(tone))}>{s.body}</p>
          {s.points && s.points.length > 0 && (
            <ul className="m-0 mt-6 flex list-none flex-col gap-2.5 p-0">
              {s.points.map((p) => (
                <li key={p} className="flex gap-3 text-[16px] leading-[1.5]">
                  <span aria-hidden className={tone === "light" ? "text-mint-deep" : "text-teal"}>
                    ✓
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          )}
          {s.ctas && <Buttons ctas={s.ctas} tone={tone} className="mt-8" />}
        </div>
        <BrowserFrame screen={s.screen} tone={tone} />
      </div>
    </Surface>
  );
}

export function ProductVideo({ s }: { s: VideoSection }) {
  const tone = s.tone ?? "dark";
  return (
    <Surface tone={tone} id={s.id}>
      <H2>{s.title}</H2>
      {s.sub && <p className={cx("mt-4 max-w-[42rem] text-[17px]", muted(tone))}>{s.sub}</p>}
      <figure className="m-0 mt-8">
        <video className="block aspect-video w-full rounded-xl bg-black" src={s.video.src} poster={s.video.poster} controls playsInline muted preload="none" aria-label={s.video.title} />
        <figcaption className={cx("mt-3 text-sm", muted(tone))}>{s.video.caption}</figcaption>
      </figure>
    </Surface>
  );
}

export function Annotated({ s }: { s: AnnotatedSection }) {
  const tone = s.tone ?? "dark";
  return (
    <Surface tone={tone} id={s.id}>
      {s.eyebrow && <Eyebrow tone={tone}>{s.eyebrow}</Eyebrow>}
      <H2>{s.title}</H2>
      {s.body && <p className={cx("mt-4 max-w-[42rem] text-[17px]", muted(tone))}>{s.body}</p>}
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,.9fr)]">
        <BrowserFrame
          screen={s.screen}
          tone={tone}
          overlay={s.callouts.map((c, i) => (
            <span
              key={c.title}
              aria-hidden
              className="absolute grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink2 text-[13px] font-bold text-paper shadow-[0_0_0_4px_rgba(0,194,168,.6)] sm:size-8 sm:text-sm"
              style={{ left: `${c.x}%`, top: `${c.y}%` }}
            >
              {i + 1}
            </span>
          ))}
        />
        <ol className="m-0 flex list-none flex-col gap-6 p-0">
          {s.callouts.map((c, i) => (
            <li key={c.title} className="flex gap-4">
              <span aria-hidden className="grid size-8 flex-none place-items-center rounded-full bg-ink2 text-sm font-bold text-paper">
                {i + 1}
              </span>
              <div>
                <h3 className="text-[18px] font-semibold">{c.title}</h3>
                <p className={cx("mt-1.5 text-[16px] leading-[1.55]", muted(tone))}>{c.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Surface>
  );
}

const statusStyle = {
  Available: { light: "bg-[#e3f4ee] text-[#0a5a4d]", dark: "bg-teal/15 text-teal", icon: "✓" },
  "In development": { light: "bg-[#fdf1d8] text-[#7a4f0c]", dark: "bg-[#3a2f12] text-[#f6cf7a]", icon: "◐" },
  Planned: { light: "bg-ink2/8 text-ink2", dark: "bg-paper/10 text-paper", icon: "○" },
} as const;

export function StatusBadge({ status, tone = "dark" }: { status: keyof typeof statusStyle; tone?: Tone }) {
  const st = statusStyle[status];
  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap", st[tone])}>
      <span aria-hidden>{st.icon}</span>
      {status}
    </span>
  );
}

export function AvailabilityTable({ s }: { s: AvailabilitySection }) {
  const tone = s.tone ?? "dark";
  return (
    <Surface tone={tone} id={s.id}>
      <H2>{s.title}</H2>
      {s.sub && <p className={cx("mt-4 max-w-[46rem] text-[17px] leading-[1.6]", muted(tone))}>{s.sub}</p>}
      <table className="mt-10 w-full border-collapse text-left text-[16px]">
        <thead>
          <tr className={cx("border-b text-sm", tone === "light" ? "border-ink2/20" : "border-paper/20", muted(tone))}>
            <th scope="col" className="py-3 pr-4 font-semibold">Capability</th>
            <th scope="col" className="py-3 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody>
          {s.rows.map(([cap, status]) => (
            <tr key={cap} className={cx("border-b", tone === "light" ? "border-ink2/10" : "border-paper/10")}>
              <td className="py-3.5 pr-4 align-top">{cap}</td>
              <td className="py-3.5 align-top">
                <StatusBadge status={status} tone={tone} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Surface>
  );
}

export function Faq({ s }: { s: FaqSection }) {
  const tone = s.tone ?? "dark";
  return (
    <Surface tone={tone} id={s.id ?? "faq"}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)] lg:gap-14">
        <H2>{s.title}</H2>
        <div className={cx("border-t", tone === "light" ? "border-ink2/15" : "border-paper/15")}>
          {s.items.map(([q, a]) => (
            <details key={q} className={cx("group border-b", tone === "light" ? "border-ink2/15" : "border-paper/15")}>
              <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-[17.5px] font-semibold [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden className={cx("ml-auto text-xl transition-transform group-open:rotate-45", tone === "light" ? "text-mint-deep" : "text-teal")}>
                  +
                </span>
              </summary>
              <p className={cx("m-0 pb-5 text-[16.5px] leading-[1.6]", muted(tone))}>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </Surface>
  );
}

export function CtaBand({ s }: { s: CtaSection }) {
  return (
    <section className="px-3 py-3 sm:px-4">
      <div className="mx-auto max-w-[1240px] rounded-[24px] bg-forest px-5 py-14 text-paper sm:px-8 md:py-20">
        <div className="mx-auto max-w-[1180px]">
          <H2 className="max-w-[22ch]">{s.title}</H2>
          {s.body && <p className="mt-4 max-w-[40rem] text-[17px] leading-[1.6] text-paper/80">{s.body}</p>}
          <Buttons ctas={s.ctas} className="mt-8" />
        </div>
      </div>
    </section>
  );
}

// ---------- Guides ----------

export function GuidesIndex({ s }: { s: GuidesSection }) {
  return (
    <Surface tone="light" id={s.id}>
      <H2>{s.title}</H2>
      <ol className="m-0 mt-8 list-none p-0">
        {s.items.map((g) => (
          <li key={g.href} className="grid gap-2 border-t border-ink2/15 py-6 md:grid-cols-[10rem_minmax(0,1fr)_12rem] md:gap-8">
            <span className="text-sm font-semibold text-mint-deep">{g.subject}</span>
            <div>
              <h3 className="text-[20px] leading-snug font-semibold">
                <Link href={g.href} className="underline decoration-ink2/25 underline-offset-4 hover:decoration-ink2">
                  {g.title}
                </Link>
              </h3>
              <p className="mt-2 text-[16.5px] leading-[1.55] text-ink2/75">{g.summary}</p>
            </div>
            <p className="m-0 text-sm text-ink2/75 md:text-right">
              {g.read}
              <br className="hidden md:block" />
              <span className="md:hidden"> · </span>
              Checked {g.checked}
            </p>
          </li>
        ))}
      </ol>
    </Surface>
  );
}

const slug = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function Article({ s }: { s: ArticleSection }) {
  return (
    <div className="surface-light bg-surface text-ink2">
      <article className="mx-auto max-w-[1180px] px-5 pt-10 pb-16 sm:px-6 md:pt-14">
        <nav aria-label="Breadcrumb" className="text-sm">
          <Link href="/resources" className="font-semibold text-mint-deep underline underline-offset-4">
            Guides
          </Link>
          <span aria-hidden className="mx-2 text-ink2/50">/</span>
          <span className="text-ink2/75">{s.subject}</span>
        </nav>
        <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_16rem]">
          <div className="max-w-[44rem]">
            <h1 className="text-balance text-[clamp(34px,4.6vw,52px)] leading-[1.08] font-semibold tracking-[-.03em]">{s.title}</h1>
            <p className="mt-4 text-sm text-ink2/75">
              {s.read} · Checked {s.checked}
            </p>
            {s.lead.map((p) => (
              <p key={p} className="mt-6 text-[19px] leading-[1.65]">
                {p}
              </p>
            ))}
            {s.figure && (
              <div className="mt-10">
                <BrowserFrame screen={s.figure} tone="light" />
              </div>
            )}
            {s.blocks.map((b) => (
              <section key={b.h} id={slug(b.h)} className="mt-12">
                <h2 className="text-[26px] leading-tight font-semibold tracking-[-.015em]">{b.h}</h2>
                {b.p?.map((p) => (
                  <p key={p} className="mt-4 text-[17.5px] leading-[1.7]">
                    {p}
                  </p>
                ))}
                {b.table && (
                  <div className="mt-5 overflow-x-auto">
                    <table className="w-full min-w-[30rem] border-collapse text-left text-[16px]">
                      <thead>
                        <tr className="border-b-2 border-ink2/25">
                          {b.table.head.map((h) => (
                            <th key={h} scope="col" className="py-3 pr-4 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {b.table.rows.map((r) => (
                          <tr key={r[0]} className="border-b border-ink2/12">
                            {r.map((c, i) => (
                              <td key={i} className={cx("py-3 pr-4 align-top leading-[1.5]", i === 0 && "font-medium")}>
                                {c}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {b.example && (
                  <div className="mt-6 max-w-[34rem]">
                    <ExchangeCard exchange={b.example} tone="light" />
                  </div>
                )}
              </section>
            ))}
            <div className="mt-14 rounded-2xl bg-forest p-7 text-paper">
              <p className="m-0 text-[20px] font-semibold">{s.cta.text}</p>
              <Button cta={s.cta} className="mt-5" />
            </div>
          </div>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <nav aria-label="Contents" className="border-t border-ink2/15 pt-5">
              <p className="m-0 text-sm font-semibold">Contents</p>
              <ol className="m-0 mt-3 flex list-none flex-col gap-2 p-0 text-[15px]">
                {s.blocks.map((b) => (
                  <li key={b.h}>
                    <a href={"#" + slug(b.h)} className="text-ink2/80 underline decoration-ink2/20 underline-offset-4 hover:text-ink2">
                      {b.h}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <nav aria-label="Related guides" className="mt-10 border-t border-ink2/15 pt-5">
              <p className="m-0 text-sm font-semibold">Related guides</p>
              <ul className="m-0 mt-3 flex list-none flex-col gap-3 p-0 text-[15px]">
                {s.related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="font-medium text-mint-deep underline underline-offset-4">
                      {r.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </article>
    </div>
  );
}

export function Legal({ s, path }: { s: LegalSection; path: string }) {
  return (
    <div className="surface-light bg-surface text-ink2">
      <section className="mx-auto max-w-[46rem] px-5 pt-12 pb-20 sm:px-6">
        <nav className="flex flex-wrap gap-2" aria-label="Legal pages">
          {legalLinks.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={href === path ? "page" : undefined}
              className={cx("rounded-full border px-4 py-2 text-sm font-semibold", href === path ? "border-ink2 bg-ink2 text-paper" : "border-ink2/25")}
            >
              {label}
            </Link>
          ))}
        </nav>
        <h1 className="mt-10 text-[clamp(34px,4.6vw,48px)] leading-tight font-semibold tracking-[-.03em]">{s.title}</h1>
        <p className="mt-3 text-sm text-ink2/75">Last updated {s.updated}</p>
        {s.sections.map((sec) => (
          <section key={sec.h} className="mt-10">
            <h2 className="text-[21px] font-semibold">{sec.h}</h2>
            <p className="mt-3 text-[17px] leading-[1.7]">{sec.p}</p>
          </section>
        ))}
        <p className="mt-12 border-t border-ink2/15 pt-6 text-[16px]">
          Questions about this page?{" "}
          <Link href="/contact?reason=data" className="font-semibold text-mint-deep underline underline-offset-4">
            Contact us
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
