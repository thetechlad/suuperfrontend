"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DEMO, footer, legalLinks, shared } from "@/content/site";
import { LogoMark } from "@/components/ui";
import { openPreferences } from "./consent";

function LegalRow() {
  return (
    <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 border-t border-paper/8 px-6 pt-[18px] pb-[30px] font-mono text-[11px] tracking-[.08em] text-paper/60">
      <span className="flex flex-wrap items-center gap-[18px]">
        <span>© 2026 SUUPER.CC</span>
        {legalLinks.map(([l, h]) => (
          <Link key={h} href={h} className="hover:text-teal">
            {l.toUpperCase()}
          </Link>
        ))}
        <button type="button" onClick={openPreferences} className="border-0 bg-transparent p-0 font-mono text-[11px] tracking-[.08em] text-paper/60 underline underline-offset-4 hover:text-teal">
          COOKIE PREFERENCES
        </button>
      </span>
      <span>PRICES IN USD</span>
    </div>
  );
}

export function Footer() {
  const pathname = usePathname();
  // The demo page keeps a short footer so the form stays the focus.
  if (pathname === "/demo") {
    return (
      <footer className="mt-10 border-t border-paper/8">
        <LegalRow />
      </footer>
    );
  }
  return (
    <footer className="mt-10 border-t border-paper/8">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-11 px-6 pt-16 pb-10">
        <div className="min-w-0 border-b border-paper/8 pb-9">
          <p className="m-0 flex items-center gap-2.5 font-display text-xl font-bold">
            <LogoMark className="size-[26px]" />
            suuper
          </p>
          <p className="mt-[18px] font-display text-[22px] font-semibold tracking-[-.02em]">AI employees for modern businesses.</p>
          <p className="mt-2.5 max-w-[24em] text-sm leading-relaxed text-paper/65">{shared.footerDescription}</p>
          <Link href={DEMO} className="mt-5 inline-block rounded-full bg-teal px-[22px] py-3 text-sm font-semibold text-ink">
            Book a demo
          </Link>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-8">
          {footer.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="mb-3.5 font-mono text-[11px] tracking-[.12em] text-paper/55">{c.title.toUpperCase()}</p>
              <ul className="m-0 flex list-none flex-col gap-[9px] p-0">
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    {href.startsWith("http") ? (
                      <a href={href} className="text-sm text-paper/75 hover:text-teal">
                        {label}
                      </a>
                    ) : (
                      <Link href={href} className="text-sm text-paper/75 hover:text-teal">
                        {label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <LegalRow />
    </footer>
  );
}
