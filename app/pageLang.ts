import { getCopy } from "./copy";
import { isLang, localize, type Lang } from "./i18n";

type Params = Promise<{ lang: string }>;

/** A page's language and texts, from its address. */
export async function pageCopy(params: Params) {
  const { lang: raw } = await params;
  const lang: Lang = isLang(raw) ? raw : "en";
  return { lang, c: getCopy(lang) };
}

/**
 * A page's title plus its address in both languages, so search engines
 * know /story and /nl/story are the same page.
 */
export async function pageMeta(
  params: Params,
  path: string,
  title?: (c: ReturnType<typeof getCopy>) => string
) {
  const { lang, c } = await pageCopy(params);
  return {
    ...(title ? { title: title(c) } : {}),
    alternates: {
      canonical: localize(lang, path),
      languages: { en: localize("en", path), nl: localize("nl", path) },
    },
  };
}
