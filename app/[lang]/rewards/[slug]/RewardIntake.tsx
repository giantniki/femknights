"use client";

import { useEffect, useState } from "react";
import { useCopy, useLang, useLangRouter } from "@/app/components/LangContext";
import { useDonate } from "../../donate/DonateContext";

/**
 * The intake block that sits at the top of every reward detail page:
 * amount · one time or monthly (5 months) · continue.
 */
export default function RewardIntake({
  slug,
  cta,
}: {
  slug: string;
  cta: string;
}) {
  const { CAMPAIGN, UI, rewardBySlug } = useCopy();
  const lang = useLang();
  const reward = rewardBySlug(slug);
  const { frequency, set } = useDonate();
  const router = useLangRouter();
  const [value, setValue] = useState("");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (reward && !reward.allowBlank) setValue(String(reward.min));
  }, [reward]);

  if (!reward) return null;

  const blank = value.trim() === "";
  const num = Number(value);
  const numOk = Number.isFinite(num) && num >= reward.min;
  const valid = reward.allowBlank ? blank || numOk : numOk;

  // The Open Field shows no suggested amounts: the number is the dare.
  const presets = reward.allowBlank
    ? []
    : reward.presets ?? [reward.min, reward.min * 2, reward.min * 5];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    set({
      tierId: reward.id,
      amount: blank ? null : num,
      blankCheque: reward.allowBlank && blank,
      lang,
    });
    router.push("/donate/thank-you");
  };

  return (
    <form className="intake" onSubmit={submit}>
      <div className="intake-row">
        <div className="intake-amount">
          <span className="intake-label" id={`amount-${reward.id}`}>
            {UI.intake.donation}
          </span>
          <div className="amount-presets">
            {presets.map((p) => (
              <button
                type="button"
                key={p}
                className={"amount-chip" + (num === p ? " is-active" : "")}
                onClick={() => setValue(String(p))}
              >
                €{p}
              </button>
            ))}
            {reward.allowBlank && (
              <button
                type="button"
                className={"amount-chip" + (blank ? " is-active" : "")}
                onClick={() => setValue("")}
              >
                {UI.intake.blank}
              </button>
            )}
          </div>

          <label className="amount-field">
            <span>€</span>
            <input
              type="number"
              min={reward.min}
              inputMode="numeric"
              value={value}
              aria-labelledby={`amount-${reward.id}`}
              placeholder={
                reward.allowBlank ? UI.intake.blankPlaceholder : String(reward.min)
              }
              onChange={(e) => setValue(e.target.value)}
            />
          </label>

          {touched && !valid && (
            <p className="amount-hint">{UI.intake.min(reward.min)}</p>
          )}
          {reward.allowBlank && blank && (
            <p className="amount-hint is-quiet">{UI.intake.blankHint}</p>
          )}
        </div>

        <div className="intake-freq">
          <span className="intake-label">{UI.intake.howOften}</span>
          <div className="freq-toggle">
            <button
              type="button"
              className={
                "freq-option" + (frequency === "once" ? " is-active" : "")
              }
              onClick={() => set({ frequency: "once" })}
            >
              <span className="freq-big">{UI.intake.once}</span>
              <span className="freq-sub">{UI.intake.onceSub}</span>
            </button>
            <button
              type="button"
              className={
                "freq-option" + (frequency === "monthly" ? " is-active" : "")
              }
              onClick={() => set({ frequency: "monthly" })}
            >
              <span className="freq-big">{UI.intake.monthly}</span>
              <span className="freq-sub">
                {UI.intake.monthlySub(CAMPAIGN.monthlyMonths)}
              </span>
            </button>
          </div>
        </div>
      </div>

      <button type="submit" className="btn btn-primary btn-lg intake-continue">
        {cta}
      </button>
    </form>
  );
}
