import Link from "@/app/components/LangLink";
import Article from "@/app/components/Article";
import { pageCopy, pageMeta } from "@/app/pageLang";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMeta(params, "/exhibition", (c) => c.UI.meta.exhibition);
}

export default async function ExhibitionPage({ params }: Props) {
  const { c } = await pageCopy(params);
  return (
    <main>
      <Article blocks={c.EXHIBITION} editorial />
      <div className="container editorial">
        <div className="article-cta">
          <Link href="/donate" className="btn btn-primary btn-lg">
            {c.UI.exhibition.primary}
          </Link>
          <Link href="/academy" className="btn btn-ghost btn-lg">
            {c.UI.exhibition.secondary}
          </Link>
        </div>
      </div>
    </main>
  );
}
