import * as en from "./content";
import * as nl from "./content-nl";
import type { Lang } from "./i18n";

/** Everything the site says, in one language. */
export type Copy = typeof en;

// The Dutch file must offer everything the English one does, in the same
// shape: if a text is missing there, the site does not build.
const NL: Copy = nl;

export function getCopy(lang: Lang): Copy {
  return lang === "nl" ? NL : en;
}
