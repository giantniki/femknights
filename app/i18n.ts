/**
 * Two languages: English lives at the plain addresses (/story), Dutch under
 * /nl (/nl/story). middleware.ts maps the plain addresses onto app/[lang].
 */
export const LANGS = ["en", "nl"] as const;
export type Lang = (typeof LANGS)[number];

export const isLang = (v: string | undefined): v is Lang =>
  v === "en" || v === "nl";

/** The language a path belongs to: /nl and /nl/... are Dutch. */
export function langOf(path: string | null | undefined): Lang {
  return path === "/nl" || path?.startsWith("/nl/") ? "nl" : "en";
}

/**
 * The path without its language prefix: /nl/story → /story, /nl → /.
 * /en/... shows up while pages are pre-rendered (see middleware.ts).
 */
export function stripLang(path: string | null | undefined): string {
  if (!path) return "/";
  if (path === "/nl" || path === "/en") return "/";
  if (path.startsWith("/nl/") || path.startsWith("/en/")) return path.slice(3);
  return path;
}

/** Point a site link at the given language. Files and outside links pass. */
export function localize(lang: Lang, href: string): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  if (/^\/(img|video|_next)\//.test(href)) return href;
  const bare = stripLang(href);
  if (lang === "en") return bare;
  return bare === "/" ? "/nl" : bare.startsWith("/#") ? `/nl${bare.slice(1)}` : `/nl${bare}`;
}
