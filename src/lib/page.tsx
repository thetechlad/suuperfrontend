import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Sections } from "@/components/sections/Sections";
import { getPage, seoCopy } from "@/content/site";
import { JsonLd, pageSchemas } from "@/lib/schema";
import { duplicateOf } from "@/lib/routes";

const OG_IMAGE = "/images/og-boutique.jpg";

/** Canonical URL, Open Graph and Twitter tags for one page. Titles come from the copy deck and are used as written. */
export function seo({ title, description, path, type = "website" }: { title: string; description: string; path: string; type?: "website" | "article" }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: duplicateOf[path] ?? path },
    openGraph: { title, description, url: path, type, siteName: "Suuper", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
  };
}

/** Renders a content page by key, or the 404 page when the key is unknown. */
export function ContentPage({ pageKey, path }: { pageKey: string; path: string }) {
  const sections = getPage(pageKey);
  if (!sections) notFound();
  return (
    <>
      <JsonLd data={pageSchemas(pageKey, path)} />
      <Sections sections={sections} path={path} />
    </>
  );
}

export function pageMetadata(pageKey: string, path: string): Metadata {
  const copy = seoCopy[pageKey];
  if (!copy) return {};
  return seo({ title: copy[0], description: copy[1], path, type: pageKey.startsWith("article-") ? "article" : "website" });
}
