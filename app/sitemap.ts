import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { SITE_URL, languageAlternates, localePath } from "@/src/seo";

const routes: {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/rankings", priority: 0.8, changeFrequency: "daily" },
  { path: "/introduction", priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // "/" 는 locale 로 리다이렉트되므로 넣지 않는다 (x-default 로만 표시)
  return routing.locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${SITE_URL}${localePath(locale, route.path)}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: languageAlternates(route.path, true),
      },
    }))
  );
}
