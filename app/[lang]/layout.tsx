import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import DianaMenu from "@/app/components/DianaMenu";
import CrossMenu from "@/app/components/CrossMenu";
import { LangProvider } from "@/app/components/LangContext";
import { DonateProvider } from "./donate/DonateContext";
import { getCopy } from "@/app/copy";
import { isLang, LANGS } from "@/app/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const { UI } = getCopy(isLang(lang) ? lang : "en");
  return {
    metadataBase: new URL("https://www.femaleknight.com"),
    title: { default: UI.meta.title, template: UI.meta.titleTemplate },
    description: UI.meta.description,
    openGraph: {
      title: UI.meta.ogTitle,
      description: UI.meta.ogDescription,
      type: "website",
      locale: lang === "nl" ? "nl_NL" : "en_GB",
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <html lang={lang}>
      <body>
        <LangProvider lang={lang}>
          <DonateProvider>
            <SiteHeader />
            <CrossMenu />
            {children}
            <SiteFooter />
            <DianaMenu />
          </DonateProvider>
        </LangProvider>
      </body>
    </html>
  );
}
