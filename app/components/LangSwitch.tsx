"use client";

import Link from "./LangLink";
import { useCopy, useLang, usePagePath } from "./LangContext";

/** "NL" on an English page, "EN" on a Dutch one: the same page, other language. */
export default function LangSwitch({ className }: { className?: string }) {
  const lang = useLang();
  const { UI } = useCopy();
  const path = usePagePath();
  return (
    <Link
      href={path}
      lang={lang === "en" ? "nl" : "en"}
      hrefLang={lang === "en" ? "nl" : "en"}
      className={"lang-switch" + (className ? ` ${className}` : "")}
      aria-label={UI.switchTo.aria}
    >
      {UI.switchTo.label}
    </Link>
  );
}
