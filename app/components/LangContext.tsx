"use client";

import { createContext, useContext, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getCopy, type Copy } from "../copy";
import { localize, stripLang, type Lang } from "../i18n";

const Ctx = createContext<Lang>("en");

/** Set once in the layout, from the page's address. */
export function LangProvider({
  lang,
  children,
}: {
  lang: Lang;
  children: React.ReactNode;
}) {
  return <Ctx.Provider value={lang}>{children}</Ctx.Provider>;
}

export function useLang(): Lang {
  return useContext(Ctx);
}

/** The texts in the current page's language. */
export function useCopy(): Copy {
  return getCopy(useLang());
}

/** The current address without its language: /nl/story → /story. */
export function usePagePath(): string {
  return stripLang(usePathname());
}

/** router.push / replace that stay in the current language. */
export function useLangRouter() {
  const lang = useLang();
  const router = useRouter();
  return useMemo(
    () => ({
      push: (href: string) => router.push(localize(lang, href)),
      replace: (href: string) => router.replace(localize(lang, href)),
    }),
    [lang, router]
  );
}
