import Game from "@/components/Game";
import AdBanner from "@/components/AdBanner";
import { Link } from "@/i18n/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SITE_URL, localePath, ogImage, pageMetadata } from "@/src/seo";

import type { Metadata } from "next";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Home" });

  return pageMetadata({
    locale,
    title: t("metaTitle"),
    fullTitle: t("metaTitle"),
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
    image: `${SITE_URL}${ogImage(locale).url}`,
    inLanguage: locale,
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
        {/* 게임 시작 화면은 세로 모드에서 제목을 숨기므로 h1 은 항상 여기서 렌더링한다 */}
        <h1 className="mb-3 text-2xl font-bold text-stone-800 dark:text-white">
          {t("title")}
        </h1>
        <p className="leading-7">{t("description")}</p>

        <h2 className="mb-2 mt-6 text-lg font-semibold text-stone-800 dark:text-white">
          {t("about-heading")}
        </h2>
        <p className="leading-7">{t("about")}</p>

        <h2 className="mb-2 mt-6 text-lg font-semibold text-stone-800 dark:text-white">
          {t("lines-heading")}
        </h2>
        <p className="leading-7">{t("lines")}</p>

        <Link
          href="/introduction"
          className="mt-4 inline-block font-medium text-amber-700 hover:underline dark:text-yellow-400"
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
