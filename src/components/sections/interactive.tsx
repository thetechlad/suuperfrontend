"use client";

import Link from "next/link";
import { useId, useRef, useState, useSyncExternalStore } from "react";
import { allowanceRows, billingCycles, plans } from "@/content/site";
import type { AppTabsSection, ApplySection, CatalogSection, WalkSection } from "@/content/types";
import { cx, H2, inputClass, muted, Surface } from "@/components/ui";
import { honeypotProps, submitLead } from "@/lib/leads";
import { BrowserFrame, StatusBadge } from "./blocks";

const noSubscribe = () => () => {};

/** Accessible tab list: arrow keys move between tabs, as in the WAI-ARIA tabs pattern. */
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

function TabButton({
  on,
  tone,
  id,
  panel,
  onClick,
  refCb,
  children,
}: {
  on: boolean;
  tone: "dark" | "light";
  id: string;
  panel: string;
  onClick: () => void;
  refCb: (el: HTMLButtonElement | null) => void;
  children: React.ReactNode;
}) {
  return (
    <button
      ref={refCb}
      id={id}
      type="button"
      role="tab"
      aria-selected={on}
      aria-controls={panel}
      tabIndex={on ? 0 : -1}
      onClick={onClick}
      className={cx(
        "min-h-11 rounded-full border px-4 py-2 text-[15px] font-semibold",
        on
          ? tone === "light"
            ? "border-ink2 bg-ink2 text-paper"
            : "border-teal bg-teal text-ink"
          : tone === "light"
            ? "border-ink2/25 text-ink2 hover:border-ink2"
            : "border-paper/25 text-paper hover:border-paper",
      )}
    >
      {children}
    </button>
  );
}

// ---------- "See what happens after hello" ----------

export function Walk({ s }: { s: WalkSection }) {
  const { i, setI, refs, onKeyDown } = useTabs(s.steps.length);
  const [showVideo, setShowVideo] = useState(false);
  const base = useId();
  const cur = s.steps[i];
  return (
    <Surface id={s.id}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div>
          <H2>{s.title}</H2>
          <p className="mt-4 max-w-[42rem] text-[17px] leading-[1.6] text-paper/72">{s.body}</p>
        </div>
        <button
          type="button"
          onClick={() => setShowVideo((v) => !v)}
          aria-expanded={showVideo}
          aria-controls={base + "video"}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-paper/45 px-6 py-3 text-[15.5px] font-semibold hover:border-paper"
        >
          <span aria-hidden>{showVideo ? "✕" : "▶"}</span>
          {showVideo ? "Close the walkthrough" : s.videoLabel}
        </button>
      </div>
      {showVideo ? (
        <figure id={base + "video"} className="m-0 mt-10">
          <video className="block aspect-video w-full rounded-xl bg-black" src={s.video.src} poster={s.video.poster} controls autoPlay playsInline muted aria-label={s.video.title} />
          <figcaption className="mt-3 text-sm text-paper/72">{s.video.caption}</figcaption>
        </figure>
      ) : (
        <>
          <div role="tablist" aria-label="What happens after a customer asks" onKeyDown={onKeyDown} className="mt-10 flex flex-wrap gap-2">
            {s.steps.map((st, n) => (
              <TabButton
                key={st.label}
                on={n === i}
                tone="dark"
                id={base + "t" + n}
                panel={base + "p"}
                onClick={() => setI(n)}
                refCb={(el) => {
                  refs.current[n] = el;
                }}
              >
                <span aria-hidden className="mr-2 opacity-70">{n + 1}</span>
                {st.label}
              </TabButton>
            ))}
          </div>
          <div id={base + "p"} role="tabpanel" aria-labelledby={base + "t" + i} className="mt-6 max-w-[920px]">
            <BrowserFrame key={cur.screen.src} screen={cur.screen} />
          </div>
        </>
      )}
    </Surface>
  );
}

// ---------- Business apps ----------

