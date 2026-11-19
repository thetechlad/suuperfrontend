"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { footer, legalLinks, shared } from "@/content/site";
import { LogoMark } from "@/components/ui";
import { openPreferences } from "./consent";

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const cls = "inline-flex min-h-9 items-center text-[15px] text-paper/80 hover:text-paper";
  return href.startsWith("http") ? (
    <a href={href} className={cls}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

function LegalRow() {
  return (
    <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-x-6 gap-y-2 border-t border-paper/10 px-5 py-6 text-sm text-paper/72 sm:px-6">
      <span>© 2026 Suuper</span>
      {legalLinks.map(([l, h]) => (
        <Link key={h} href={h} className="hover:text-paper">
          {l}
        </Link>
      ))}
      <button type="button" onClick={openPreferences} className="underline underline-offset-4 hover:text-paper">
        Cookie preferences
      </button>
      <span className="sm:ml-auto">Prices in USD</span>
    </div>
  );
}

export function Footer() {
  const pathname = usePathname();
  // The demo page keeps a short footer so the form stays the focus.
  if (pathname === "/demo") {
    return (
      <footer className="border-t border-paper/10">
        <LegalRow />
      </footer>
    );
  }
  return (
    <footer className="border-t border-paper/10">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 pt-14 pb-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]">
        <div>
          <p className="m-0 flex items-center gap-2.5 text-[22px] font-bold tracking-[-.03em]">
            <LogoMark className="size-7" />
            suuper
          </p>
          <p className="mt-4 max-w-[22rem] text-[15.5px] leading-[1.55] text-paper/80">{shared.footerDescription}</p>
        </div>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {footer.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="m-0 text-sm font-semibold text-paper">{c.title}</p>
              <ul className="m-0 mt-3 list-none p-0">
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    <FooterLink href={href}>{label}</FooterLink>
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
