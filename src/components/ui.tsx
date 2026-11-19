import Image from "next/image";
import Link from "next/link";
import type { Cta, Tone } from "@/content/types";

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function LogoMark({ className = "size-7" }: { className?: string }) {
  return <Image src="/logos/suuper.png" alt="" aria-hidden width={128} height={128} className={cx("inline-block flex-none", className)} />;
}

export function Logo() {
  return (
    <Link href="/" aria-label="Suuper home" className="flex items-center gap-2.5 text-xl font-bold tracking-[-.03em] text-paper">
      <LogoMark className="size-[26px]" />
      suuper
    </Link>
  );
}

/** Links that leave the site (or are plain anchors) use <a>; everything else uses next/link. */
function Href({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  if (href.startsWith("http")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

const buttonBase =
  "inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-[15.5px] font-semibold whitespace-nowrap transition-[background-color,border-color,color] duration-150";

/**
 * One filled mint primary button with dark text; secondary actions are outlined.
 * `tone` is the surface the button sits on.
 */
export function Button({ cta, tone = "dark", className }: { cta: Cta; tone?: Tone; className?: string }) {
  const primary = (cta.variant ?? "primary") === "primary";
  return (
    <Href
      href={cta.href}
      className={cx(
        buttonBase,
        primary
          ? "bg-teal text-ink hover:bg-[#33cfb9]"
          : tone === "light"
            ? "border border-ink2/45 text-ink2 hover:border-ink2"
            : "border border-paper/45 text-paper hover:border-paper",
        className,
      )}
    >
      {cta.label}
    </Href>
  );
}

export function Buttons({ ctas, tone = "dark", className }: { ctas: Cta[]; tone?: Tone; className?: string }) {
  if (!ctas.length) return null;
  return (
    <div className={cx("flex flex-wrap gap-3", className)}>
      {ctas.map((c) => (
        <Button key={c.label} cta={c} tone={tone} />
      ))}
    </div>
  );
}

/** Inline text link with an arrow, for "Explore …" links inside sections. */
export function TextLink({ cta, tone = "dark" }: { cta: Cta; tone?: Tone }) {
  return (
    <Href
      href={cta.href}
      className={cx(
        "inline-flex items-center gap-1.5 font-semibold underline decoration-1 underline-offset-4",
        tone === "light" ? "text-mint-deep decoration-mint-deep/40 hover:decoration-mint-deep" : "text-teal decoration-teal/40 hover:decoration-teal",
      )}
    >
      {cta.label}
      <span aria-hidden>→</span>
    </Href>
  );
}

export function Eyebrow({ children, tone = "dark", className }: { children: React.ReactNode; tone?: Tone; className?: string }) {
  return <p className={cx("text-sm font-semibold", tone === "light" ? "text-mint-deep" : "text-teal", className)}>{children}</p>;
}

/** Section surface: dark (default page) or a light reading surface. */
export function Surface({ tone = "dark", id, children, className }: { tone?: Tone; id?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={cx(tone === "light" ? "surface-light bg-surface text-ink2" : "border-t border-paper/8 text-paper", className)}>
      <div className="mx-auto max-w-[1180px] px-5 py-14 sm:px-6 md:py-24">{children}</div>
    </section>
  );
}

export function H2({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h2 className={cx("text-balance text-[clamp(30px,3.4vw,40px)] leading-[1.12] font-semibold tracking-[-.025em]", className)}>{children}</h2>;
}

export const muted = (tone: Tone = "dark") => (tone === "light" ? "text-ink2/75" : "text-paper/72");

/** Small "Sample data" label used beside every sample conversation and record. */
export function SampleTag({ children = "Sample data", tone = "dark" }: { children?: React.ReactNode; tone?: Tone }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold",
        tone === "light" ? "bg-ink2/8 text-ink2" : "bg-paper/10 text-paper",
      )}
    >
      {children}
    </span>
  );
}

const field = "w-full rounded-xl border px-3.5 py-3 text-[15.5px] outline-none";
export const inputClass = {
  dark: cx(field, "border-paper/25 bg-ink text-paper placeholder:text-paper/45 focus:border-teal"),
  light: cx(field, "border-ink2/25 bg-white text-ink2 placeholder:text-ink2/50 focus:border-mint-deep"),
};
