"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "@/app/components/LangLink";
import Script from "next/script";
import { useCopy, useLangRouter } from "@/app/components/LangContext";
import { useDonate } from "../DonateContext";

export default function PayStep() {
  const {
    hydrated,
    tierId,
    amount,
    blankCheque,
    frequency,
    name,
    lastName,
    email,
  } = useDonate();
  const { CAMPAIGN, DONORBOX, REWARDS, UI } = useCopy();
  const router = useLangRouter();
  const reward = REWARDS.find((r) => r.id === tierId) ?? null;
  const [starting, setStarting] = useState(false);

  // Landed here without picking a room — send them back to choose one.
  // …or without their details: those are asked on the message step.
  useEffect(() => {
    if (!hydrated) return;
    if (!tierId) router.replace("/donate");
    else if (!email.trim() || !lastName.trim()) router.replace("/donate/thank-you");
  }, [hydrated, tierId, email, lastName, router]);

  // Donorbox's form with the gift already filled in. Built once from the
  // choice made on the previous steps, so the iframe never reloads mid-payment.
  const src = useMemo(() => {
    if (!hydrated || !DONORBOX.campaign) return null;
    const params = new URLSearchParams();
    if (!blankCheque && amount) params.set("amount", String(amount));
    if (frequency === "monthly") params.set("default_interval", "m");
    // Details are filled in so Donorbox's information step is already done.
    if (name.trim()) params.set("first_name", name.trim());
    if (lastName.trim()) params.set("last_name", lastName.trim());
    if (email.trim()) params.set("email", email.trim());
    if (DONORBOX.language) params.set("language", DONORBOX.language);
    // "€0 raised" is no invitation; keep the goal meter off the form.
    params.set("hide_donation_meter", "true");
    return `https://donorbox.org/embed/${DONORBOX.campaign}?${params}`;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  if (!reward) return null;

  const gift = blankCheque
    ? UI.donate.blank
    : `€${amount}${frequency === "monthly" ? UI.donate.perMonth(CAMPAIGN.monthlyMonths) : ""}`;

  // Not connected yet: simulate the hand-off.
  const simulate = () => {
    setStarting(true);
    window.setTimeout(() => router.push("/donate/complete"), 1600);
  };

  return (
    <section className="step">
      <p className="step-kicker">{UI.pay.kicker}</p>
      <h1 className="step-title">{UI.pay.title}</h1>
      <p className="step-lead">{UI.pay.lead}</p>

      <div className="receipt">
        <div className="receipt-row">
          <span>{UI.donate.yourReward}</span>
          <strong>{reward.name}</strong>
        </div>
        <div className="receipt-row">
          <span>{UI.donate.yourDonation}</span>
          <strong>{gift}</strong>
        </div>
      </div>

      {src ? (
        <>
          <Script src="https://donorbox.org/widget.js" strategy="afterInteractive" />
          <div className="donorbox-wrap">
            <iframe
              name="donorbox"
              title={UI.pay.form}
              src={src}
              allow="payment"
              seamless
              frameBorder="0"
              scrolling="no"
              className="donorbox-frame"
            />
          </div>
          <p className="donorbox-after">
            {UI.pay.finished}{" "}
            <Link href="/donate/complete">{UI.pay.toThanks}</Link>
          </p>
        </>
      ) : (
        hydrated && (
          <>
            <p className="demo-note">{UI.pay.demo}</p>
            <div className="step-actions">
              <button
                className="btn btn-primary btn-lg"
                disabled={starting}
                onClick={simulate}
              >
                {starting ? (
                  <span className="pay-spinner" aria-live="polite">
                    <span className="spinner" /> {UI.pay.paying}
                  </span>
                ) : (
                  <>{UI.pay.payNow}</>
                )}
              </button>
            </div>
          </>
        )
      )}

      {!starting && (
        <div className="step-actions">
          <Link href="/donate/thank-you" className="step-back">
            {UI.pay.back}
          </Link>
        </div>
      )}
    </section>
  );
}
