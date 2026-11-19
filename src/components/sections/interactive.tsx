"use client";

import Link from "next/link";
import { useId, useRef, useState, useSyncExternalStore } from "react";
import { allowanceRows, billingCycles, plans } from "@/content/site";
import type { AppTabsSection, ApplySection, CatalogSection, ShowcaseSection, WalkSection, WorksheetSection } from "@/content/types";
import { AccentTitle, cx, inputClass, SectionHeader } from "@/components/ui";
import { honeypotProps, submitLead } from "@/lib/leads";
import { type Band, BrowserFrame, StatusBadge, Wrap } from "./blocks";
import { HeroBackdrop } from "./Hero";
import { ProductLoop } from "./ProductLoop";

const noSubscribe = () => () => {};

/** Accessible tab list: arrow keys move between tabs (WAI-ARIA tabs pattern). */
function useTabs(count: number) {
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKeyDown = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + count) % count;
    setI(n);
    refs.current[n]?.focus();
  };
  return { i, setI, refs, onKeyDown };
}

function Tabs({ labels, i, setI, refs, onKeyDown, base, label }: { labels: string[]; i: number; setI: (n: number) => void; refs: React.RefObject<(HTMLButtonElement | null)[]>; onKeyDown: (e: React.KeyboardEvent) => void; base: string; label: string }) {
  return (
    <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="mt-9 flex flex-wrap justify-center gap-1.5">
      {labels.map((l, n) => (
        <button
          key={l}
          ref={(el) => {
            refs.current[n] = el;
          }}
          id={base + "t" + n}
          type="button"
          role="tab"
          aria-selected={n === i}
          aria-controls={base + "p"}
          tabIndex={n === i ? 0 : -1}
          onClick={() => setI(n)}
          className={cx(
            "min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
            n === i ? "border-teal bg-teal text-ink" : "border-paper/18 bg-transparent text-paper/80 hover:border-teal",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

// ---------- "See what happens after hello" ----------

export function Walk({ s, band, num, kicker }: { s: WalkSection; band: Band; num: string; kicker: string }) {
  const [showVideo, setShowVideo] = useState(false);
  return (
    <Wrap band={band} id={s.id}>
      <SectionHeader num={num} kicker={kicker} title={s.title} sub={s.body} />
      {showVideo ? (
        <figure className="mx-auto mt-10 max-w-[1100px]">
          <div className="overflow-hidden rounded-2xl border border-paper/12 bg-black shadow-[0_12px_32px_rgba(0,0,0,.35)]">
            <video className="block aspect-video h-auto w-full" src={s.video.src} poster={s.video.poster} controls autoPlay playsInline muted aria-label={s.video.title} />
          </div>
          <figcaption className="mt-3 text-center font-mono text-[11px] tracking-[.1em] text-paper/55">{s.video.caption.toUpperCase()}</figcaption>
        </figure>
      ) : (
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-10">
          <ProductLoop loop={s.loop} />
          <ol className="m-0 flex list-none flex-col gap-2.5 p-0" aria-label="What the loop shows">
            {s.loop.steps.map((st, n) => (
              <li key={st} className="card flex items-start gap-3.5 px-5 py-4">
                <span aria-hidden className="grid size-7 flex-none place-items-center rounded-full bg-teal font-mono text-[10.5px] font-bold text-ink">
                  {(n < 9 ? "0" : "") + (n + 1)}
                </span>
                <span className="text-[15.5px] leading-snug font-medium">{st}</span>
              </li>
            ))}
            <li className="mt-2 font-mono text-[10.5px] leading-relaxed tracking-[.1em] text-paper/55">REAL SCREENS · DEMO WORKSPACE WITH SAMPLE DATA</li>
          </ol>
        </div>
      )}
      <div className="mt-8 text-center">
        <button
          type="button"
          onClick={() => setShowVideo((v) => !v)}
          aria-expanded={showVideo}
          className="inline-flex min-h-12 items-center gap-2 rounded-full border border-paper/35 px-[26px] py-[14px] text-[15px] font-semibold hover:border-teal"
        >
          <span aria-hidden className="text-teal">{showVideo ? "✕" : "▶"}</span>
          {showVideo ? "Back to the product loop" : s.videoLabel}
        </button>
      </div>
    </Wrap>
  );
}

/** One product area per row, text beside its loop, alternating sides. */
export function Showcase({ s, band, num, kicker }: { s: ShowcaseSection; band: Band; num: string; kicker: string }) {
  return (
    <Wrap band={band} id={s.id}>
      <SectionHeader num={num} kicker={kicker} title={s.title} sub={s.sub} />
      <div className="mt-16 flex flex-col gap-20 md:gap-28">
        {s.rows.map((r, i) => (
          <article
            key={r.eyebrow}
            className={cx(
              "grid items-center gap-8 lg:gap-14",
              i % 2 === 1 ? "lg:grid-cols-[minmax(0,1.35fr)_minmax(0,.65fr)]" : "lg:grid-cols-[minmax(0,.65fr)_minmax(0,1.35fr)]",
            )}
          >
            <div className={cx(i % 2 === 1 && "lg:order-2")}>
              <p className="font-mono text-[11px] tracking-[.16em] text-teal">{(i < 9 ? "0" : "") + (i + 1)} · {r.eyebrow.toUpperCase()}</p>
              <h3 className="mt-4 text-balance font-display text-[clamp(28px,3.4vw,44px)] leading-[1.02] font-semibold tracking-[-.045em]">
                <AccentTitle title={r.title} />
              </h3>
              <p className="mt-5 text-[17px] leading-relaxed text-paper/72">{r.body}</p>
              <ol className="mt-6 flex flex-col gap-2">
                {r.loop.steps.map((st, n) => (
                  <li key={st} className="flex gap-3 text-[15px] text-paper/85">
                    <span aria-hidden className="font-mono text-[11px] leading-6 text-teal">{(n < 9 ? "0" : "") + (n + 1)}</span>
                    {st}
                  </li>
                ))}
              </ol>
              <Link href={r.link.href} className="mt-7 inline-block border-b-[1.5px] border-teal pb-1 text-[15px] font-semibold">
                {r.link.label} →
              </Link>
            </div>
            <ProductLoop loop={r.loop} />
          </article>
        ))}
      </div>
    </Wrap>
  );
}

// ---------- Business apps ----------

export function AppTabs({ s, band, num, kicker }: { s: AppTabsSection; band: Band; num: string; kicker: string }) {
  const tabs = useTabs(s.tabs.length);
  const base = useId();
  const tab = s.tabs[tabs.i];
  return (
    <Wrap band={band} id={s.id}>
      <SectionHeader num={num} kicker={kicker} title={s.title} sub={s.sub} />
      <Tabs labels={s.tabs.map((t) => t.label)} base={base} label="Business apps" {...tabs} />
      <div id={base + "p"} role="tabpanel" aria-labelledby={base + "t" + tabs.i} className="mt-9 flex flex-wrap items-start gap-x-12 gap-y-8">
        <div className="min-w-0 flex-[1_1_300px]">
          <h3 className="font-display text-[clamp(26px,3vw,36px)] leading-none font-semibold tracking-[-.04em]">
            <AccentTitle title={tab.title} />
          </h3>
          <p className="mt-4 text-[16.5px] leading-relaxed text-paper/72">{tab.body}</p>
          {tab.note && <p className="mt-3 text-[15px] text-paper/65">{tab.note}</p>}
          <p className="mt-6 inline-block rounded-full bg-peach px-3 py-1.5 font-mono text-[10.5px] font-bold tracking-[.1em] text-ink">DEMO DATA · NAMES, FIGURES AND RECORDS ARE SAMPLES</p>
        </div>
        <div className="grid min-w-0 flex-[1.4_1_480px] gap-6">
          <BrowserFrame key={tab.screens[0].src + tabs.i} screen={tab.screens[0]} />
          {tab.screens.length > 1 && (
            <div className="grid gap-6 sm:grid-cols-2">
              {tab.screens.slice(1).map((sc) => (
                <BrowserFrame key={sc.src} screen={sc} />
              ))}
            </div>
          )}
        </div>
      </div>
    </Wrap>
  );
}

// ---------- Integrations catalogue ----------

export function Catalog({ s, band, num, kicker }: { s: CatalogSection; band: Band; num: string; kicker: string }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const cats = ["All", ...Array.from(new Set(s.items.map((x) => x.category)))];
  const term = q.trim().toLowerCase();
  const shown = s.items.filter((x) => (cat === "All" || x.category === cat) && (!term || [x.name, x.category, x.desc, ...x.actions].join(" ").toLowerCase().includes(term)));
  return (
    <Wrap band={band} id={s.id}>
      <SectionHeader num={num} kicker={kicker} title={s.title} sub={s.sub} />
      <div className="mt-10 flex flex-col items-center gap-4">
        <label className="block w-full max-w-[420px]">
          <span className="sr-only">Search integrations</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or action" className={cx(inputClass.dark, "rounded-full px-5")} />
        </label>
        <div className="flex flex-wrap justify-center gap-1.5" role="group" aria-label="Filter by category">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={cx("min-h-10 rounded-full border px-4 py-2 text-sm font-semibold", cat === c ? "border-teal bg-teal text-ink" : "border-paper/18 text-paper/80 hover:border-teal")}
            >
              {c}
            </button>
          ))}
        </div>
        <p className="font-mono text-[11px] tracking-[.12em] text-paper/55" aria-live="polite">
          {shown.length} {shown.length === 1 ? "INTEGRATION" : "INTEGRATIONS"}
        </p>
      </div>
      <ul className="m-0 mt-6 grid list-none gap-3 p-0 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((x) => (
          <li key={x.name} className="card flex flex-col p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-[19px] font-semibold">{x.name}</h3>
                <p className="mt-1 font-mono text-[10.5px] tracking-[.12em] text-paper/55">{x.category.toUpperCase()}</p>
              </div>
              <StatusBadge status={x.status} />
            </div>
            <p className="mt-3 text-[15px] leading-[1.55] text-paper/75">{x.desc}</p>
            <dl className="mt-4 grid gap-3 border-t border-paper/8 pt-4 text-[14.5px]">
              <div>
                <dt className="font-mono text-[10.5px] tracking-[.12em] text-paper/55">AVAILABLE ACTIONS</dt>
                <dd className="m-0 mt-1">{x.actions.length ? x.actions.join(", ") : x.status === "Planned" ? "Actions coming soon" : "Used as a customer channel"}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10.5px] tracking-[.12em] text-paper/55">SETUP REQUIREMENTS</dt>
                <dd className="m-0 mt-1 text-paper/80">{x.setup}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      {!shown.length && <p className="mt-6 text-center text-paper/80">No match. Ask us about the tool you use.</p>}
      <p className="mx-auto mt-8 max-w-[46em] text-center text-[15px] text-paper/65">{s.note}</p>
    </Wrap>
  );
}

// ---------- Pricing ----------

const usd = (n: number) => "$" + (Math.round(n * 100) / 100).toLocaleString("en-US", { maximumFractionDigits: 2 });

export function Pricing({ title, body }: { title: string; body: string }) {
  const [cycleKey, setCycleKey] = useState<(typeof billingCycles)[number]["key"]>("monthly");
  const cycle = billingCycles.find((c) => c.key === cycleKey)!;
  const highlight = ["AI credits per month", "Bot replies per month", "Customer assistants", "Team seats"];
  return (
    <>
      <section className="p-4">
        <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] border border-paper/8 bg-ink px-[clamp(24px,4vw,52px)] py-[clamp(36px,5vw,64px)]">
          <HeroBackdrop focus="60% 30%" waves={2} waveHeight="h-40" />
          <div className="relative max-w-[46em]">
            <span className="rounded-full bg-teal px-[11px] py-1.5 font-mono text-[10.5px] font-bold tracking-[.12em] text-ink">PRICING</span>
            <h1 className="mt-5 max-w-[14em] text-balance font-display text-[clamp(36px,5vw,68px)] leading-[.98] font-semibold tracking-[-.05em]">
              <AccentTitle title={title} />
            </h1>
            <p className="mt-4 max-w-[38em] text-[17px] leading-[1.55] text-paper/72">{body}</p>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1240px] px-6 pt-8 pb-16">
          <div role="radiogroup" aria-label="Billing period" className="mb-3 grid grid-cols-2 gap-1 rounded-[22px] border border-paper/10 bg-panel p-[5px] sm:inline-flex sm:rounded-full">
            {billingCycles.map((c) => (
              <button
                key={c.key}
                type="button"
                role="radio"
                aria-checked={cycle.key === c.key}
                onClick={() => setCycleKey(c.key)}
                className={cx(
                  "flex min-h-11 flex-col items-center justify-center gap-1 rounded-[18px] border-0 px-3 py-2.5 text-sm font-semibold sm:flex-row sm:gap-2 sm:rounded-full sm:px-[18px]",
                  cycle.key === c.key ? "bg-paper text-ink" : "bg-transparent text-paper/75",
                )}
              >
                {c.label}
                {c.badge && <span className="rounded-full bg-teal px-[7px] py-[3px] font-mono text-[10.5px] font-bold text-ink">{c.badge}</span>}
              </button>
            ))}
          </div>
          <p className="mb-6 min-h-[1.5em] text-[14px] text-paper/65">
            {cycle.months > 1 ? `Prepaid ${cycle.label.toLowerCase()} terms are arranged with our team. AI credits and other allowances still reset every month.` : "Billed monthly in USD."}
          </p>
          <div className="grid grid-cols-1 items-stretch gap-4 min-[820px]:grid-cols-3">
            {plans.map((p) => {
              const monthly = p.n * (1 - cycle.discount);
              return (
                <div key={p.name} className="flex flex-col rounded-3xl border border-paper/14 bg-card px-6 pt-[26px] pb-6">
                  <h2 className="font-display text-[22px] font-bold tracking-[-.02em]">{p.name}</h2>
                  <p className="mt-1.5 text-[14px] leading-[1.45] text-paper/70">{p.desc}</p>
                  {cycle.discount > 0 && <p className="mt-[18px] font-mono text-sm text-paper/55 line-through">{usd(p.n)}</p>}
                  <p className={cx("flex items-baseline gap-1.5 whitespace-nowrap", cycle.discount > 0 ? "mt-1" : "mt-[18px]")}>
                    <span className="font-mono text-[clamp(26px,2.4vw,32px)] font-bold tracking-[-.02em]">{usd(monthly)}</span>
                    <span className="text-[13px] text-paper/65">/month</span>
                  </p>
                  <p className="mt-1.5 font-mono text-[10.5px] tracking-[.1em] text-paper/60">
                    {cycle.months === 1 ? "BILLED MONTHLY" : `${usd(monthly * cycle.months)} DUE EVERY ${cycle.months === 12 ? "YEAR" : cycle.months + " MONTHS"}`}
                  </p>
                  <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-paper/10 bg-paper/10">
                    {allowanceRows
                      .filter(([l]) => highlight.includes(l))
                      .map(([l, get]) => (
                        <div key={l} className="bg-card px-3.5 py-3">
                          <dd className="m-0 font-mono text-[15px] font-bold">{get(p)}</dd>
                          <dt className="mt-0.5 text-[12px] text-paper/65">{l.replace(" per month", " / month")}</dt>
                        </div>
                      ))}
                  </dl>
                  <Link href={`/demo?plan=${p.name.toLowerCase()}`} className="mt-5 block rounded-full bg-paper px-[18px] py-3.5 text-center text-[15px] font-semibold text-ink hover:opacity-88">
                    Discuss {p.name}
                  </Link>
                </div>
              );
            })}
          </div>

          <h2 className="mt-14 text-center font-display text-[clamp(28px,3.6vw,42px)] leading-none font-semibold tracking-[-.045em]">
            <AccentTitle title="Compare included usage" />
          </h2>
          <div className="mt-8 overflow-x-auto rounded-3xl border border-paper/10">
            <table className="w-full min-w-[34rem] border-collapse text-left">
              <caption className="sr-only">Included monthly usage by plan</caption>
              <thead>
                <tr className="border-b border-paper/10 font-mono text-[11px] tracking-[.14em] text-paper/55">
                  <th scope="col" className="px-[26px] py-3.5 font-normal">ALLOWANCE</th>
                  {plans.map((p) => (
                    <th key={p.name} scope="col" className="px-[26px] py-3.5 font-normal">{p.name.toUpperCase()}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {allowanceRows.map(([label, get]) => (
                  <tr key={label} className="border-b border-paper/7 last:border-0 hover:bg-panel">
                    <th scope="row" className="px-[26px] py-4 text-[15px] font-normal text-paper/75">{label}</th>
                    {plans.map((p) => (
                      <td key={p.name} className="px-[26px] py-4 font-mono text-[15px] font-bold">{get(p)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-center font-mono text-[11px] tracking-[.1em] text-paper/55">PRICES IN USD · AI CREDITS RESET MONTHLY · WHATSAPP CHARGES ARE BILLED SEPARATELY BY META</p>
        </div>
      </section>
    </>
  );
}

// ---------- Forms ----------

function useQueryParam(name: string) {
  return useSyncExternalStore(noSubscribe, () => new URLSearchParams(location.search).get(name), () => null);
}

const fieldLabel = "font-mono text-[10.5px] tracking-[.12em]";

function Field({ label, optional, children, hint, dark = true }: { label: string; optional?: boolean; children: React.ReactNode; hint?: string; dark?: boolean }) {
  return (
    <label className="grid gap-2">
      <span className={cx(fieldLabel, dark ? "text-paper/65" : "text-ink/65")}>
        {label.toUpperCase()}
        {optional && " (OPTIONAL)"}
      </span>
      {children}
      {hint && <span className={cx("text-[13.5px] leading-snug", dark ? "text-paper/65" : "text-ink/70")}>{hint}</span>}
    </label>
  );
}

function FormError({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className="m-0 rounded-xl border border-[#b42318]/40 bg-[#fdecea] px-4 py-3 text-[14.5px] text-[#7a1a12]">
      {children}
    </p>
  );
}

export function Contact({ s }: { s: { title: string; body: string; reasons: string[]; helper: string } }) {
  const param = useQueryParam("reason");
  const fromParam = { setup: 0, agency: 1, support: 2, data: 3 }[param ?? ""] ?? 0;
  const [picked, setPicked] = useState<number | null>(null);
  const reason = picked ?? fromParam;
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const D = inputClass.dark;
  return (
    <section className="p-4">
      <div className="mx-auto grid max-w-[1240px] grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] overflow-hidden rounded-[28px]">
        <div className="px-[clamp(24px,4vw,44px)] py-14 text-ink teal-dots">
          <span className="font-mono text-[11.5px] tracking-[.16em]">TALK TO SUUPER</span>
          <h1 className="mt-4 font-display text-[clamp(36px,4.8vw,60px)] leading-[.96] font-bold tracking-[-.05em]">{s.title}</h1>
          <p className="mt-[18px] text-lg leading-normal">{s.body}</p>
          <div className="mt-10 rounded-[22px] bg-ink p-6 text-paper">
            <p className="m-0 font-display text-[20px] font-semibold">Prefer to walk through the product?</p>
            <Link href="/demo" className="mt-4 inline-flex min-h-12 items-center rounded-full bg-teal px-6 py-3 font-semibold text-ink">
              Book a demo
            </Link>
          </div>
        </div>
        <div className="bg-panel px-[clamp(24px,4vw,44px)] py-14">
          {state === "sent" ? (
            <div role="status" className="flex animate-[pop_.4s_both] flex-col items-start gap-3.5">
              <span className="grid size-[52px] place-items-center rounded-[16px_16px_16px_4px] bg-teal text-[22px] font-bold text-ink">✓</span>
              <p className="m-0 font-display text-[30px] font-bold tracking-[-.03em]">Your message has been sent.</p>
              <p className="m-0 text-[15.5px] leading-[1.55] text-paper/75">We will reply using the email address you provided.</p>
            </div>
          ) : (
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                setState("sending");
                submitLead("contact", e.currentTarget, { reason: s.reasons[reason] })
                  .then(() => setState("sent"))
                  .catch(() => setState("error"));
              }}
            >
              <input {...honeypotProps} />
              <fieldset className="m-0 border-0 p-0">
                <legend className={cx(fieldLabel, "text-paper/65")}>WHAT IS YOUR MESSAGE ABOUT?</legend>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {s.reasons.map((r, i) => (
                    <label key={r} className={cx("flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border px-4 text-sm font-medium has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-teal", reason === i ? "border-teal bg-teal text-ink" : "border-paper/20 text-paper")}>
                      <input type="radio" name="reasonChoice" value={r} checked={reason === i} onChange={() => setPicked(i)} className="sr-only" />
                      {r}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name">
                  <input required name="name" autoComplete="name" className={D} />
                </Field>
                <Field label="Email">
                  <input required name="email" type="email" autoComplete="email" className={D} />
                </Field>
                <Field label="Business or agency name">
                  <input name="company" autoComplete="organization" className={D} />
                </Field>
                <Field label="Website" optional>
                  <input name="website" type="url" inputMode="url" autoComplete="url" placeholder="https://" className={D} />
                </Field>
              </div>
              {reason === 2 && (
                <Field label="Page or feature" optional>
                  <input name="page" className={D} />
                </Field>
              )}
              <Field label="What do you need help with?" hint={reason === 2 ? s.helper : undefined}>
                <textarea required name="message" rows={5} className={cx(D, "resize-y")} />
              </Field>
              {state === "error" && <FormError>Your message could not be sent. Please try again.</FormError>}
              <button type="submit" disabled={state === "sending"} className="mt-1.5 min-h-12 rounded-full border-0 bg-teal p-4 text-base font-semibold text-ink disabled:opacity-60">
                {state === "sending" ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function Apply({ s, band, num }: { s: ApplySection; band: Band; num: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const L = inputClass.light;
  return (
    <Wrap band={band} id={s.id}>
      <SectionHeader num={num} kicker="AGENCY PILOT" title={s.title} sub={s.body} />
      <div className="mx-auto mt-10 max-w-[760px] rounded-[28px] bg-paper p-[clamp(24px,3.5vw,40px)] text-ink">
        {state === "sent" ? (
          <div role="status" className="flex flex-col items-start gap-4 py-6">
            <span className="grid size-14 place-items-center rounded-full bg-teal text-[26px] font-bold">✓</span>
            <p className="m-0 font-display text-[32px] font-semibold tracking-[-.04em]">Thanks for your interest.</p>
            <p className="m-0 text-base leading-[1.55] text-ink/75">We have received your application and will contact you about the next step.</p>
          </div>
        ) : (
          <form
            className="grid gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              setState("sending");
              submitLead("apply", e.currentTarget, { audience: "agency" })
                .then(() => setState("sent"))
                .catch(() => setState("error"));
            }}
          >
            <input {...honeypotProps} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Agency name" dark={false}>
                <input required name="company" autoComplete="organization" className={L} />
              </Field>
              <Field label="Website" dark={false}>
                <input name="website" type="url" inputMode="url" autoComplete="url" placeholder="https://" className={L} />
              </Field>
              <Field label="Work email" dark={false}>
                <input required name="email" type="email" autoComplete="email" className={L} />
              </Field>
              <Field label="Main client industry" dark={false}>
                <input name="industry" className={L} />
              </Field>
            </div>
            <Field label="First workflow to offer" dark={false}>
              <input name="workflow" placeholder="For example: answer service questions and collect quote requests" className={L} />
            </Field>
            <Field label="Message" optional dark={false}>
              <textarea name="message" rows={4} className={cx(L, "resize-y")} />
            </Field>
            {state === "error" && <FormError>We could not send your application. Please try again.</FormError>}
            <button type="submit" disabled={state === "sending"} className="mt-1 min-h-12 w-full rounded-full border-0 bg-ink p-4 text-[15px] font-semibold text-paper disabled:opacity-60">
              {state === "sending" ? "Sending…" : "Apply for the pilot"}
            </button>
          </form>
        )}
      </div>
    </Wrap>
  );
}

// ---------- Value worksheet (replaces the old ROI calculator) ----------

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
const money = (n: number) => (n < 0 ? "−$" : "$") + fmt(Math.abs(n));

function NumField({ label, hint, value, onChange, suffix, step = 1, max }: { label: string; hint: string; value: number; onChange: (v: number) => void; suffix?: string; step?: number; max?: number }) {
  return (
    <label className="grid gap-1.5">
      <span className="text-[15px] font-semibold">{label}</span>
      <span className="flex items-center gap-2">
        <input
          type="number"
          inputMode="decimal"
          min={0}
          max={max}
          step={step}
          value={Number.isFinite(value) ? value : ""}
          onChange={(e) => onChange(Math.max(0, Math.min(max ?? Infinity, Number(e.target.value) || 0)))}
          className={cx(inputClass.dark, "max-w-[9rem] font-mono")}
        />
        {suffix && <span className="text-[14px] text-paper/70">{suffix}</span>}
      </span>
      <span className="text-[13px] leading-snug text-paper/65">{hint}</span>
    </label>
  );
}

export function Worksheet({ s, band, num, kicker }: { s: WorksheetSection; band: Band; num: string; kicker: string }) {
  const [enquiries, setEnquiries] = useState(300);
  const [missed, setMissed] = useState(20);
  const [recovered, setRecovered] = useState(50);
  const [qualified, setQualified] = useState(40);
  const [close, setClose] = useState(25);
  const [profit, setProfit] = useState(60);
  const [replies, setReplies] = useState(4);
  const [planName, setPlanName] = useState(plans[0].name);
  const plan = plans.find((p) => p.name === planName)!;

  const missedN = enquiries * (missed / 100);
  const recoveredN = missedN * (recovered / 100);
  const qualifiedN = recoveredN * (qualified / 100);
  const sales = qualifiedN * (close / 100);
  const gross = sales * profit;
  const net = gross - plan.n;
  const replyNeed = enquiries * replies;
  const fits = plans.find((p) => p.replies >= replyNeed);

  const rows: [string, string, string][] = [
    ["Enquiries missed or answered late", `${fmt(enquiries)} × ${missed}%`, fmt(missedN)],
    ["Of those, answered in time with an assistant", `${fmt(missedN)} × ${recovered}%`, fmt(recoveredN)],
    ["Qualified", `${fmt(recoveredN)} × ${qualified}%`, fmt(qualifiedN)],
    ["Sales", `${fmt(qualifiedN)} × ${close}%`, sales.toFixed(1)],
    ["Gross profit", `${sales.toFixed(1)} × $${fmt(profit)}`, money(gross)],
    [`Minus the ${plan.name} plan`, `$${fmt(plan.n)} per month`, "−" + money(plan.n).replace("−", "")],
  ];

  return (
    <Wrap band={band} id={s.id}>
      <SectionHeader num={num} kicker={kicker} title={s.title} sub={s.sub} />
      <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <form className="card grid gap-5 p-6 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} aria-label="Your assumptions">
          <NumField label="Unique enquiries per month" hint="Count people, not messages." value={enquiries} onChange={setEnquiries} />
          <NumField label="Missed or answered late" hint="Share you don't answer while the customer is still deciding." value={missed} onChange={setMissed} suffix="%" max={100} />
          <NumField label="Recovered by answering in time" hint="Share of those you'd keep with a prompt answer." value={recovered} onChange={setRecovered} suffix="%" max={100} />
          <NumField label="Qualified" hint="Share that are real buyers for you." value={qualified} onChange={setQualified} suffix="%" max={100} />
          <NumField label="Close rate" hint="Share of qualified enquiries that buy." value={close} onChange={setClose} suffix="%" max={100} />
          <NumField label="Gross profit per sale" hint="After cost of goods or delivery, not revenue." value={profit} onChange={setProfit} suffix="USD" />
          <NumField label="Assistant replies per enquiry" hint="Used only to check the plan's reply allowance." value={replies} onChange={setReplies} step={0.5} />
          <label className="grid gap-1.5">
            <span className="text-[15px] font-semibold">Plan</span>
            <select value={planName} onChange={(e) => setPlanName(e.target.value)} className={cx(inputClass.dark, "max-w-[12rem]")}>
              {plans.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.name} · ${p.n}/month
                </option>
              ))}
            </select>
          </label>
        </form>
        <div className="card p-6" aria-live="polite">
          <table className="w-full border-collapse text-left text-[15px]">
            <caption className="mb-3 text-left font-mono text-[11px] tracking-[.14em] text-paper/60">THE CALCULATION, PER MONTH</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Step</th>
                <th scope="col">Working</th>
                <th scope="col">Result</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, working, result]) => (
                <tr key={label} className="border-b border-paper/8">
                  <th scope="row" className="py-3 pr-3 font-normal text-paper/85">{label}</th>
                  <td className="py-3 pr-3 font-mono text-[13px] text-paper/65">{working}</td>
                  <td className="py-3 text-right font-mono font-bold">{result}</td>
                </tr>
              ))}
              <tr>
                <th scope="row" className="pt-4 font-display text-[18px] font-semibold">Estimated net per month</th>
                <td />
                <td className={cx("pt-4 text-right font-mono text-[22px] font-bold", net >= 0 ? "text-teal" : "text-peach")}>{money(net)}</td>
              </tr>
            </tbody>
          </table>
          <p className={cx("mt-5 rounded-xl px-4 py-3 text-[14.5px]", replyNeed > plan.replies ? "bg-peach text-ink" : "bg-paper/6 text-paper/85")}>
            About {fmt(replyNeed)} assistant replies a month ({fmt(enquiries)} × {replies}). {plan.name} includes {fmt(plan.replies)}.{" "}
            {replyNeed > plan.replies ? (fits ? `${fits.name} covers this volume.` : "This is above the largest plan; talk to us.") : "That fits."}
          </p>
          <p className="mt-4 text-[13.5px] leading-relaxed text-paper/65">{s.note}</p>
        </div>
      </div>
    </Wrap>
  );
}
