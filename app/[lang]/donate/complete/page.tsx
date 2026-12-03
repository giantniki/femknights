"use client";

import { useEffect, useState } from "react";
import Link from "@/app/components/LangLink";
import Target from "@/app/components/Target";
import { useCopy, useLang } from "@/app/components/LangContext";
import { useDonate } from "../DonateContext";

type Snapshot = {
  name: string;
  amount: number | null;
  blankCheque: boolean;
  frequency: string;
  message: string;
  rewardName?: string;
  rings: number;
  filled: boolean;
};

export default function CompleteStep() {
  const donate = useDonate();
  const lang = useLang();
  const { CAMPAIGN, REWARDS, THANK_YOU, UI } = useCopy();
  const [snap, setSnap] = useState<Snapshot | null>(null);

  useEffect(() => {
    // Donorbox's "redirect after donation" can open this page inside its own
    // embedded iframe; lift it out to the full window.
    if (window.top && window.top !== window.self) {
      window.top.location.href = window.location.href;
    }
  }, []);

  // Once the choice is read back from sessionStorage, snapshot the details,
  // then clear state so a refresh/back is clean. Donorbox's redirect may also
  // pass first_name / amount, used when the session is gone.
  // Donorbox always lands on the English page; a Dutch donor moves on to
  // the Dutch one before anything is read or cleared.
  const toDutch = donate.hydrated && donate.lang === "nl" && lang === "en";
  useEffect(() => {
    if (toDutch && window.top === window.self) {
      window.location.replace(`/nl/donate/complete${window.location.search}`);
    }
  }, [toDutch]);

  useEffect(() => {
    if (!donate.hydrated || snap || toDutch) return;
    const q = new URLSearchParams(window.location.search);
    const reward = REWARDS.find((r) => r.id === donate.tierId) ?? null;
    const qAmount = Number(q.get("amount"));
    setSnap({
      name: donate.name || q.get("first_name") || "",
      amount: donate.amount ?? (qAmount > 0 ? qAmount : null),
      blankCheque: donate.blankCheque,
      frequency: donate.frequency,
      message: donate.message,
      rewardName: reward?.name,
      rings: reward?.rings ?? 3,
      filled: reward?.filledCenter ?? true,
    });
  }, [donate, snap, toDutch]);

  const { reset } = donate;
  useEffect(() => {
    if (!snap) return;
    const t = window.setTimeout(reset, 400);
    return () => window.clearTimeout(t);
  }, [snap, reset]);

  if (!snap) return null;
  const s = snap;

  const gift = s.blankCheque
    ? UI.donate.blank
    : `€${s.amount}${s.frequency === "monthly" ? UI.donate.perMonth(CAMPAIGN.monthlyMonths) : ""}`;

  return (
    <section className="thankyou">
      <div className="thankyou-target">
        <Target
          rings={s.rings}
          filledCenter={s.filled}
          size={140}
          strokeRatio={0.5}
        />
      </div>

      <p className="step-kicker">
        {UI.complete.inRoom(s.name)}
      </p>
      <h1 className="thankyou-title">{THANK_YOU.title}</h1>
      {THANK_YOU.paras.map((p) => (
        <p className="thankyou-lead" key={p}>
          {p}
        </p>
      ))}

      {s.rewardName && (
        <div className="thankyou-receipt">
          <span>
            {s.rewardName} · {gift}
          </span>
        </div>
      )}

      {s.message && (
        <blockquote className="thankyou-message">
          <span>{s.message}</span>
          {s.name && <cite>{s.name}</cite>}
        </blockquote>
      )}

      <p className="thankyou-signature">
        {THANK_YOU.closing}
        <br />
        {THANK_YOU.signature}
      </p>

      <div className="step-actions center">
        <Link href="/" className="btn btn-dark btn-lg">
          {UI.complete.home}
        </Link>
        <Link href="/academy" className="btn btn-ghost btn-lg">
          {UI.complete.academy}
        </Link>
      </div>
    </section>
  );
}
