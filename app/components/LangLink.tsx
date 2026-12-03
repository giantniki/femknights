"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { localize } from "../i18n";
import { useLang } from "./LangContext";

/**
 * next/link that keeps the visitor in their language: on a Dutch page,
 * href="/story" goes to /nl/story. Pass `lang` to link to the other one.
 */
export default function LangLink({
  href,
  lang,
  ...rest
}: Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  lang?: "en" | "nl";
}) {
  const current = useLang();
  return <Link href={localize(lang ?? current, href)} {...rest} />;
}
