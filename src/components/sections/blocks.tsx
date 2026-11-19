// Section components in the original Suuper design language: dark ink grounds with alternating
// plain/dotted bands, numbered kicker pills, serif-italic title accents, rounded tiles and the
// teal dotted closing band.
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
  OHeroSection,
  Screen,
  ShotSection,
  StepsSection,
  VideoSection,
} from "@/content/types";
import { AccentTitle, ArrowLink, CtaLink, CtaRow, cx, NumPill, SampleTag, SectionHeader, splitTitle } from "@/components/ui";
import { HeroBackdrop } from "./Hero";

export type Band = "band-plain" | "band-dotted";

export function Wrap({ band, children, width = "max-w-[1240px]", id }: { band: Band; children: React.ReactNode; width?: string; id?: string }) {
  return (
    <section id={id} className={band}>
      <div className={cx("mx-auto px-6 py-20", width)}>{children}</div>
    </section>
  );
}

const pad2 = (i: number) => (i < 9 ? "0" : "") + (i + 1);

/** A product screenshot in the browser frame, shown whole, with its caption. */
export function BrowserFrame({ screen, priority = false, overlay, caption = true }: { screen: Screen; priority?: boolean; overlay?: React.ReactNode; caption?: boolean }) {
  return (
    <figure className="m-0">
      <div className="overflow-hidden rounded-2xl border border-paper/12 bg-[#101514] shadow-[0_12px_32px_rgba(0,0,0,.35)]">
        <div className="flex items-center gap-2 border-b border-paper/10 px-3.5 py-2.5">
          <span aria-hidden className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-paper/20" />
            <span className="size-2.5 rounded-full bg-paper/20" />
            <span className="size-2.5 rounded-full bg-paper/20" />
          </span>
          <span className="ml-2 min-w-0 truncate rounded-full bg-paper/6 px-3 py-1 font-mono text-[11px] text-paper/60">app.suuper.cc{screen.path}</span>
        </div>
        <div
          className={cx("relative", screen.mobileScroll && "max-sm:overflow-x-auto")}
          {...(screen.mobileScroll ? { tabIndex: 0, role: "region", "aria-label": screen.label + " (scrolls sideways)" } : {})}
        >
          {screen.mobile ? (
            <picture>
              <source media="(max-width: 639px)" srcSet={screen.mobile.src} width={screen.mobile.w} height={screen.mobile.h} />
              <img src={screen.src} alt={screen.alt} width={screen.w} height={screen.h} loading={priority ? "eager" : "lazy"} decoding="async" className="block h-auto w-full bg-white" />
            </picture>
          ) : (
            <Image
              src={screen.src}
              alt={screen.alt}
              width={screen.w ?? 1054}
              height={screen.h ?? 634}
              priority={priority}
              sizes="(max-width: 900px) 100vw, 900px"
              className={cx("block h-auto w-full bg-white", screen.mobileScroll && "max-sm:w-(--natural-w) max-sm:max-w-none")}
              style={screen.mobileScroll ? ({ "--natural-w": `${screen.w}px` } as React.CSSProperties) : undefined}
            />
          )}
          {overlay}
        </div>
      </div>
      {caption && (
        <figcaption className="mt-3 text-center font-mono text-[11px] leading-relaxed tracking-[.1em] text-paper/55">
          {screen.mobileScroll && <span className="sm:hidden">SWIPE TO SEE MORE · </span>}
          {screen.caption.toUpperCase()} · {shared.screenshotCaption.replace(/\.$/, "").toUpperCase()}
        </figcaption>
      )}
    </figure>
  );
}

