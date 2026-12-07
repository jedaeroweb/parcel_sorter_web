import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";

export const SITE_URL = "https://sorter.jedaeroweb.co.kr";

export const OG_LOCALES: Record<Locale, string> = {
  ko: "ko_KR",
  en: "en_GB",
  ja: "ja_JP",
  zh: "zh_CN",
  fr: "fr_FR",
  es: "es_ES",
  de: "de_DE",
  pt: "pt_BR",
  ru: "ru_RU",
};

/** locale 별 절대 경로. path 는 "" 또는 "/rankings" 형태 */
export function localePath(locale: string, path = "") {
  return `/${locale}${path}`;
}

/** hreflang 대체 언어 목록 (+ x-default) */
export function languageAlternates(path = "", absolute = false) {
  const prefix = absolute ? SITE_URL : "";
  const languages: Record<string, string> = {};

  for (const locale of routing.locales) {
    languages[locale] = `${prefix}${localePath(locale, path)}`;
  }

  languages["x-default"] = `${prefix}${localePath(routing.defaultLocale, path)}`;

  return languages;
}

/** 페이지별 canonical + hreflang */
export function pageAlternates(
  locale: string,
  path = ""
): Metadata["alternates"] {
  return {
    canonical: localePath(locale, path),
    languages: languageAlternates(path),
  };
}

type PageMetadataInput = {
  locale: string;
  /** "" (홈) 또는 "/rankings" 형태 */
  path?: string;
  /** 페이지 제목 (layout 의 template 이 적용됨). 없으면 layout default 사용 */
  title?: string;
  /** og:title / twitter:title 로 쓸 전체 제목 */
  fullTitle: string;
  description: string;
  siteName: string;
};

/** canonical, hreflang, Open Graph, Twitter 카드를 한 번에 만든다 */
export function pageMetadata({
  locale,
  path = "",
  title,
  fullTitle,
  description,
  siteName,
}: PageMetadataInput): Metadata {
  const url = localePath(locale, path);

  return {
    ...(title ? { title } : {}),
    description,
    alternates: pageAlternates(locale, path),
    openGraph: {
      type: "website",
      url,
      title: fullTitle,
      description,
      siteName,
      locale: OG_LOCALES[locale as Locale] ?? OG_LOCALES.en,
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALES[l]),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
