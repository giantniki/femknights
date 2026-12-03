import Link from "@/app/components/LangLink";
import Reveal from "@/app/components/Reveal";
import Target from "@/app/components/Target";
import Article from "@/app/components/Article";
import KnightCatalogue from "@/app/components/KnightCatalogue";
import { pageCopy, pageMeta } from "@/app/pageLang";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMeta(params, "/academy", (c) => c.UI.meta.academy);
}

export default async function AcademyPage({ params }: Props) {
  const { c } = await pageCopy(params);
  const { ACADEMY_INTRO, ACADEMY_DOORWAYS, ACADEMY_KNIGHTS, REWARDS, SEVEN_DOORWAYS, UI } = c;
  return (
    <main>
      <Article blocks={ACADEMY_INTRO} editorial />

      {/* One circle per room — all four, including the Open Field. */}
      <section className="container academy-rooms">
        {REWARDS.map((r, i) => (
          <Reveal className="academy-room" key={r.id} delay={i * 60}>
            <Link href={`/rewards/${r.slug}`}>
              <div className="academy-room-visual">
                <Target
                  rings={r.rings}
                  filledCenter={r.filledCenter}
                  size={180}
                  strokeRatio={0.5}
                />
              </div>
              <span className="tier-price">{r.price}</span>
              <h2>{r.name}</h2>
              <p>{r.tagline}</p>
              <span className="tier-link">{UI.academy.enterRoom}</span>
            </Link>
          </Reveal>
        ))}
      </section>

      {/* The doorways sit on the reading column, open to the right. */}
      <section className="container editorial academy-doorways">
        <Reveal as="h2" className="section-title">
          {ACADEMY_DOORWAYS.title}
        </Reveal>
        <Reveal as="p" className="article-lead">
          {ACADEMY_DOORWAYS.lead}
        </Reveal>
        <ol className="doorways">
          {SEVEN_DOORWAYS.map((d, i) => (
            <Reveal as="li" className="doorway" key={d.name} delay={i * 50}>
              <span className="doorway-num">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{d.name}</h3>
              <p>{d.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <div className="container">
        <KnightCatalogue title={ACADEMY_KNIGHTS.title} lead={ACADEMY_KNIGHTS.lead} />
      </div>

      <div className="container editorial">
        <div className="article-cta">
          <Link href={ACADEMY_KNIGHTS.button.href} className="btn btn-dark btn-lg">
            {ACADEMY_KNIGHTS.button.label}
          </Link>
        </div>
      </div>
    </main>
  );
}
