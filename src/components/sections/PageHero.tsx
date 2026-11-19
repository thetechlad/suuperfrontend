import type { Cta, PageHeroSection } from "@/content/types";
import { Accent, CtaLink, splitTitle, Underline } from "@/components/ui";
import { BrowserFrame, ExchangeCard } from "./blocks";
import { HeroBackdrop, orbitPos } from "./Hero";
import { HeroCanvas } from "./HeroCanvas";
import { ProductLoop } from "./ProductLoop";

// On the dark hero the first CTA is teal and the rest are outlined.
const heroCta = (c: Cta, i: number): Cta => ({ ...c, variant: i === 0 ? "primary" : "outline" });

/** The original page hero: centred headline with an underlined serif accent, over the grid backdrop. */
export function PageHero({ s }: { s: PageHeroSection }) {
  const [a, b] = splitTitle(s.title);
  const v = s.visual;
  return (
    <section className="p-4">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] border border-paper/8 bg-ink text-paper">
        <HeroBackdrop />
        <HeroCanvas className="opacity-12" />
        {s.orbit?.map((label, i) => (
          <span
            key={label}
            aria-hidden
            className={`absolute hidden animate-float rounded-full border border-paper/14 bg-paper/5 px-3 py-2 font-mono text-[10.5px] tracking-[.12em] text-paper/80 shadow-[0_14px_30px_rgba(14,18,16,.3)] backdrop-blur-[8px] lg:inline ${orbitPos[i % orbitPos.length]}`}
            style={{ animationDelay: `-${i * 0.8}s` }}
          >
            {label}
          </span>
        ))}
        <div className="relative flex flex-col items-center px-6 pt-20 pb-16 text-center">
          {s.eyebrow && (
            <p className="mb-7 inline-flex animate-[pop_.6s_both] items-center gap-2.5 rounded-full border border-paper/14 bg-paper/5 px-4 py-2 text-[13px] text-paper">
              <span className="size-[7px] rounded-full bg-teal" />
              {s.eyebrow}
            </p>
          )}
          <h1 className="m-0 max-w-[13em] animate-[pop_.7s_.1s_both] text-balance font-display text-[clamp(40px,6.6vw,96px)] leading-[.92] font-semibold tracking-[-.05em]">
            {a}
            <Accent className="relative inline-block">
              {b}
              <Underline />
            </Accent>
          </h1>
          <p className="mt-[26px] max-w-[34em] animate-[pop_.7s_.2s_both] text-pretty text-[clamp(17px,1.6vw,20px)] leading-normal text-paper/72">{s.body}</p>
          {s.ctas.length > 0 && (
            <div className="mt-8 flex animate-[pop_.7s_.3s_both] flex-wrap justify-center gap-3">
              {s.ctas.map((c, i) => (
                <CtaLink key={c.label} cta={heroCta(c, i)} />
              ))}
            </div>
          )}
          {s.note && <p className="mt-[18px] font-mono text-[11.5px] tracking-[.08em] text-paper/55">{s.note.toUpperCase()}</p>}
          {v?.kind === "exchange" && (
            <div className="mt-14 w-full max-w-[520px] animate-[pop_.8s_.45s_both]">
              <ExchangeCard exchange={v.exchange} />
            </div>
          )}
          {v?.kind === "loop" && (
            <div className="mt-14 w-full max-w-[1040px] animate-[pop_.8s_.45s_both] text-left">
              <ProductLoop loop={v.loop} priority />
              <p className="mt-3 text-center font-mono text-[10.5px] tracking-[.1em] text-paper/55">REAL SCREENS · DEMO WORKSPACE WITH SAMPLE DATA</p>
            </div>
          )}
          {v?.kind === "screen" && (
            <div className="mt-14 w-full max-w-[900px] animate-[pop_.8s_.45s_both] text-left">
              <BrowserFrame screen={v.screen} priority />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
