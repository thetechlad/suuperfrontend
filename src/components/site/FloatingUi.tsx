"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { demoQA, HANDOFF_ANSWER } from "@/content/demo";
import { DEMO, shared } from "@/content/site";
import { cx } from "@/components/ui";
import { adsAllowed, analyticsAllowed, consentValue, onOpenPreferences, saveConsent, subscribeConsent } from "./consent";

/** Pages where no promotional overlays appear: legal text and the demo form itself. */
const quietPaths = new Set(["/privacy", "/terms", "/refunds", "/demo"]);

/** Cookie banner and preferences, mobile "Book a demo" bar and the scripted demo chat. */
export function FloatingUi() {
  const pathname = usePathname();
  // The server snapshot counts as answered so the banner never flashes in the SSR HTML.
  const consent = useSyncExternalStore(subscribeConsent, consentValue, () => "all" as const);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [widgetOpen, setWidgetOpen] = useState(false);
  const quiet = quietPaths.has(pathname);

  useEffect(() => onOpenPreferences(() => setPrefsOpen(true)), []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showBanner = consent === "" && !prefsOpen;

  return (
    <>
      {showBanner && (
        <div
          role="region"
          aria-label="Cookie choice"
          className="fixed inset-x-3 bottom-3 z-90 animate-pop rounded-2xl bg-surface p-4 text-ink2 shadow-[0_20px_50px_rgba(0,0,0,.5)] sm:right-auto sm:left-4 sm:w-[25rem] sm:p-5"
        >
          <p className="m-0 text-[15px] leading-[1.5]">{shared.cookieText}</p>
          <div className="mt-3.5 flex flex-wrap gap-2">
            <button type="button" onClick={() => saveConsent(false, false)} className="min-h-11 flex-1 rounded-full border border-ink2/40 px-4 text-[15px] font-semibold">
              Essential only
            </button>
            <button type="button" onClick={() => saveConsent(true, true)} className="min-h-11 flex-1 rounded-full bg-ink2 px-4 text-[15px] font-semibold text-paper">
              Accept all
            </button>
            <button type="button" onClick={() => setPrefsOpen(true)} className="min-h-11 w-full rounded-full px-2 text-[15px] font-semibold underline underline-offset-4">
              Manage preferences
            </button>
          </div>
        </div>
      )}

      {prefsOpen && <Preferences current={consent} onClose={() => setPrefsOpen(false)} />}

      {!quiet && consent !== "" && scrolled && (
        <div className="fixed inset-x-3 bottom-3 z-70 flex items-center gap-2 rounded-full border border-paper/14 bg-ink/90 p-2 shadow-[0_20px_50px_rgba(0,0,0,.45)] backdrop-blur-[16px] nav:hidden">
          <Link href={DEMO} className="flex min-h-12 flex-1 items-center justify-center rounded-full bg-teal px-4 text-[15px] font-semibold text-ink">
            Book a demo
          </Link>
        </div>
      )}

      {!quiet && (
        // On phones the scripted demo stays out of the way; the "Book a demo" bar is the one floating action.
        <div className="fixed right-4 bottom-4 z-75 hidden flex-col items-end gap-3 md:flex">
          {widgetOpen && <ChatWidget />}
          <button
            type="button"
            aria-label={widgetOpen ? "Close the demo chat" : "Open a scripted demo chat"}
            aria-expanded={widgetOpen}
            onClick={() => setWidgetOpen((o) => !o)}
            className="size-14 rounded-[18px_18px_18px_6px] bg-teal text-[15px] font-bold text-ink shadow-[0_14px_34px_rgba(0,194,168,.3)]"
          >
            {widgetOpen ? "✕" : "Demo"}
          </button>
        </div>
      )}
    </>
  );
}

function Preferences({ current, onClose }: { current: ReturnType<typeof consentValue>; onClose: () => void }) {
  const [analytics, setAnalytics] = useState(analyticsAllowed(current));
  const [ads, setAds] = useState(adsAllowed(current));
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = dialog.current;
    d?.showModal();
    return () => d?.close();
  }, []);
  const row = (label: string, body: string, on: boolean, set?: (v: boolean) => void) => (
    <label className="flex items-start gap-3 border-t border-ink2/12 py-4">
      <input type="checkbox" checked={on} disabled={!set} onChange={(e) => set?.(e.target.checked)} className="mt-1 size-5 flex-none accent-[#0a6f5f]" />
      <span>
        <span className="block font-semibold">{label}</span>
        <span className="mt-1 block text-[15px] leading-[1.5] text-ink2/75">{body}</span>
      </span>
    </label>
  );
  return (
    <dialog
      ref={dialog}
      aria-labelledby="cookie-title"
      onCancel={onClose}
      className="m-auto w-[min(32rem,calc(100vw-24px))] rounded-2xl bg-surface p-6 text-ink2 backdrop:bg-black/60"
    >
      <h2 id="cookie-title" className="m-0 text-[22px] font-semibold">Cookie preferences</h2>
      <p className="mt-2 text-[15px] leading-[1.5] text-ink2/75">Choose which optional cookies we may use. You can change this at any time from the link at the bottom of every page.</p>
      <div className="mt-4">
        {row("Essential", "Keeps the site working, for example remembering this choice. Always on.", true)}
        {row("Analytics", "Helps us understand which pages are useful (Google Analytics).", analytics, setAnalytics)}
        {row("Advertising", "Measures our ads and lets us report form sign-ups to Meta.", ads, setAds)}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            saveConsent(analytics, ads);
            onClose();
          }}
          className="min-h-11 flex-1 rounded-full bg-ink2 px-5 font-semibold text-paper"
        >
          Save choices
        </button>
        <button type="button" onClick={onClose} className="min-h-11 rounded-full border border-ink2/40 px-5 font-semibold">
          Cancel
        </button>
      </div>
    </dialog>
  );
}

function ChatWidget() {
  const [asked, setAsked] = useState<number[]>([]);
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
  }, [asked]);
  return (
    <div role="dialog" aria-label="Scripted demo chat" className="w-[min(22rem,calc(100vw-24px))] animate-pop overflow-hidden rounded-2xl border border-paper/15 bg-ink shadow-[0_30px_70px_rgba(0,0,0,.6)]">
      <div className="bg-forest px-4 py-3.5">
        <p className="m-0 font-semibold">Scripted demo</p>
        <p className="m-0 mt-0.5 text-sm text-paper/80">Sample clothing store. Answers are pre-written examples.</p>
      </div>
      <div ref={scroller} aria-live="polite" className="flex max-h-80 min-h-[180px] flex-col gap-2.5 overflow-y-auto p-4 text-[15px] leading-normal">
        <p className="m-0 max-w-[88%] self-start rounded-[14px_14px_14px_4px] bg-panel px-3.5 py-2.5">Choose a question a customer might ask.</p>
        {asked.map((i, n) => (
          <div key={n} className="contents">
            <p className="m-0 max-w-[82%] self-end rounded-[14px_14px_4px_14px] bg-paper px-3.5 py-2.5 text-ink">{demoQA[i][0]}</p>
            <p className={cx("m-0 max-w-[88%] self-start rounded-[14px_14px_14px_4px] px-3.5 py-2.5", i === HANDOFF_ANSWER ? "bg-panel" : "bg-teal text-ink")}>{demoQA[i][1]}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5 border-t border-paper/10 p-3">
        {demoQA.map(([q], i) => (
          <button key={q} type="button" onClick={() => setAsked((a) => [...a, i].slice(-3))} className="min-h-10 rounded-full border border-paper/25 px-3 text-sm hover:border-teal">
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