/** A sample conversation in the original mock-chat card, with the request record it produced. */
export function ExchangeCard({ exchange }: { exchange: Exchange }) {
  return (
    <figure className="m-0 w-full rounded-3xl border border-paper/12 bg-ink p-[22px] text-left text-paper shadow-[0_34px_70px_rgba(0,0,0,.5)]">
      <div className="flex items-center gap-2.5 border-b border-paper/12 pb-3.5">
        <span className="size-[9px] rounded-full bg-teal" />
        <span className="font-mono text-[11px] tracking-[.14em] text-teal">{exchange.channel.toUpperCase()}</span>
        <span className="ml-auto">
          <SampleTag />
        </span>
      </div>
      <div className="mt-4 flex flex-col gap-2.5 text-[14.5px] leading-[1.45]">
        {exchange.lines.map((l, i) => (
          <p
            key={i}
            className={cx(
              "m-0 px-3.5 py-[11px]",
              l.me ? "max-w-[84%] self-end rounded-[16px_16px_5px_16px] bg-paper text-ink" : "max-w-[88%] self-start rounded-[16px_16px_16px_5px] bg-teal text-ink",
            )}
          >
            <span className="sr-only">{l.me ? "Customer: " : "Assistant: "}</span>
            {l.text}
          </p>
        ))}
      </div>
      {exchange.record && (
        <div className="mt-4 rounded-2xl border border-paper/12 bg-panel p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] tracking-[.12em] text-paper/70">{exchange.record.title.toUpperCase()}</span>
            <span className="rounded-full bg-peach px-2.5 py-1 font-mono text-[10px] font-bold tracking-[.08em] text-ink">{exchange.record.status.toUpperCase()}</span>
          </div>
          <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-[13.5px]">
            {exchange.record.fields.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-paper/60">{k}</dt>
                <dd className="m-0">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      <figcaption className="mt-3.5 font-mono text-[10.5px] tracking-[.1em] text-paper/50">{exchange.caption.toUpperCase()}</figcaption>
    </figure>
  );
}

// ---------- Homepage hero (the original banner) ----------

export function OHero({ s }: { s: OHeroSection }) {
  return (
    <section className="p-4">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] border border-paper/8 bg-ink">
        <HeroBackdrop focus="70% 30%" />
        <div className="relative flex flex-col gap-8 px-[clamp(20px,3.4vw,48px)] pt-[clamp(28px,4vw,48px)] pb-8">
          <div className="flex flex-wrap items-center justify-between gap-10">
            <div className="min-w-0 flex-[1_1_400px]">
              <Link href="/agencies" className="inline-flex animate-[pop_.6s_both] flex-wrap items-center gap-3 rounded-full border border-paper/14 bg-paper/4 py-1.5 pr-1.5 pl-4">
                <span className="text-[13px] text-paper/82">{s.badge}</span>
                <span className="rounded-full bg-teal px-3 py-1.5 text-xs font-semibold text-ink">Agency pilot →</span>
              </Link>
              <div className="mt-7 max-w-[560px] animate-[pop_.7s_.1s_both]">
                <h1 className="m-0 text-balance font-display text-[clamp(32px,3.6vw,48px)] leading-[1.04] font-medium tracking-[-.03em]">
                  {s.title}
                  <span className="text-gradient">{s.accent}</span>
                </h1>
                <p className="mt-3.5 text-pretty text-[15.5px] leading-[1.55] text-paper/70">{s.body}</p>
                <div className="mt-5 flex flex-wrap gap-[22px] font-mono text-xs tracking-[.12em]">
                  {s.links.map((l, i) => (
                    <Link key={l.label} href={l.href} className={cx("border-b pb-1", i === 0 ? "border-teal text-paper" : "border-paper/25 text-paper/65")}>
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <div aria-hidden className="mt-9 animate-[pop_.8s_.15s_both] whitespace-nowrap font-display text-[clamp(80px,13vw,190px)] leading-[.9] font-bold tracking-[-.07em]">
                  <span>suup</span>
                  <span className="bg-[linear-gradient(90deg,var(--color-paper)_30%,rgb(247_246_242/.35))] bg-clip-text text-transparent blur-[1.5px] [text-shadow:.08em_0_.1em_rgb(247_246_242/.45),.2em_0_.18em_rgb(247_246_242/.2)]">er</span>
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3.5">
                  {s.ctas.map((c, i) => (
                    <Link
                      key={c.label}
                      href={c.href}
                      className={cx(
                        "rounded-full text-[15px] font-semibold",
                        i === 0
                          ? "animate-pulse-ring bg-teal px-[26px] py-[15px] text-ink hover:opacity-88"
                          : "border border-paper/25 px-6 py-3.5 text-paper hover:border-teal",
                      )}
                    >
                      {c.label}
                    </Link>
                  ))}
                  <span className="whitespace-pre-line font-mono text-[10.5px] leading-normal tracking-[.12em] text-paper/55">{s.tagline}</span>
                </div>
                {s.note && <p className="mt-4 text-[14px] text-paper/65">{s.note}</p>}
              </div>
            </div>
            <Phone phone={s.phone} />
          </div>
          <div className="flex flex-wrap items-center gap-x-[26px] gap-y-2.5 border-t border-paper/10 pt-[22px] font-mono text-[11px] tracking-[.12em] text-paper/55">
            <span>ONE AI, EVERY CHANNEL</span>
            {s.channels.map((c) => (
              <span key={c.label} className="inline-flex items-center gap-2 text-paper/80">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/logos/${c.icon}.svg`} alt="" width={15} height={15} className="opacity-80" />
                {c.label}
              </span>
            ))}
            {s.qualifier && <span className="text-paper/55 normal-case tracking-normal lg:ml-auto">{s.qualifier}</span>}
          </div>
        </div>
      </div>
    </section>
  );
}

function Phone({ phone }: { phone: OHeroSection["phone"] }) {
  return (
    <figure className="m-0 mx-auto flex-none">
      <div className="animate-float" role="img" aria-label={`Sample ${phone.channel.toLowerCase()} conversation: ${phone.lines.map((l) => (l.me ? "Customer: " : "Assistant: ") + l.text).join(" ")}`}>
        <div className="box-border h-[460px] w-[228px] rotate-2 rounded-[42px] sm:h-[532px] sm:w-[262px] sm:rotate-3 sm:rounded-[46px] bg-[linear-gradient(160deg,#3a423e,#121614_40%,#2a302d)] p-2.5 shadow-[0_40px_90px_rgba(0,0,0,.6),inset_0_0_0_1px_rgb(247_246_242/.12)]">
          <div className="relative flex size-full flex-col overflow-hidden rounded-[33px] bg-[#0b0f0d] sm:rounded-[37px]">
            <span className="absolute top-[9px] left-1/2 h-6 w-[84px] -translate-x-1/2 rounded-full bg-black" />
            <div className="flex justify-between px-[22px] pt-3 text-[11px] font-semibold">
              <span>9:41</span>
              <span className="tracking-[2px]">▮▮▮</span>
            </div>
            <div className="flex items-center gap-2.5 border-b border-paper/8 px-3.5 pt-[18px] pb-3">
              <span aria-hidden className="grid size-8 place-items-center rounded-full bg-teal/20 text-[11px] font-bold text-teal">
                {phone.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-semibold">{phone.name}</span>
                <span className="block text-[10.5px] text-teal">{phone.status}</span>
              </span>
              <span className="font-mono text-[9px] tracking-[.1em] text-paper/50">{phone.channel}</span>
            </div>
            <div className="flex flex-1 flex-col gap-2 bg-[radial-gradient(rgb(247_246_242/.05)_1px,transparent_1px)] bg-size-[14px_14px] px-3 py-3.5 text-xs leading-[1.4]">
              <span className="self-center font-mono text-[9px] tracking-[.1em] text-paper/50">{phone.time}</span>
              {phone.lines.map((l, i) => (
                <span
                  key={i}
                  className={cx(
                    "px-[11px] py-2",
                    l.me && "max-w-[80%] self-end rounded-[14px_14px_4px_14px] bg-paper text-ink",
                    !l.me && !l.check && "max-w-[84%] self-start rounded-[14px_14px_14px_4px] bg-[#1c2320]",
                    l.check && "max-w-[86%] self-start rounded-[14px_14px_14px_4px] bg-teal py-2.5 text-ink",
                  )}
                  style={{ animation: `pop .5s ${0.6 + i * 0.6}s both` }}
                >
                  {l.check && <span className="block font-bold">{l.check}</span>}
                  {l.text}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2 px-3 pt-2.5 pb-4">
              <span className="flex-1 rounded-full bg-[#1c2320] px-3 py-[9px] text-[11px] text-paper/45">Message</span>
              <span className="grid size-[30px] place-items-center rounded-full bg-teal text-[13px] text-ink">➤</span>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-5 text-center font-mono text-[10px] tracking-[.12em] text-paper/50">SAMPLE CONVERSATION · NOT A REAL CUSTOMER</figcaption>
    </figure>
  );
}

// ---------- Sections ----------

const cardTones = [
  "bg-paper text-ink",
  "bg-card text-paper border border-paper/8",
  "bg-teal text-ink",
  "bg-card text-paper border border-paper/8",
  "bg-peach text-ink",
  "bg-card text-paper border border-paper/8",
];

export function Features({ s, band, num, kicker }: { s: FeaturesSection; band: Band; num: string; kicker: string }) {
  return (
    <Wrap band={band} id={s.id}>
      <SectionHeader num={num} kicker={kicker} title={s.title} sub={s.sub} />
      <div className="mt-[52px] flex flex-wrap gap-3">
        {s.items.map((c, i) => (
          <div
            key={c.title}
            className={cx(
              "reveal-rise box-border flex min-h-[200px] min-w-0 flex-col gap-3 rounded-[22px] p-6 transition-transform duration-250 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(0,0,0,.35)]",
              cardTones[i % cardTones.length],
            )}
            style={{ flex: `1 1 ${s.items.length >= 4 ? 230 : 280}px` }}
          >
            <span className="box-border grid h-[34px] min-w-[34px] place-items-center self-start rounded-[10px] border border-current px-2 font-mono text-[10.5px] opacity-75">
              {pad2(i)}
            </span>
            <h3 className="mt-1.5 font-display text-[19px] leading-tight font-semibold">{c.title}</h3>
            <p className="text-[15px] leading-[1.55] opacity-80">{c.body}</p>
            {c.link && <ArrowLink cta={c.link} className="mt-auto" />}
          </div>
        ))}
      </div>
    </Wrap>
  );
}

export function Steps({ s, band, num, kicker }: { s: StepsSection; band: Band; num: string; kicker: string }) {
  return (
    <Wrap band={band} id={s.id}>
      <SectionHeader num={num} kicker={kicker} title={s.title} sub={s.sub} />
      <div className="relative mt-[52px]">
        <div aria-hidden className="reveal-flow absolute inset-x-0 top-1/2 h-px bg-teal opacity-50" />
        <ol aria-hidden className="relative m-0 flex list-none flex-wrap justify-center gap-2.5 p-0">
          {s.items.map((it, i) => (
            <li key={it.title} className="reveal-pop flex items-center gap-2.5 rounded-full border border-paper/16 bg-ink py-2.5 pr-[18px] pl-2.5">
              <span className="grid size-7 place-items-center rounded-full bg-teal font-mono text-[10.5px] font-bold text-ink">{pad2(i)}</span>
              <span className="whitespace-nowrap text-[14.5px] font-medium">{it.title}</span>
            </li>
          ))}
        </ol>
      </div>
      <ol className="m-0 mt-10 flex list-none flex-wrap gap-3 p-0">
        {s.items.map((it, i) => (
          <li key={it.title} className="card min-w-0 flex-[1_1_230px] px-6 py-[26px]">
            <span className="font-mono text-xs text-teal">{pad2(i)}</span>
            <h3 className="mt-3 mb-2 font-display text-lg font-semibold">{it.title}</h3>
            <p className="text-[15px] leading-[1.55] text-paper/70">{it.body}</p>
          </li>
        ))}
      </ol>
      {s.cta && (
        <div className="mt-10 text-center">
          <CtaLink cta={s.cta} className="px-7 py-[15px]" />
        </div>
      )}
    </Wrap>
  );
}

export function Callout({ s, band, num }: { s: CalloutSection; band: Band; num: string }) {
  return (
    <Wrap band={band} id={s.id}>
      <SectionHeader num={s.eyebrow ? num : undefined} kicker={s.eyebrow?.toUpperCase() ?? ""} title={s.title} sub={s.body} />
      <CtaRow ctas={s.ctas} className="mt-8 justify-center [&>a]:px-7 [&>a]:py-[15px]" />
    </Wrap>
  );
}

export function Shot({ s, band, num, kicker }: { s: ShotSection; band: Band; num: string; kicker: string }) {
  return (
    <Wrap band={band} id={s.id}>
      <div className={cx("flex flex-wrap items-center gap-x-12 gap-y-8", s.flip && "flex-row-reverse")}>
        <div className="min-w-0 flex-[1_1_340px]">
          <NumPill num={num}>{kicker}</NumPill>
          <h2 className="mt-4 text-balance font-display text-[clamp(28px,3.6vw,46px)] leading-none font-semibold tracking-[-.045em]">
            <AccentTitle title={s.title} />
          </h2>
          <p className="mt-[18px] max-w-[32em] text-[16.5px] leading-relaxed text-paper/72">{s.body}</p>
          {s.points && s.points.length > 0 && (
            <ul className="mt-[22px] flex flex-col gap-2.5">
              {s.points.map((p) => (
                <li key={p} className="flex gap-2.5 text-[15px] leading-[1.45] text-paper/85">
                  <span aria-hidden className="text-teal">✓</span>
                  {p}
                </li>
              ))}
            </ul>
          )}
          {s.ctas && <CtaRow ctas={s.ctas} className="mt-[30px] [&>a]:px-7 [&>a]:py-[15px]" />}
        </div>
        <div className="min-w-0 flex-[1.4_1_480px]">
          <BrowserFrame screen={s.screen} />
        </div>
      </div>
    </Wrap>
  );
}

export function ProductVideo({ s, band, num }: { s: VideoSection; band: Band; num: string }) {
  return (
    <Wrap band={band} id={s.id}>
      <SectionHeader num={num} kicker="WATCH" title={s.title} sub={s.sub} />
      <figure className="mx-auto mt-9 max-w-[960px]">
        <div className="overflow-hidden rounded-2xl border border-paper/12 bg-black shadow-[0_30px_80px_rgba(0,0,0,.45)]">
          <video className="block aspect-video h-auto w-full" src={s.video.src} poster={s.video.poster} controls playsInline muted preload="none" aria-label={s.video.title} />
        </div>
        <figcaption className="mt-3 text-center font-mono text-[11px] tracking-[.1em] text-paper/55">{s.video.caption.toUpperCase()}</figcaption>
      </figure>
    </Wrap>
  );
}

export function Annotated({ s, band, num, kicker }: { s: AnnotatedSection; band: Band; num: string; kicker: string }) {
  return (
    <Wrap band={band} id={s.id}>
      <SectionHeader num={num} kicker={kicker} title={s.title} sub={s.body} />
      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,.9fr)]">
        <BrowserFrame
          screen={s.screen}
          overlay={s.callouts.map((c, i) => (
            <span
              key={c.title}
              aria-hidden
              className="absolute grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-teal font-mono text-[12px] font-bold text-ink shadow-[0_0_0_4px_rgba(14,18,16,.7)] sm:size-8"
              style={{ left: `${c.x}%`, top: `${c.y}%` }}
            >
              {pad2(i)}
            </span>
          ))}
        />
        <ol className="m-0 flex list-none flex-col gap-3 p-0">
          {s.callouts.map((c, i) => (
            <li key={c.title} className="card px-6 py-5">
              <span className="font-mono text-xs text-teal">{pad2(i)}</span>
              <h3 className="mt-2 font-display text-lg font-semibold">{c.title}</h3>
              <p className="mt-1.5 text-[15px] leading-[1.55] text-paper/70">{c.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </Wrap>
  );
}

const statusTone = {
  Available: "bg-teal text-ink",
  "In development": "bg-peach text-ink",
  Planned: "border border-paper/30 text-paper",
} as const;

export function StatusBadge({ status }: { status: keyof typeof statusTone }) {
  return <span className={cx("inline-block rounded-full px-2.5 py-1 font-mono text-[10.5px] font-bold tracking-[.08em] whitespace-nowrap", statusTone[status])}>{status.toUpperCase()}</span>;
}

export function AvailabilityTable({ s, band, num }: { s: AvailabilitySection; band: Band; num: string }) {
  const cols = "grid grid-cols-[minmax(0,1fr)_auto]";
  return (
    <Wrap band={band} width="max-w-[1000px]" id={s.id}>
      <SectionHeader num={num} kicker={s.eyebrow?.toUpperCase() ?? "WHAT'S READY, WHAT'S COMING"} title={s.title} sub={s.sub} />
      <table className="mt-12 w-full overflow-hidden rounded-3xl border border-paper/10 bg-ink text-left">
        <thead>
          <tr className={cx(cols, "border-b border-paper/10 px-[26px] py-3.5 font-mono text-[11px] tracking-[.14em] text-paper/55")}>
            <th scope="col" className="font-normal">CAPABILITY</th>
            <th scope="col" className="font-normal">STATUS</th>
          </tr>
        </thead>
        <tbody>
          {s.rows.map(([cap, status], i) => (
            <tr key={cap} className={cx(cols, "items-center gap-4 border-b border-paper/7 px-[26px] py-[16px] last:border-0 hover:bg-panel")}>
              <td className="flex items-center gap-2.5 text-[16px] font-medium">
                <span className="font-mono text-[11px] text-teal">{pad2(i)}</span>
                {cap}
              </td>
              <td>
                <StatusBadge status={status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Wrap>
  );
}

export function Faq({ s, band }: { s: FaqSection; band: Band }) {
  return (
    <Wrap band={band} width="max-w-[860px]" id={s.id ?? "faq"}>
      <h2 className="mb-10 text-center font-display text-[clamp(30px,4.4vw,54px)] leading-none font-semibold tracking-[-.045em]">
        <AccentTitle title={s.title} />
      </h2>
      <div className="border-t border-paper/12">
        {s.items.map(([q, a], i) => (
          <details key={q} open={i === 0} className="group border-b border-paper/12">
            <summary className="flex cursor-pointer list-none items-center gap-4 px-1 py-[22px] font-display text-[17px] font-medium [&::-webkit-details-marker]:hidden">
              {q}
              <span aria-hidden className="ml-auto text-xl text-teal group-open:hidden">+</span>
              <span aria-hidden className="ml-auto hidden text-xl text-teal group-open:inline">−</span>
            </summary>
            <p className="m-0 px-1 pb-[22px] text-[15.5px] leading-relaxed text-paper/70">{a}</p>
          </details>
        ))}
      </div>
    </Wrap>
  );
}

const ctaTiles: { label: string; pos: string; rot: number }[] = [
  { label: "WEB", pos: "top-[14%] left-[6%]", rot: -10 },
  { label: "WA", pos: "top-[58%] left-[3%]", rot: 8 },
  { label: "TG", pos: "bottom-[10%] left-[15%]", rot: -4 },
  { label: "AGT", pos: "top-[12%] right-[7%]", rot: 10 },
  { label: "APP", pos: "top-[54%] right-[3%]", rot: -8 },
  { label: "INBOX", pos: "bottom-[12%] right-[14%]", rot: 5 },
];

/** The original teal dotted closing band. */
export function CtaBand({ s }: { s: CtaSection }) {
  const [a, b] = splitTitle(s.title);
  return (
    <section className="p-4">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] text-center text-ink teal-dots">
        {ctaTiles.map((t) => (
          <span
            key={t.label}
            aria-hidden
            className={cx("absolute hidden size-14 place-items-center rounded-2xl bg-ink font-mono text-[10px] text-teal shadow-[0_18px_36px_rgba(14,18,16,.3)] md:grid", t.pos)}
            style={{ transform: `rotate(${t.rot}deg)` }}
          >
            {t.label}
          </span>
        ))}
        <div className="relative px-6 py-24 md:py-28">
          <h2 className="mx-auto max-w-[12em] text-balance font-display text-[clamp(34px,5.6vw,76px)] leading-[.95] font-semibold tracking-[-.05em]">
            {a}
            <span className="relative inline-block pr-[.08em] font-serif font-normal italic tracking-[-.01em]">
              {b}
              <svg aria-hidden viewBox="0 0 200 24" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-[.16em] left-[2%] h-[.22em] w-[96%] overflow-visible">
                <path d="M4 16 C 50 6, 120 5, 196 11 M34 21 C 84 14, 140 14, 172 18" fill="none" stroke="var(--color-ink)" strokeWidth="3.5" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          {s.body && <p className="mx-auto mt-[22px] max-w-[30em] text-lg leading-normal text-ink/85">{s.body}</p>}
          <CtaRow ctas={s.ctas} tone="teal" className="mt-8 justify-center [&>a]:px-[30px] [&>a]:py-4" />
        </div>
      </div>
    </section>
  );
}

// ---------- Guides ----------

export function GuidesIndex({ s, band, num }: { s: GuidesSection; band: Band; num: string }) {
  return (
    <Wrap band={band} id={s.id}>
      <SectionHeader num={num} kicker="GUIDES" title={s.title} />
      <ol className="m-0 mt-[52px] grid list-none gap-3 p-0 md:grid-cols-2 lg:grid-cols-3">
        {s.items.map((g) => (
          <li key={g.href}>
            <Link href={g.href} className="card flex h-full flex-col gap-3 p-6 hover:border-teal">
              <span className="font-mono text-[11px] tracking-[.14em] text-teal">{g.subject.toUpperCase()}</span>
              <h3 className="font-display text-[20px] leading-tight font-semibold">{g.title}</h3>
              <p className="text-[15px] leading-[1.55] text-paper/70">{g.summary}</p>
              <span className="mt-auto pt-2 font-mono text-[10.5px] tracking-[.1em] text-paper/55">
                {g.read.toUpperCase()} · CHECKED {g.checked.toUpperCase()}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </Wrap>
  );
}

const slug = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function Article({ s }: { s: ArticleSection }) {
  return (
    <article className="mx-auto max-w-[1100px] px-6 pt-16 pb-12">
      <Link href="/resources" className="font-mono text-[11.5px] tracking-[.12em] text-paper/60">
        ← ALL GUIDES
      </Link>
      <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="max-w-[732px]">
          <p className="font-mono text-[11.5px] tracking-[.14em] text-teal">
            {s.subject.toUpperCase()} · {s.read.toUpperCase()} · CHECKED {s.checked.toUpperCase()}
          </p>
          <h1 className="mt-3.5 text-balance font-display text-[clamp(34px,5vw,60px)] leading-[.98] font-bold tracking-[-.045em]">{s.title}</h1>
          {s.lead.map((p) => (
            <p key={p} className="mt-[22px] text-pretty text-xl leading-[1.55] text-paper/75">
              {p}
            </p>
          ))}
          {s.figure && (
            <div className="mt-9">
              <BrowserFrame screen={s.figure} />
            </div>
          )}
          <div className="mt-5 flex flex-col">
            {s.blocks.map((b) => (
              <section key={b.h} id={slug(b.h)} className="grid grid-cols-[34px_minmax(0,1fr)] gap-4 border-b border-paper/8 py-[26px]">
                <span className="mt-3 size-[9px] rounded-full bg-teal" />
                <div className="min-w-0">
                  <h2 className="font-display text-2xl font-semibold tracking-[-.02em]">{b.h}</h2>
                  {b.p?.map((p) => (
                    <p key={p} className="mt-2.5 text-[16.5px] leading-[1.7] text-paper/75">
                      {p}
                    </p>
                  ))}
                  {b.list && (
                    <ul className="mt-3 flex flex-col gap-2.5">
                      {b.list.map((li) => (
                        <li key={li} className="flex gap-3 text-[16.5px] leading-[1.6] text-paper/80">
                          <span aria-hidden className="mt-[.55em] size-1.5 flex-none rounded-full bg-teal" />
                          {li}
                        </li>
                      ))}
                    </ul>
                  )}
                  {b.figure && (
                    <div className="mt-5" style={{ maxWidth: b.figure.w }}>
                      <BrowserFrame screen={b.figure} />
                    </div>
                  )}
                  {b.links && (
                    <ul className="mt-4 flex flex-col gap-2">
                      {b.links.map((l) => (
                        <li key={l.href}>
                          <a href={l.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal underline underline-offset-4">
                            {l.label} <span aria-hidden>↗</span>
                            <span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                  {b.table && (
                    <div className="mt-4 overflow-x-auto rounded-2xl border border-paper/10">
                      <table className="w-full min-w-[30rem] border-collapse text-left text-[15px]">
                        <thead>
                          <tr className="border-b border-paper/10 font-mono text-[11px] tracking-[.12em] text-paper/55">
                            {b.table.head.map((h) => (
                              <th key={h} scope="col" className="px-4 py-3 font-normal">
                                {h.toUpperCase()}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {b.table.rows.map((r) => (
                            <tr key={r[0]} className="border-b border-paper/7 last:border-0">
                              {r.map((c, i) => (
                                <td key={i} className={cx("px-4 py-3 align-top leading-[1.5]", i === 0 ? "font-medium" : "text-paper/75")}>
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
                    <div className="mt-5 max-w-[520px]">
                      <ExchangeCard exchange={b.example} />
                    </div>
                  )}
                </div>
              </section>
            ))}
          </div>
          <div className="mt-9 rounded-[22px] px-7 py-7 text-ink teal-dots">
            <p className="m-0 font-display text-[22px] font-semibold tracking-[-.02em]">{s.cta.text}</p>
            <CtaLink cta={s.cta} tone="teal" className="mt-4 px-7 py-[14px]" />
          </div>
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav aria-label="Contents" className="rounded-[18px] border border-paper/12 p-5">
            <p className="m-0 font-mono text-[11px] tracking-[.14em] text-paper/55">CONTENTS</p>
            <ol className="m-0 mt-3 flex list-none flex-col gap-2 p-0 text-[14.5px]">
              {s.blocks.map((b) => (
                <li key={b.h}>
                  <a href={"#" + slug(b.h)} className="text-paper/80 hover:text-teal">
                    {b.h}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <nav aria-label="Related guides" className="mt-3 rounded-[18px] border border-paper/12 p-5">
            <p className="m-0 font-mono text-[11px] tracking-[.14em] text-paper/55">RELATED GUIDES</p>
            <ul className="m-0 mt-3 flex list-none flex-col gap-3 p-0 text-[14.5px]">
              {s.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="font-medium text-paper hover:text-teal">
                    {r.title} →
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </article>
  );
}

export function Legal({ s, path }: { s: LegalSection; path: string }) {
  return (
    <section className="mx-auto max-w-[820px] px-6 pt-16 pb-10">
      <nav className="flex flex-wrap gap-2" aria-label="Legal pages">
        {legalLinks.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            aria-current={href === path ? "page" : undefined}
            className={cx("rounded-full px-[15px] py-[9px] font-mono text-[11.5px] tracking-[.1em]", href === path ? "bg-teal text-ink" : "border border-paper/20 text-paper/80")}
          >
            {label.toUpperCase()}
          </Link>
        ))}
      </nav>
      <h1 className="mt-8 font-display text-[clamp(36px,5vw,60px)] leading-none font-bold tracking-[-.045em]">{s.title}</h1>
      <p className="mt-3.5 font-mono text-[11.5px] tracking-[.12em] text-paper/55">LAST UPDATED {s.updated.toUpperCase()}</p>
      <div className="mt-7 overflow-hidden rounded-[22px] border border-paper/10">
        {s.sections.map((sec) => (
          <div key={sec.h} className="border-b border-paper/8 px-[26px] py-6 last:border-0">
            <h2 className="font-display text-[19px] font-semibold">{sec.h}</h2>
            <p className="mt-2 text-[15.5px] leading-[1.7] text-paper/75">{sec.p}</p>
          </div>
        ))}
      </div>
      <p className="mt-8 text-[15px] text-paper/75">
        Questions about this page?{" "}
        <Link href="/contact?reason=data" className="font-semibold text-teal">
          Contact us →
        </Link>
      </p>
    </section>
  );
}
