import StepBar from "./StepBar";
import { pageCopy } from "@/app/pageLang";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { c } = await pageCopy(params);
  return { title: c.UI.meta.donateFlow };
}

export default function DonateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="donate">
      <StepBar />
      <div className="donate-body container">{children}</div>
    </main>
  );
}
