"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import type { BookSection } from "@/content/types";
import { AccentTitle, cx, inputClass } from "@/components/ui";
import { honeypotProps, submitLead } from "@/lib/leads";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const SLOTS = ["10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];
const noSubscribe = () => () => {};
const startOfToday = () => {
  const n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime();
};
const query = (k: string) => () => new URLSearchParams(location.search).get(k);

/**
 * Demo request. Requests are reviewed by the team and confirmed by email (no calendar is
 * connected), so this uses the deck's "manually approved" variant: "Request this demo time".
 */
export function Book({ s }: { s: BookSection }) {
  const todayTs = useSyncExternalStore(noSubscribe, startOfToday, () => null);
  const today = todayTs === null ? null : new Date(todayTs);
  const tz = useSyncExternalStore(noSubscribe, () => Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, " "), () => "your time zone");
  const forParam = useSyncExternalStore(noSubscribe, query("for"), () => null);
  const plan = useSyncExternalStore(noSubscribe, query("plan"), () => null);
  const topic = useSyncExternalStore(noSubscribe, query("topic"), () => null);
  const [picked, setPicked] = useState<"business" | "agency" | null>(null);
  const audience = picked ?? (forParam === "agency" ? "agency" : "business");
  const [month, setMonth] = useState(0);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const base = today ?? new Date(2026, 0, 1);
  const first = new Date(base.getFullYear(), base.getMonth() + month, 1);
  const lead = (first.getDay() + 6) % 7;
  const daysIn = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const longDate = date ? `${DAYS[date.getDay()]} ${date.getDate()} ${MONTHS[date.getMonth()]}` : "";
  const L = inputClass.light;
  const changeMonth = (m: number) => {
    setMonth(Math.max(0, Math.min(2, m)));
    setDate(null);
    setTime("");
  };

  return (
    <section className="p-4">
      <div className="mx-auto grid max-w-[1240px] grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] gap-3">
        <div className="relative overflow-hidden rounded-[28px] border border-paper/8 bg-ink bg-[radial-gradient(rgb(247_246_242/.09)_1px,transparent_1px)] bg-size-[22px_22px] p-[clamp(28px,4vw,52px)]">
          <div aria-hidden className="absolute -top-[20%] -right-[20%] h-3/5 w-[70%] bg-[radial-gradient(closest-side,rgb(0_194_168/.25),transparent)] blur-[20px]" />
          <div className="relative">
            <span className="font-mono text-[11px] tracking-[.16em] text-teal">BOOK A DEMO · 30 MIN</span>
            <h1 className="mt-4 text-balance font-display text-[clamp(36px,4.6vw,58px)] leading-[.98] font-semibold tracking-[-.05em]">
              <AccentTitle title={s.title} />
            </h1>
            <p className="mt-[18px] max-w-[30em] text-[17px] leading-[1.55] text-paper/72">{s.body}</p>
            <p className="mt-8 font-mono text-[11px] tracking-[.14em] text-paper/60">WHAT WE WILL COVER</p>
            <ul className="mt-3 flex flex-col gap-3">
              {s.cover.map((c) => (
                <li key={c} className="flex items-start gap-3 text-[15px] leading-normal">
                  <span aria-hidden className="grid size-[22px] flex-none place-items-center rounded-full bg-teal/18 text-xs font-bold text-teal">✓</span>
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-8 font-mono text-[11px] tracking-[.14em] text-paper/60">PREPARATION</p>
            <p className="mt-3 text-[15px] leading-[1.6] text-paper/80">{s.prep}</p>
            <p className="mt-6 text-[14px] text-paper/65">{s.qualifier}</p>
          </div>
        </div>
        <div className="rounded-[28px] bg-paper p-[clamp(24px,3.5vw,40px)] text-ink">
          {state === "sent" ? (
            <div role="status" className="py-10">
              <p className="m-0 text-[24px] font-semibold">Your request has been sent.</p>
              <p className="mt-3 text-[17px] leading-[1.6] text-ink/80">We will email you to confirm the time and joining details.</p>
              {date && time && (
                <p className="mt-4 text-[16px] text-ink/75">
                  You requested {longDate} at {time} ({tz}).
                </p>
              )}
            </div>
          ) : (
            <>
              <h2 className="m-0 text-[19px] font-semibold">1. Choose a day</h2>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-[17px] font-semibold" aria-live="polite">
                  {MONTHS[first.getMonth()]} {first.getFullYear()}
                </span>
                <span className="flex gap-2">
                  <button type="button" aria-label="Previous month" disabled={month === 0} onClick={() => changeMonth(month - 1)} className="size-11 rounded-full border border-ink/25 disabled:opacity-35">
                    ‹
                  </button>
                  <button type="button" aria-label="Next month" disabled={month === 2} onClick={() => changeMonth(month + 1)} className="size-11 rounded-full border border-ink/25 disabled:opacity-35">
                    ›
                  </button>
                </span>
              </div>
              <div className="mt-3 grid grid-cols-7 gap-1 text-center" role="group" aria-label="Available days">
                {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                  <span key={d} aria-hidden className="py-1 text-xs font-semibold text-ink/75">
                    {d}
                  </span>
                ))}
                {Array.from({ length: lead }, (_, i) => (
                  <span key={"x" + i} />
                ))}
                {Array.from({ length: daysIn }, (_, i) => {
                  const d = new Date(first.getFullYear(), first.getMonth(), i + 1);
                  const off = !today || d <= today || d.getDay() === 0 || d.getDay() === 6;
                  const on = !!date && d.getTime() === date.getTime();
                  return (
                    <button
                      key={i}
                      type="button"
                      disabled={off}
                      aria-pressed={on}
                      aria-label={`${DAYS[d.getDay()]} ${i + 1} ${MONTHS[d.getMonth()]}`}
                      onClick={() => {
                        setDate(d);
                        setTime("");
                      }}
                      className={cx(
                        "aspect-square min-h-10 rounded-lg text-[15px]",
                        on ? "bg-ink font-semibold text-paper" : off ? "cursor-default text-ink/30" : "bg-teal/16 font-semibold hover:bg-teal/30",
                      )}
                    >
                      {i + 1}
                    </button>
                  );
                })}
              </div>

              <h2 className={cx("mt-8 text-[19px] font-semibold", !date && "text-ink/65")}>2. Choose a time</h2>
              {date ? (
                <div className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2" role="group" aria-label={`Times on ${longDate}`}>
                  {SLOTS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={time === t}
                      onClick={() => setTime(t)}
                      className={cx("min-h-11 rounded-lg border px-2 text-[15px] font-semibold", time === t ? "border-ink bg-ink text-paper" : "border-ink/20 hover:border-ink")}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-[15px] text-ink/75">Choose a day first.</p>
              )}

              <p className="mt-6 rounded-xl bg-ink/5 px-4 py-3 text-[15.5px]" aria-live="polite">
                <span className="font-semibold">Requested time: </span>
                {date && time ? `${longDate}, ${time}` : date ? `${longDate}, choose a time` : "not chosen yet"}
                <span className="block text-sm text-ink/75">Times are shown in your time zone: {tz}</span>
              </p>

              <h2 className={cx("mt-8 text-[19px] font-semibold", !time && "text-ink/65")}>3. Tell us about your business</h2>
              {time ? (
                <form
                  className="mt-4 grid gap-5"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setState("sending");
                    submitLead(audience === "agency" ? "apply" : "demo", e.currentTarget, {
                      audience,
                      preferredSlot: `${longDate} ${time} (${tz})`,
                      ...(plan ? { plan } : {}),
                      ...(topic ? { topic } : {}),
                    })
                      .then(() => setState("sent"))
                      .catch(() => setState("error"));
                  }}
                >
                  <input {...honeypotProps} />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="grid gap-1.5">
                      <span className="text-[15px] font-semibold">Your name</span>
                      <input required name="name" autoComplete="name" className={L} />
                    </label>
                    <label className="grid gap-1.5">
                      <span className="text-[15px] font-semibold">Work email</span>
                      <input required name="email" type="email" autoComplete="email" className={L} />
                    </label>
                  </div>
                  <label className="grid gap-1.5">
                    <span className="text-[15px] font-semibold">Business website</span>
                    <input name="website" type="url" inputMode="url" autoComplete="url" placeholder="https://" className={L} />
                  </label>
                  <fieldset className="m-0 border-0 p-0">
                    <legend className="text-[15px] font-semibold">Which describes you?</legend>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {(["business", "agency"] as const).map((a) => (
                        <label key={a} className={cx("flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl border px-4 text-[15.5px] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-teal-deep", audience === a ? "border-ink font-semibold" : "border-ink/20")}>
                          <input type="radio" name="audienceChoice" value={a} checked={audience === a} onChange={() => setPicked(a)} className="accent-[#00897a]" />
                          {a === "business" ? "I run a business" : "I run an agency"}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <label className="grid gap-1.5">
                    <span className="text-[15px] font-semibold">Main customer channel</span>
                    <select name="channel" className={L} defaultValue="WhatsApp">
                      <option>WhatsApp</option>
                      <option>Website chat</option>
                      <option>Telegram</option>
                      <option>Phone or email</option>
                      <option>Other</option>
                    </select>
                  </label>
                  <label className="grid gap-1.5">
                    <span className="text-[15px] font-semibold">What should happen after a customer asks a question?</span>
                    <textarea name="message" rows={4} className={cx(L, "resize-y")} />
                  </label>
                  {state === "error" && (
                    <p role="alert" className="m-0 rounded-xl border border-[#b42318]/40 bg-[#fdecea] px-4 py-3 text-[15px] text-[#7a1a12]">
                      We could not send your request. Please try again. If the problem continues, use our{" "}
                      <Link href="/contact" className="font-semibold underline">
                        contact page
                      </Link>
                      .
                    </p>
                  )}
                  <div>
                    <button type="submit" disabled={state === "sending"} className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-6 py-3 text-[15px] font-semibold text-paper disabled:opacity-60">
                      {state === "sending" ? "Sending…" : "Request this demo time"}
                    </button>
                  </div>
                </form>
              ) : (
                <p className="mt-2 text-[15px] text-ink/75">Choose a time first.</p>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
