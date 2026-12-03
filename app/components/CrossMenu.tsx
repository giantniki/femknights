"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "./LangLink";
import LangSwitch from "./LangSwitch";
import { useCopy, usePagePath } from "./LangContext";

/**
 * The cross menu in the top right corner (briefing).
 * The diana is the donation button, so navigation lives here instead.
 */
export default function CrossMenu() {
  const [open, setOpen] = useState(false);
  const { NAV_LINKS, CAMPAIGN, UI } = useCopy();
  const pathname = usePagePath();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.dataset.menu = "open";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      delete document.body.dataset.menu;
    };
  }, [open, close]);

  // The donate flow has its own close affordance in the header.
  if (pathname.startsWith("/donate")) return null;

  return (
    <div className="crossmenu" data-open={open}>
      <button
        type="button"
        className="cross-btn"
        aria-label={open ? UI.menu.close : UI.menu.open}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="cross-icon" aria-hidden="true">
          <span />
          <span />
        </span>
      </button>

      <div className="cross-panel" hidden={!open}>
        <nav className="cross-nav" aria-label={UI.menu.nav}>
          {NAV_LINKS.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className={pathname === l.href ? "is-active" : undefined}
              style={{ transitionDelay: `${0.06 + i * 0.04}s` }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <p className="cross-foot">
          {UI.menu.foot(CAMPAIGN.title, CAMPAIGN.opens, CAMPAIGN.venue)}
          <LangSwitch className="cross-lang" />
        </p>
      </div>
    </div>
  );
}
