"use client";

import { useEffect } from "react";
import Link from "@/app/components/LangLink";
import Target from "@/app/components/Target";
import { useCopy, useLangRouter } from "@/app/components/LangContext";
import { useDonate } from "../DonateContext";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ThankYouStep() {
  const {
    hydrated,
    tierId,
    amount,
    blankCheque,
    frequency,
    name,
    lastName,
    email,
    message,
    set,
  } = useDonate();
  const { CAMPAIGN, REWARDS, UI } = useCopy();
  const router = useLangRouter();
  const reward = REWARDS.find((r) => r.id === tierId) ?? null;

  // Landed here without picking a room — send them back to choose one.
  useEffect(() => {
    if (hydrated && !tierId) router.replace("/donate");
  }, [hydrated, tierId, router]);

  if (!reward) return null;

  // Name and email are asked here, so Donorbox has them already and the
  // donor can go straight through to the payment.
  const emailOk = EMAIL.test(email.trim());
  const ready = name.trim().length > 0 && lastName.trim().length > 0 && emailOk;

  const gift = blankCheque
    ? UI.donate.blank
    : `€${amount}${frequency === "monthly" ? UI.donate.perMonth(CAMPAIGN.monthlyMonths) : ""}`;

  return (
    <section className="step">
      <div className="thankyou-target">
        <Target
          rings={reward.rings}
          filledCenter={reward.filledCenter}
          size={110}
          strokeRatio={0.5}
        />
      </div>

      <p className="step-kicker">{UI.message.kicker}</p>
      <h1 className="step-title">{UI.message.title}</h1>
      <p className="step-lead">{UI.message.lead}</p>

      <div className="receipt">
        <div className="receipt-row">
          <span>{UI.donate.yourReward}</span>
          <strong>{reward.name}</strong>
        </div>
        <div className="receipt-row">
          <span>{UI.donate.yourDonation}</span>
          <strong>{gift}</strong>
        </div>
        <div className="receipt-row">
          <span />
          <Link href={`/rewards/${reward.slug}`} className="selected-change">
            {UI.message.change}
          </Link>
        </div>
      </div>

      <div className="field-grid single">
        <label className="field">
          <span>{UI.message.message}</span>
          <textarea
            rows={4}
            value={message}
            placeholder={UI.message.messagePlaceholder}
            onChange={(e) => set({ message: e.target.value })}
          />
        </label>
      </div>

      <div className="field-grid">
        <label className="field">
          <span>{UI.message.firstName}</span>
          <input
            value={name}
            autoComplete="given-name"
            placeholder={UI.message.firstNamePlaceholder}
            onChange={(e) => set({ name: e.target.value })}
          />
        </label>

        <label className="field">
          <span>{UI.message.lastName}</span>
          <input
            value={lastName}
            autoComplete="family-name"
            onChange={(e) => set({ lastName: e.target.value })}
          />
        </label>
      </div>

      <div className="field-grid single">
        <label className="field">
          <span>{UI.message.email}</span>
          <input
            type="email"
            value={email}
            autoComplete="email"
            inputMode="email"
            placeholder={UI.message.emailPlaceholder}
            onChange={(e) => set({ email: e.target.value })}
          />
        </label>
      </div>

      <div className="step-actions">
        <button
          className="btn btn-primary btn-lg"
          disabled={!ready}
          onClick={() => router.push("/donate/pay")}
        >
          {UI.message.next}
        </button>
        <Link href={`/rewards/${reward.slug}`} className="step-back">
          {UI.message.back(reward.name)}
        </Link>
      </div>
    </section>
  );
}
