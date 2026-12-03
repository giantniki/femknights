import Link from "@/app/components/LangLink";
import Target from "@/app/components/Target";
import { pageCopy, pageMeta } from "@/app/pageLang";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMeta(params, "/donate", (c) => c.UI.meta.donate);
}

export default async function DonatePage({ params }: Props) {
  const { c } = await pageCopy(params);
  const { DONATE_INTRO, REWARDS, UI } = c;
  return (
    <section className="step">
      <p className="step-kicker">{DONATE_INTRO.kicker}</p>
      <h1 className="step-title">{DONATE_INTRO.title}</h1>
      {DONATE_INTRO.paras.map((p) => (
        <p className="step-lead" key={p}>
          {p}
        </p>
      ))}
      <p className="step-signature">{DONATE_INTRO.signature}</p>

      <div className="donate-tiers">
        {REWARDS.map((r) => (
          <Link key={r.id} className="donate-tier" href={`/rewards/${r.slug}`}>
            <Target
              rings={r.rings}
              filledCenter={r.filledCenter}
              size={72}
              strokeRatio={0.5}
            />
            <div className="donate-tier-text">
              <span className="donate-tier-price">{r.price}</span>
              <span className="donate-tier-name">{r.name}</span>
              <span className="donate-tier-tag">{r.tagline}</span>
            </div>
            <span className="donate-tier-go" aria-hidden="true">
              →
            </span>
          </Link>
        ))}
      </div>

      <Link href="/rewards" className="step-back">
        {UI.donate.compare}
      </Link>
    </section>
  );
}
