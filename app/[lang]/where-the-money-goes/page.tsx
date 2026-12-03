import Link from "@/app/components/LangLink";
import Reveal from "@/app/components/Reveal";
import Article from "@/app/components/Article";
import { pageCopy, pageMeta } from "@/app/pageLang";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMeta(params, "/where-the-money-goes", (c) => c.UI.meta.money);
}

export default async function MoneyPage({ params }: Props) {
  const { c } = await pageCopy(params);
  const { MONEY, BUDGET, CAMPAIGN, UI } = c;
  return (
    <main>
      <Article blocks={MONEY} />

      <section className="container budget">
        {BUDGET.map((b, i) => (
          <Reveal className="budget-row" key={b.label} delay={i * 60}>
            <div className="budget-head">
              <span className="budget-label">{b.label}</span>
              <span className="budget-pct">{b.pct}%</span>
            </div>
            <div className="budget-track">
              <div className="budget-fill" style={{ width: `${b.pct}%` }} />
            </div>
            <p className="budget-note">{b.note}</p>
          </Reveal>
        ))}

        <Reveal className="budget-total">
          <span>{UI.money.goal}</span>
          <strong>€{CAMPAIGN.goalEuros.toLocaleString("nl-NL")}</strong>
        </Reveal>
      </section>

      <div className="container article-cta">
        <Link href="/donate" className="btn btn-primary btn-lg">
          {UI.money.cta}
        </Link>
      </div>
    </main>
  );
}
