"use client";

import { useCopy, usePagePath } from "@/app/components/LangContext";

const HREFS = ["/donate", "/donate/thank-you", "/donate/pay"];

export default function StepBar() {
  const { UI } = useCopy();
  const STEPS = HREFS.map((href, i) => ({ href, label: UI.donate.steps[i] }));
  const pathname = usePagePath();
  const found = STEPS.findIndex((s) => s.href === pathname);
  // The thank-you page after payment shows every step as done.
  const current =
    pathname === "/donate/complete" ? STEPS.length : found < 0 ? 0 : found;

  return (
    <ol className="stepbar container" aria-label={UI.donate.progress}>
      {STEPS.map((s, i) => (
        <li
          key={s.href}
          className={
            "stepbar-item" +
            (i < current ? " is-done" : "") +
            (i === current ? " is-current" : "")
          }
        >
          <span className="stepbar-dot">{i < current ? "✓" : i + 1}</span>
          <span className="stepbar-label">{s.label}</span>
        </li>
      ))}
    </ol>
  );
}