export function AppTabs({ s }: { s: AppTabsSection }) {
  const tone = s.tone ?? "dark";
  const { i, setI, refs, onKeyDown } = useTabs(s.tabs.length);
  const base = useId();
  const tab = s.tabs[i];
  return (
    <Surface tone={tone} id={s.id}>
      <H2>{s.title}</H2>
      {s.sub && <p className={cx("mt-4 max-w-[42rem] text-[17px]", muted(tone))}>{s.sub}</p>}
      <div role="tablist" aria-label="Business apps" onKeyDown={onKeyDown} className="mt-8 flex flex-wrap gap-2">
        {s.tabs.map((t, n) => (
          <TabButton
            key={t.label}
            on={n === i}
            tone={tone}
            id={base + "t" + n}
            panel={base + "p"}
            onClick={() => setI(n)}
            refCb={(el) => {
              refs.current[n] = el;
            }}
          >
            {t.label}
          </TabButton>
        ))}
      </div>
      <div id={base + "p"} role="tabpanel" aria-labelledby={base + "t" + i} className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)]">
        <div>
          <h3 className="text-[24px] font-semibold tracking-[-.015em]">{tab.title}</h3>
          <p className={cx("mt-3 text-[17px] leading-[1.6]", muted(tone))}>{tab.body}</p>
          {tab.note && <p className={cx("mt-4 text-[15.5px]", muted(tone))}>{tab.note}</p>}
          <p className="mt-6">
            <span className={cx("inline-flex rounded-full px-3 py-1.5 text-sm font-semibold", tone === "light" ? "bg-[#fdf1d8] text-[#7a4f0c]" : "bg-[#3a2f12] text-[#f6cf7a]")}>
              Demo data: names, figures and records are samples
            </span>
          </p>
        </div>
        <div className="grid gap-6">
          <BrowserFrame key={tab.screens[0].src + i} screen={tab.screens[0]} tone={tone} />
          {tab.screens.length > 1 && (
            <div className="grid gap-6 sm:grid-cols-2">
              {tab.screens.slice(1).map((sc) => (
                <BrowserFrame key={sc.src} screen={sc} tone={tone} />
              ))}
            </div>
          )}
        </div>
      </div>
    </Surface>
  );
}

// ---------- Integrations catalogue ----------

export function Catalog({ s }: { s: CatalogSection }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const cats = ["All", ...Array.from(new Set(s.items.map((x) => x.category)))];
  const term = q.trim().toLowerCase();
  const shown = s.items.filter(
    (x) => (cat === "All" || x.category === cat) && (!term || [x.name, x.category, x.desc, ...x.actions].join(" ").toLowerCase().includes(term)),
  );
  return (
    <Surface id={s.id}>
      <H2>{s.title}</H2>
      {s.sub && <p className="mt-4 max-w-[42rem] text-[17px] text-paper/72">{s.sub}</p>}
      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center">
        <label className="block md:w-80">
          <span className="sr-only">Search integrations</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or action" className={inputClass.dark} />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={cx("min-h-10 rounded-full border px-3.5 py-1.5 text-sm font-semibold", cat === c ? "border-teal bg-teal text-ink" : "border-paper/25 hover:border-paper")}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-4 text-sm text-paper/72" aria-live="polite">
        {shown.length} {shown.length === 1 ? "integration" : "integrations"}
      </p>
      <ul className="m-0 mt-4 grid list-none gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((x) => (
          <li key={x.name} className="flex flex-col rounded-2xl border border-paper/15 p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[18px] font-semibold">{x.name}</h3>
                <p className="mt-0.5 text-sm text-paper/72">{x.category}</p>
              </div>
              <StatusBadge status={x.status} />
            </div>
            <p className="mt-3 text-[15.5px] leading-[1.55] text-paper/80">{x.desc}</p>
            <dl className="mt-4 grid gap-3 text-[15px]">
              <div>
                <dt className="text-sm font-semibold text-paper/72">Available actions</dt>
                <dd className="m-0 mt-1">{x.actions.length ? x.actions.join(", ") : x.status === "Planned" ? "Actions coming soon" : "Used as a customer channel"}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-paper/72">Setup requirements</dt>
                <dd className="m-0 mt-1">{x.setup}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      {!shown.length && <p className="mt-6 text-paper/80">No match. Ask us about the tool you use.</p>}
      <p className="mt-8 max-w-[46rem] text-[15.5px] text-paper/72">{s.note}</p>
    </Surface>
  );
}

