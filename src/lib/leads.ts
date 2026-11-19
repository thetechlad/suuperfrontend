"use client";

// Client side of website lead capture (see src/app/api/lead/route.ts).

import { adsAllowed, consentValue } from "@/components/site/consent";
import { trackConversion } from "@/components/site/Tracking";

const UTM_KEY = "suuper-utm";
const ENTRY_KEY = "suuper-entry";
const CTA_KEY = "suuper-cta";
const UTM_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid", "ref"];

/** Remembers the first campaign parameters a visitor arrived with, for this browser session. */
export function captureUtm() {
  try {
    if (!sessionStorage.getItem(ENTRY_KEY)) sessionStorage.setItem(ENTRY_KEY, location.pathname + location.search);
    if (sessionStorage.getItem(UTM_KEY)) return;
    const q = new URLSearchParams(location.search);
    const utm = Object.fromEntries(UTM_PARAMS.filter((k) => q.get(k)).map((k) => [k, q.get(k) as string]));
    if (Object.keys(utm).length) sessionStorage.setItem(UTM_KEY, JSON.stringify(utm));
  } catch {}
}

/**
 * Remembers which page and button led a visitor to the demo form or the agency application,
 * so the lead carries its buyer context even after navigation.
 */
export function captureCtaContext() {
  const onClick = (e: MouseEvent) => {
    const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname !== "/demo" && url.hash !== "#apply") return;
    try {
      sessionStorage.setItem(CTA_KEY, JSON.stringify({ fromPage: location.pathname, cta: (a.textContent ?? "").trim().slice(0, 80) }));
    } catch {}
  };
  document.addEventListener("click", onClick, { capture: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
}

function savedContext(): Record<string, string> {
  try {
    return { entryPage: sessionStorage.getItem(ENTRY_KEY) ?? "", ...JSON.parse(sessionStorage.getItem(CTA_KEY) ?? "{}") };
  } catch {
    return {};
  }
}

function savedUtm(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(UTM_KEY) ?? "{}");
  } catch {
    return {};
  }
}

export type LeadSource = "demo" | "contact" | "apply";

/** Sends a form's fields (plus any extras) to the lead endpoint. Throws with a readable message on failure. */
export async function submitLead(source: LeadSource, form: HTMLFormElement, extra: Record<string, string> = {}) {
  const fields: Record<string, string> = {};
  let hp = "";
  new FormData(form).forEach((v, k) => {
    if (typeof v !== "string") return;
    if (k === "hp") hp = v;
    else fields[k] = v;
  });
  const res = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ source, page: location.pathname, fields: { ...savedContext(), ...fields, ...extra }, utm: savedUtm(), hp, consent: adsAllowed(consentValue()) }),
  }).catch(() => null);
  if (!res) throw new Error("Network error. Check your connection and try again.");
  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(data?.error ?? "Something went wrong. Please try again.");
  }
  trackConversion("generate_lead", { source });
}

/** Hidden field that bots fill in and people don't. Put one inside every lead form. */
export const honeypotProps = {
  name: "hp",
  tabIndex: -1,
  autoComplete: "off",
  "aria-hidden": true,
  className: "absolute left-[-9999px] h-px w-px opacity-0",
} as const;
