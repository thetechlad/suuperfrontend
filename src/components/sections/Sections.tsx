import type { Section } from "@/content/types";
import {
  Annotated,
  Article,
  AvailabilityTable,
  type Band,
  Callout,
  CtaBand,
  Faq,
  Features,
  GuidesIndex,
  Legal,
  OHero,
  ProductVideo,
  Shot,
  Steps,
} from "./blocks";
import { Book } from "./Book";
import { Apply, AppTabs, Catalog, Contact, Pricing, Showcase, Walk, Worksheet } from "./interactive";
import { PageHero } from "./PageHero";

/** Full-bleed sections that don't take part in the alternating plain/dotted bands. */
const bandless = new Set<Section["type"]>(["ohero", "pagehero", "strip", "cta", "pricing", "contact", "article", "legal", "book"]);
/** Sections that carry a numbered kicker pill. */
const numbered = new Set<Section["type"]>(["features", "steps", "walk", "annotated", "shot", "video", "availability", "catalog", "apptabs", "guides", "apply", "showcase", "worksheet"]);

/** Kicker text for the numbered pill: the section's eyebrow, else a label for its kind. */
function kickerOf(s: Section): string {
  if ("eyebrow" in s && s.eyebrow) return s.eyebrow.toUpperCase();
  switch (s.type) {
    case "features": return "WHAT IT DOES";
    case "steps": return "HOW IT WORKS";
    case "shot":
    case "annotated": return s.screen.label.toUpperCase();
    case "walk": return "THE PRODUCT";
    case "catalog": return "INTEGRATIONS";
    case "apptabs": return "READY-MADE APPS";
    default: return "";
  }
}

function SectionView({ s, band, num, path }: { s: Section; band: Band; num: string; path: string }) {
  const kicker = kickerOf(s);
  switch (s.type) {
    case "ohero": return <OHero s={s} />;
    case "pagehero": return <PageHero s={s} />;
    case "strip": return null;
    case "features": return <Features s={s} band={band} num={num} kicker={kicker} />;
    case "steps": return <Steps s={s} band={band} num={num} kicker={kicker} />;
    case "walk": return <Walk s={s} band={band} num={num} kicker={kicker} />;
    case "worksheet": return <Worksheet s={s} band={band} num={num} kicker={kicker} />;
    case "showcase": return <Showcase s={s} band={band} num={num} kicker={kicker} />;
    case "annotated": return <Annotated s={s} band={band} num={num} kicker={kicker} />;
    case "shot": return <Shot s={s} band={band} num={num} kicker={kicker} />;
    case "video": return <ProductVideo s={s} band={band} num={num} />;
    case "availability": return <AvailabilityTable s={s} band={band} num={num} />;
    case "catalog": return <Catalog s={s} band={band} num={num} kicker={kicker} />;
    case "apptabs": return <AppTabs s={s} band={band} num={num} kicker={kicker} />;
    case "callout": return <Callout s={s} band={band} num={num} />;
    case "faq": return <Faq s={s} band={band} />;
    case "cta": return <CtaBand s={s} />;
    case "guides": return <GuidesIndex s={s} band={band} num={num} />;
    case "article": return <Article s={s} />;
    case "legal": return <Legal s={s} path={path} />;
    case "pricing": return <Pricing title={s.title} body={s.body} />;
    case "book": return <Book s={s} />;
    case "contact": return <Contact s={s} />;
    case "apply": return <Apply s={s} band={band} num={num} />;
  }
}

export function Sections({ sections, path }: { sections: Section[]; path: string }) {
  let k = 0;
  let n = 0;
  return (
    <>
      {sections.map((s, idx) => {
        if (!bandless.has(s.type)) k++;
        const band: Band = k % 2 === 0 ? "band-dotted" : "band-plain";
        if (numbered.has(s.type) || (s.type === "callout" && s.eyebrow)) n++;
        const num = (n < 10 ? "0" : "") + n;
        return (
          <div key={s.id ?? idx} className="animate-[fadein_.45s_both]">
            <SectionView s={s} band={band} num={num} path={path} />
          </div>
        );
      })}
    </>
  );
}
