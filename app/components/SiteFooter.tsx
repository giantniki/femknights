"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CAMPAIGN, CONTACT, NAV_LINKS } from "../content";

export default function SiteFooter() {
  const pathname = usePathname();
  // The donate flow is a focused checkout — no marketing footer there.
  if (pathname?.startsWith("/donate")) return null;

  return (
    <footer id="contact" className="contact">
      <div className="container">
        <p className="eyebrow">
          Opening {CAMPAIGN.opens} · {CAMPAIGN.venue}
        </p>
        <h2>{CAMPAIGN.title}</h2>
        <Link className="contact-mail" href="/donate">
          {CAMPAIGN.callToAction}
          <span className="contact-arrow" aria-hidden="true">
            ↗
          </span>
        </Link>

        <ul className="footer-contact">
          <li>
            <span>Email</span>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </li>
          <li>
            <span>Tel</span>
            <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>{CONTACT.phone}</a>
          </li>
          <li>
            <span>Insta</span>
            <a
              href={`https://www.instagram.com/${CONTACT.instagram}/`}
              target="_blank"
              rel="noopener noreferrer"
            >
              @{CONTACT.instagram}
            </a>
          </li>
        </ul>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {CAMPAIGN.studio} — {CAMPAIGN.title},{" "}
            {CAMPAIGN.venue}
          </span>
          <div className="footer-links">
            {NAV_LINKS.filter((l) => l.href !== "/").map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
