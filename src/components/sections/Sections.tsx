import type { Section } from "@/content/types";
import {
  Annotated,
  Article,
  AvailabilityTable,
  Callout,
  CtaBand,
  Faq,
  Features,
  GuidesIndex,
  Legal,
  PageHero,
  ProductVideo,
  Shot,
  Steps,
  Strip,
} from "./blocks";
import { Book } from "./Book";
import { Apply, AppTabs, Catalog, Contact, Pricing, Walk } from "./interactive";

function SectionView({ s, path }: { s: Section; path: string }) {
  switch (s.type) {
    case "pagehero": return <PageHero s={s} />;
    case "strip": return <Strip s={s} />;
    case "features": return <Features s={s} />;
    case "steps": return <Steps s={s} />;
    case "walk": return <Walk s={s} />;
    case "annotated": return <Annotated s={s} />;
    case "shot": return <Shot s={s} />;
    case "video": return <ProductVideo s={s} />;
    case "availability": return <AvailabilityTable s={s} />;
    case "catalog": return <Catalog s={s} />;
    case "apptabs": return <AppTabs s={s} />;
    case "callout": return <Callout s={s} />;
    case "faq": return <Faq s={s} />;
    case "cta": return <CtaBand s={s} />;
    case "guides": return <GuidesIndex s={s} />;
    case "article": return <Article s={s} />;
    case "legal": return <Legal s={s} path={path} />;
    case "pricing": return <Pricing title={s.title} body={s.body} />;
    case "book": return <Book s={s} />;
    case "contact": return <Contact s={s} />;
    case "apply": return <Apply s={s} />;
  }
}

export function Sections({ sections, path }: { sections: Section[]; path: string }) {
  return (
    <>
      {sections.map((s, i) => (
        <SectionView key={s.id ?? i} s={s} path={path} />
      ))}
    </>
  );
}
