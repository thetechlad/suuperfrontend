"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { APP_LOGIN, DEMO, nav } from "@/content/site";
import type { NavItem } from "@/content/types";
import { cx, Logo } from "@/components/ui";

type Menu = "product" | "solutions" | null;

function Caret({ open }: { open: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 12 12" className={cx("size-3 transition-transform", open && "rotate-180")}>
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MenuPanel({ id, items, cols }: { id: string; items: NavItem[]; cols: 2 | 3 }) {
  return (
    <div id={id} className="absolute top-full left-1/2 w-max -translate-x-1/2 pt-2">
      <ul className={cx("m-0 grid list-none gap-1 rounded-2xl border border-paper/12 bg-panel p-3 shadow-[0_30px_70px_rgba(0,0,0,.55)]", cols === 3 ? "grid-cols-3" : "grid-cols-2")}>
        {items.map((n) => (
          <li key={n.href} className="w-[15.5rem]">
            <Link href={n.href} className="block rounded-xl px-3.5 py-3 hover:bg-paper/6 focus-visible:bg-paper/6">
              <span className="block text-[15.5px] font-semibold text-paper">{n.label}</span>
              <span className="mt-1 block text-sm leading-snug text-paper/72">{n.desc}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// The theme lives on <html data-theme>, set before paint by the root layout's script.
const themeListeners = new Set<() => void>();
const subscribeTheme = (cb: () => void) => {
  themeListeners.add(cb);
  return () => themeListeners.delete(cb);
};
const readTheme = () => document.documentElement.dataset.theme ?? "dark";

function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "dark");
  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("suuper-theme", next);
    } catch {}
    themeListeners.forEach((cb) => cb());
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
      className="grid size-11 flex-none place-items-center rounded-full border border-paper/25 text-paper hover:border-paper"
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path
          d={
            theme === "light"
              ? "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"
              : "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M12 1v2 M12 21v2 M4.2 4.2l1.4 1.4 M18.4 18.4l1.4 1.4 M1 12h2 M21 12h2 M4.2 19.8l1.4-1.4 M18.4 5.6l1.4-1.4"
          }
        />
      </svg>
    </button>
  );
}

const productPaths = nav.product.map((n) => n.href);

export function Header() {
  const pathname = usePathname();
  const [menu, setMenu] = useState<Menu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Close menus whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!menu) return;
    const onDoc = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setMenu(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  useEffect(() => {
    if (!mobileOpen) return;
    const opener = menuButton.current;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [mobileOpen]);

  const linkClass = (on: boolean) => cx("flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-[15px] font-medium", on ? "text-teal" : "text-paper/85 hover:text-paper");
  const disclosure = (key: Exclude<Menu, null>, label: string, on: boolean, items: NavItem[], cols: 2 | 3) => (
    <li className="relative">
      <button type="button" aria-expanded={menu === key} aria-controls={"menu-" + key} onClick={() => setMenu(menu === key ? null : key)} className={linkClass(on || menu === key)}>
        {label} <Caret open={menu === key} />
      </button>
      {menu === key && <MenuPanel id={"menu-" + key} items={items} cols={cols} />}
    </li>
  );

  return (
    <>
      <header className="sticky top-0 z-80 border-b border-paper/10 bg-ink/85 backdrop-blur-[18px]">
        <div className="mx-auto flex max-w-[1240px] items-center gap-4 px-5 py-2.5 sm:px-6">
          <Logo />
          <nav ref={navRef} aria-label="Main" className="mx-auto hidden nav:block">
            <ul className="m-0 flex list-none items-center gap-0.5 p-0">
              {disclosure("product", "Product", productPaths.includes(pathname), nav.product, 2)}
              {disclosure("solutions", "Solutions", pathname.startsWith("/industries"), nav.solutions, 2)}
              {(
                [
                  ["Pricing", "/pricing"],
                  ["Agencies", "/agencies"],
                  ["Guides", "/resources"],
                ] as const
              ).map(([l, h]) => (
                <li key={h}>
                  <Link href={h} aria-current={pathname === h ? "page" : undefined} className={linkClass(pathname === h || pathname.startsWith(h + "/"))}>
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <span className="flex-1 nav:hidden" />
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="hidden sm:contents">
              <ThemeToggle />
            </span>
            <a href={APP_LOGIN} className="hidden min-h-11 items-center px-2 text-[15px] text-paper/85 hover:text-paper nav:inline-flex">
              Sign in
            </a>
            <Link href={DEMO} className="inline-flex min-h-11 items-center rounded-full bg-teal px-4 text-[15px] font-semibold whitespace-nowrap text-ink hover:bg-[#33cfb9] sm:px-5">
              Book a demo
            </Link>
            <button
              ref={menuButton}
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="grid size-11 place-items-center rounded-xl border border-paper/25 nav:hidden"
            >
              <svg aria-hidden viewBox="0 0 20 20" className="size-5">
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-95 overflow-y-auto bg-ink px-5 pt-3 pb-10">
          <div className="flex items-center gap-3 border-b border-paper/10 pb-3">
            <Logo />
            <span className="ml-auto sm:hidden">
              <ThemeToggle />
            </span>
            <button type="button" autoFocus aria-label="Close menu" onClick={() => setMobileOpen(false)} className="grid size-11 place-items-center rounded-xl border border-paper/25 text-lg sm:ml-auto">
              ✕
            </button>
          </div>
          <nav aria-label="Main">
            {[
              ["Product", nav.product],
              ["Solutions", nav.solutions],
            ].map(([title, items]) => (
              <div key={title as string}>
                <p className="mt-6 mb-1 text-sm font-semibold text-paper/72">{title as string}</p>
                <ul className="m-0 list-none p-0">
                  {(items as NavItem[]).map((n) => (
                    <li key={n.href}>
                      <Link href={n.href} className="flex min-h-12 items-center border-b border-paper/8 text-[17px] font-semibold">
                        {n.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <ul className="m-0 mt-6 list-none p-0">
              {[
                ["Pricing", "/pricing"],
                ["Agencies", "/agencies"],
                ["Guides", "/resources"],
              ].map(([l, h]) => (
                <li key={h}>
                  <Link href={h} className="flex min-h-12 items-center border-b border-paper/8 text-[20px] font-semibold">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <Link href={DEMO} className="flex min-h-12 items-center justify-center rounded-full bg-teal font-semibold text-ink">
              Book a demo
            </Link>
            <a href={APP_LOGIN} className="flex min-h-12 items-center justify-center rounded-full border border-paper/40 font-semibold">
              Sign in
            </a>
          </div>
        </div>
      )}
    </>
  );
}
