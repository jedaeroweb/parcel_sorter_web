import Game from "@/components/Game";
import AdBanner from "@/components/AdBanner";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SITE_URL, localePath, pageMetadata } from "@/src/seo";

import type { Metadata } from "next";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Home" });

  return pageMetadata({
    locale,
    fullTitle: t("title"),
    description: t("description"),
    siteName: t("title"),
  });
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Home");

  // 검색엔진 구조화 데이터 (schema.org VideoGame)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["VideoGame", "WebApplication"],
    name: t("title"),
    description: t("description"),
    url: `${SITE_URL}${localePath(locale)}`,
    inLanguage: locale,
    availableLanguage: routing.locales,
    genre: ["Puzzle", "Casual", "Simulation"],
    gamePlatform: "Web browser",
    applicationCategory: "GameApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Organization",
      name: "Jedaeroweb",
      url: "https://www.jedaeroweb.co.kr",
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Game />

      <section className="mt-8 max-w-3xl text-stone-600 dark:text-zinc-300">
        <p className="leading-7">{t("description")}</p>
        <Link
          href="/introduction"
          className="mt-2 inline-block font-medium text-amber-700 hover:underline dark:text-yellow-400"
        >
          {t("introduction")} →
        </Link>
      </section>

      <div className="my-8">
        <AdBanner />
      </div>
    </div>
  );
}
