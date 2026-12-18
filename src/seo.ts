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

/** app/[locale]/opengraph-image.tsx 가 만드는 공유 이미지 */
export function ogImage(locale: string) {
  return {
    url: localePath(locale, "/opengraph-image"),
    width: 1200,
    height: 630,
    type: "image/png",
    alt: "Package Sorting Puzzle - free browser game",
  };
}

/**
 * hreflang 대체 언어 목록.
 * x-default 는 locale 없는 주소 (방문자 언어에 맞춰 리다이렉트, next-intl 의 Link 헤더와 동일)
 */
export function languageAlternates(path = "", absolute = false) {
  const prefix = absolute ? SITE_URL : "";
  const languages: Record<string, string> = {};

  for (const locale of routing.locales) {
    languages[locale] = `${prefix}${localePath(locale, path)}`;
  }

  languages["x-default"] = `${prefix}${path || "/"}`;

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
  // 하위 페이지의 openGraph 는 상위 opengraph-image 를 덮어쓰므로 직접 지정한다
  const images = [ogImage(locale)];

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
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images,
    },
  };
}
