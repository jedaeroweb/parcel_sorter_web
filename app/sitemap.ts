import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { SITE_URL, languageAlternates, localePath } from "@/src/seo";

const routes: {
  path: string;
  /**
   * 페이지 내용을 실제로 고친 날짜. 내용을 바꾸면 같이 고친다.
   * 이 값이 바뀐 페이지만 배포 때 IndexNow 로 제출된다 (scripts/indexnow.mjs)
   */
  lastModified?: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}[] = [
  { path: "", lastModified: "2026-12-19", priority: 1, changeFrequency: "weekly" },
  // 순위는 배포와 무관하게 계속 바뀌므로 날짜를 넣지 않는다
  { path: "/rankings", priority: 0.8, changeFrequency: "daily" },
  { path: "/introduction", lastModified: "2026-12-19", priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy", lastModified: "2026-12-08", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  // "/" 는 locale 로 리다이렉트되므로 넣지 않는다 (x-default 로만 표시)
  return routing.locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${SITE_URL}${localePath(locale, route.path)}`,
      lastModified: route.lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: languageAlternates(route.path, true),
      },
    }))
  );
}
