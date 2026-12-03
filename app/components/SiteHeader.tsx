"use client";

import Link from "./LangLink";
import LangSwitch from "./LangSwitch";
import { useCopy, usePagePath } from "./LangContext";

export default function SiteHeader() {
  const { CAMPAIGN, LOGO, UI } = useCopy();
  const path = usePagePath();
  const inDonate = path.startsWith("/donate");

  return (
    <header className="site-header">
      <div className="container">
        <Link className="logo" href="/" aria-label={CAMPAIGN.studio}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt={CAMPAIGN.studio} />
        </Link>

        {inDonate ? (
          <Link className="header-exit" href="/">
            {UI.header.close}
          </Link>
        ) : (
          <LangSwitch className="header-lang" />
        )}
      </div>
    </header>
  );
}