// ---------- Pricing ----------

const usd = (n: number) => "$" + (Math.round(n * 100) / 100).toLocaleString("en-US", { maximumFractionDigits: 2 });

export function Pricing({ title, body }: { title: string; body: string }) {
  const [cycleKey, setCycleKey] = useState<(typeof billingCycles)[number]["key"]>("monthly");
  const cycle = billingCycles.find((c) => c.key === cycleKey)!;
  const highlight = ["Bot replies per month", "AI credits per month", "Customer assistants", "Team seats"];
  return (
    <div className="surface-light bg-surface text-ink2">
      <div className="mx-auto max-w-[1180px] px-5 pt-12 pb-14 sm:px-6 md:pt-20 md:pb-24">
        <h1 className="max-w-[20ch] text-balance text-[clamp(36px,5.2vw,56px)] leading-[1.06] font-semibold tracking-[-.035em]">{title}</h1>
        <p className="mt-5 max-w-[40rem] text-[17.5px] leading-[1.6] text-ink2/75">{body}</p>

        <fieldset className="mt-8 border-0 p-0">
          <legend className="text-sm font-semibold">Billing period</legend>
          <div className="mt-3 inline-flex flex-wrap gap-1 rounded-full border border-ink2/20 bg-white p-1">
            {billingCycles.map((c) => (
              <label key={c.key} className={cx("cursor-pointer rounded-full px-4 py-2 text-[15px] font-semibold has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-mint-deep", cycleKey === c.key ? "bg-ink2 text-paper" : "text-ink2")}>
                <input type="radio" name="billing" value={c.key} checked={cycleKey === c.key} onChange={() => setCycleKey(c.key)} className="sr-only" />
                {c.label}
                {c.badge && <span className={cx("ml-1.5 text-xs", cycleKey === c.key ? "text-teal" : "text-mint-deep")}>{c.badge}</span>}
              </label>
            ))}
          </div>
        </fieldset>
        {cycle.months > 1 && (
          <p className="mt-3 max-w-[44rem] text-[15px] text-ink2/75">
            Prepaid {cycle.label.toLowerCase()} terms are arranged with our team. AI credits and other allowances still reset every month.
          </p>
        )}

        <ul className="m-0 mt-8 grid list-none gap-5 p-0 lg:grid-cols-3">
          {plans.map((p) => {
            const monthly = p.n * (1 - cycle.discount);
            return (
              <li key={p.name} className="flex flex-col rounded-2xl border border-ink2/15 bg-white p-6">
                <h2 className="text-[22px] font-semibold">{p.name}</h2>
                <p className="mt-2 min-h-[3em] text-[16px] leading-[1.5] text-ink2/75">{p.desc}</p>
                <p className="mt-5">
                  <span className="text-[44px] leading-none font-semibold tracking-[-.03em]">{usd(monthly)}</span>
                  <span className="ml-1.5 text-ink2/75">per month</span>
                </p>
                <p className="mt-2 min-h-[1.5em] text-[15px] text-ink2/75">
                  {cycle.months === 1 ? (
                    "Billed monthly in USD"
                  ) : (
                    <>
                      <s className="mr-1.5">{usd(p.n)}</s>
                      {usd(monthly * cycle.months)} due every {cycle.months} months
                    </>
                  )}
                </p>
                <dl className="mt-5 grid gap-2 border-t border-ink2/12 pt-5 text-[15.5px]">
                  {allowanceRows
                    .filter(([label]) => highlight.includes(label))
                    .map(([label, get]) => (
                      <div key={label} className="flex justify-between gap-4">
                        <dt className="text-ink2/75">{label}</dt>
                        <dd className="m-0 font-semibold">{get(p)}</dd>
                      </div>
                    ))}
                </dl>
                <Link
                  href={`/demo?plan=${p.name.toLowerCase()}`}
                  className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-teal px-6 py-3 text-[15.5px] font-semibold text-ink hover:bg-[#33cfb9]"
                >
                  Discuss {p.name}
                </Link>
              </li>
            );
          })}
        </ul>

        <h2 className="mt-16 text-[clamp(26px,3vw,34px)] font-semibold tracking-[-.02em]">Compare included usage</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-ink2/15 bg-white">
          <table className="w-full min-w-[34rem] border-collapse text-left text-[16px]">
            <caption className="sr-only">Included monthly usage by plan</caption>
            <thead>
              <tr className="border-b border-ink2/15">
                <th scope="col" className="px-5 py-4 font-semibold">Allowance</th>
                {plans.map((p) => (
                  <th key={p.name} scope="col" className="px-5 py-4 font-semibold">{p.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {allowanceRows.map(([label, get]) => (
                <tr key={label} className="border-b border-ink2/10 last:border-0">
                  <th scope="row" className="px-5 py-3.5 font-normal text-ink2/80">{label}</th>
                  {plans.map((p) => (
                    <td key={p.name} className="px-5 py-3.5 font-medium">{get(p)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ---------- Forms ----------

/** Reads one query parameter after hydration (null on the server). */
function useQueryParam(name: string) {
  return useSyncExternalStore(noSubscribe, () => new URLSearchParams(location.search).get(name), () => null);
}

function Field({ label, optional, children, hint }: { label: string; optional?: boolean; children: React.ReactNode; hint?: string }) {
  return (
    <label className="grid gap-1.5">
      <span className="text-[15px] font-semibold">
        {label}
        {optional && <span className="font-normal opacity-75"> (optional)</span>}
      </span>
      {children}
      {hint && <span className="text-sm opacity-75">{hint}</span>}
    </label>
  );
}

function FormError({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className="m-0 rounded-xl border border-[#b42318]/40 bg-[#fdecea] px-4 py-3 text-[15px] text-[#7a1a12]">
      {children}
    </p>
  );
}

const submitClass = "inline-flex min-h-12 w-full items-center justify-center rounded-full bg-teal px-6 py-3 text-[15.5px] font-semibold text-ink disabled:opacity-60 sm:w-auto";

export function Contact({ s }: { s: { title: string; body: string; reasons: string[]; helper: string } }) {
  const param = useQueryParam("reason");
  const fromParam = { setup: 0, agency: 1, support: 2, data: 3 }[param ?? ""] ?? 0;
  const [picked, setPicked] = useState<number | null>(null);
  const reason = picked ?? fromParam;
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const L = inputClass.light;
  return (
    <div className="surface-light bg-surface text-ink2">
      <div className="mx-auto grid max-w-[1180px] gap-12 px-5 pt-12 pb-16 sm:px-6 md:pt-20 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)]">
        <div>
          <h1 className="text-balance text-[clamp(36px,5vw,52px)] leading-[1.06] font-semibold tracking-[-.035em]">{s.title}</h1>
          <p className="mt-5 text-[17.5px] leading-[1.6] text-ink2/75">{s.body}</p>
          <div className="mt-10 rounded-2xl bg-forest p-6 text-paper">
            <p className="m-0 text-[19px] font-semibold">Prefer to walk through the product?</p>
            <Link href="/demo" className="mt-4 inline-flex min-h-12 items-center rounded-full bg-teal px-6 py-3 font-semibold text-ink">
              Book a demo
            </Link>
          </div>
        </div>
        <div className="rounded-2xl border border-ink2/15 bg-white p-5 sm:p-8">
          {state === "sent" ? (
            <div role="status" className="py-10">
              <p className="m-0 text-[24px] font-semibold">Your message has been sent.</p>
              <p className="mt-3 text-[17px] text-ink2/75">We will reply using the email address you provided.</p>
            </div>
          ) : (
            <form
              className="grid gap-5"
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
                <legend className="text-[15px] font-semibold">What is your message about?</legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {s.reasons.map((r, i) => (
                    <label key={r} className={cx("flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-2.5 text-[15.5px] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-mint-deep", reason === i ? "border-ink2 bg-surface font-semibold" : "border-ink2/20")}>
                      <input type="radio" name="reasonChoice" value={r} checked={reason === i} onChange={() => setPicked(i)} className="accent-[#0a6f5f]" />
                      {r}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name">
                  <input required name="name" autoComplete="name" className={L} />
                </Field>
                <Field label="Email">
                  <input required name="email" type="email" autoComplete="email" className={L} />
                </Field>
                <Field label="Business or agency name">
                  <input name="company" autoComplete="organization" className={L} />
                </Field>
                <Field label="Website" optional>
                  <input name="website" type="url" inputMode="url" autoComplete="url" placeholder="https://" className={L} />
                </Field>
              </div>
              {reason === 2 && (
                <Field label="Page or feature" optional>
                  <input name="page" className={L} />
                </Field>
              )}
              <Field label="What do you need help with?" hint={reason === 2 ? s.helper : undefined}>
                <textarea required name="message" rows={5} className={cx(L, "resize-y")} />
              </Field>
              {state === "error" && <FormError>Your message could not be sent. Please try again.</FormError>}
              <div>
                <button type="submit" disabled={state === "sending"} className={submitClass}>
                  {state === "sending" ? "Sending…" : "Send message"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function Apply({ s }: { s: ApplySection }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const D = inputClass.dark;
  return (
    <Surface id={s.id}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
        <div>
          <H2>{s.title}</H2>
          <p className="mt-4 text-[17px] leading-[1.6] text-paper/72">{s.body}</p>
        </div>
        {state === "sent" ? (
          <div role="status" className="rounded-2xl border border-paper/15 p-8">
            <p className="m-0 text-[22px] font-semibold">Thanks for your interest.</p>
            <p className="mt-3 text-[17px] text-paper/80">We have received your application and will contact you about the next step.</p>
          </div>
        ) : (
          <form
            className="grid gap-5"
            onSubmit={(e) => {
              e.preventDefault();
              setState("sending");
              submitLead("apply", e.currentTarget, { audience: "agency" })
                .then(() => setState("sent"))
                .catch(() => setState("error"));
            }}
          >
            <input {...honeypotProps} />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Agency name">
                <input required name="company" autoComplete="organization" className={D} />
              </Field>
              <Field label="Website">
                <input name="website" type="url" inputMode="url" autoComplete="url" placeholder="https://" className={D} />
              </Field>
              <Field label="Work email">
                <input required name="email" type="email" autoComplete="email" className={D} />
              </Field>
              <Field label="Main client industry">
                <input name="industry" className={D} />
              </Field>
            </div>
            <Field label="First workflow to offer">
              <input name="workflow" placeholder="For example: answer service questions and collect quote requests" className={D} />
            </Field>
            <Field label="Message" optional>
              <textarea name="message" rows={4} className={cx(D, "resize-y")} />
            </Field>
            {state === "error" && <FormError>We could not send your application. Please try again.</FormError>}
            <div>
              <button type="submit" disabled={state === "sending"} className={submitClass}>
                {state === "sending" ? "Sending…" : "Apply for the pilot"}
              </button>
            </div>
          </form>
        )}
      </div>
    </Surface>
  );
}
