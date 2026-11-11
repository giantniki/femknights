"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Target from "../../components/Target";
import { CAMPAIGN, REWARDS } from "../../content";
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
  const router = useRouter();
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
    ? "Blank cheque"
    : `€${amount}${frequency === "monthly" ? ` / month · ${CAMPAIGN.monthlyMonths} months` : ""}`;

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

      <p className="step-kicker">Big thank you</p>
      <h1 className="step-title">Thank you for stepping into the room.</h1>
      <p className="step-lead">
        You just helped build the armour. Before you pay, leave something behind
        — a line, a name, a reason. It goes into the work, not beside it.
      </p>

      <div className="receipt">
        <div className="receipt-row">
          <span>Your reward</span>
          <strong>{reward.name}</strong>
        </div>
        <div className="receipt-row">
          <span>Your donation</span>
          <strong>{gift}</strong>
        </div>
        <div className="receipt-row">
          <span />
          <Link href={`/rewards/${reward.slug}`} className="selected-change">
            Change
          </Link>
        </div>
      </div>

      <div className="field-grid single">
        <label className="field">
          <span>Your message</span>
          <textarea
            rows={4}
            value={message}
            placeholder="Say something to Niki — or to the knight you are becoming."
            onChange={(e) => set({ message: e.target.value })}
          />
        </label>
      </div>

      <div className="field-grid">
        <label className="field">
          <span>First name</span>
          <input
            value={name}
            autoComplete="given-name"
            placeholder="The name that goes inside the work"
            onChange={(e) => set({ name: e.target.value })}
          />
        </label>

        <label className="field">
          <span>Last name</span>
          <input
            value={lastName}
            autoComplete="family-name"
            onChange={(e) => set({ lastName: e.target.value })}
          />
        </label>
      </div>

      <div className="field-grid single">
        <label className="field">
          <span>Email</span>
          <input
            type="email"
            value={email}
            autoComplete="email"
            inputMode="email"
            placeholder="For your receipt and your invitation"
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
          Continue to payment
        </button>
        <Link href={`/rewards/${reward.slug}`} className="step-back">
          ← Back to {reward.name}
        </Link>
      </div>
    </section>
  );
}
