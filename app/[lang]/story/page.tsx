import Link from "@/app/components/LangLink";
import Article from "@/app/components/Article";
import { pageCopy, pageMeta } from "@/app/pageLang";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMeta(params, "/story", (c) => c.UI.meta.story);
}

export default async function StoryPage({ params }: Props) {
  const { c } = await pageCopy(params);
  return (
    <main>
      <Article blocks={c.STORY} editorial />
      <div className="container editorial">
        <div className="article-cta">
          <Link href="/donate" className="btn btn-primary btn-lg">
            {c.UI.story.primary}
          </Link>
          <Link href="/exhibition" className="btn btn-ghost btn-lg">
            {c.UI.story.secondary}
          </Link>
        </div>
      </div>
    </main>
  );
}
