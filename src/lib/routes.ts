import { guides, industryKeys, seoCopy, topLevelPages } from "@/content/site";

export const SITE_URL = "https://suuper.cc";

export const [HOME_TITLE, HOME_DESCRIPTION] = seoCopy.home;

/** Pages whose content duplicates another page; they canonicalise to it and stay out of the sitemap. */
export const duplicateOf: Record<string, string> = {};

/** Public marketing pages, in sitemap order. */
export const publicPaths: string[] = [
  "/",
  ...topLevelPages.map((p) => "/" + p).filter((p) => !(p in duplicateOf)),
  "/industries",
  ...industryKeys.map((s) => "/industries/" + s),
  "/resources",
  ...guides.map((g) => "/resources/" + g.slug),
];

/** Every page path the site serves, including ones kept out of search. Anything else is a 404. */
export const knownPaths = new Set<string>([...publicPaths, ...Object.keys(duplicateOf)]);
