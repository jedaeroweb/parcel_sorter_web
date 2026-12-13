import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/src/seo";

import type { Metadata } from "next";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({ locale, namespace: "Introduction" });
  const home = await getTranslations({ locale, namespace: "Home" });

  const description = t("description").replace(/\s*\n\s*/g, " ");

  return pageMetadata({
    locale,
    path: "/introduction",
    title: t("title"),
    fullTitle: `${t("title")} | ${home("title")}`,
    description,
    siteName: home("title"),
  });
}

const STEPS = [
  "drag-items",
  "group-similar",
  "find-number",
  "change-full-RT",
  "achieve-high-score",
] as const;

const APP_STORE_URL = "https://apps.apple.com/app/id6844259976";

const TIPS = ["plan", "rush", "group", "avoidDroppingItems"] as const;

export default async function HowToPlay({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Introduction");

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">{t("heading")}</h1>

      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div>
          <section className="mb-10">
            <h2 className="mb-3 text-lg font-semibold">{t("what-is-this")}</h2>
            <p className="max-w-2xl whitespace-pre-line leading-7 text-[var(--muted)]">
              {t("description")}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="mb-3 text-lg font-semibold">{t("app-heading")}</h2>
            <p className="mb-4 max-w-2xl whitespace-pre-line leading-7 text-[var(--muted)]">
              {t("app-description")}
            </p>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-black px-5 py-3 font-medium text-white transition-opacity hover:opacity-80 dark:bg-white dark:text-black"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 384 512"
                className="h-5 w-5 fill-current"
              >
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
              </svg>
              {t("app-store-button")}
            </a>
          </section>

          <section>
            <h2 className="mb-4 text-lg font-semibold">{t("how-to-play")}</h2>
            <ol className="max-w-2xl border-t border-[var(--border)]">
              {STEPS.map((key, i) => (
                <li
                  key={key}
                  className="flex items-baseline gap-4 border-b border-[var(--border)] py-3"
                >
                  <span className="w-5 shrink-0 text-sm tabular-nums text-[var(--muted)]">
                    {i + 1}.
                  </span>
                  <span className="leading-7">{t(key)}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="self-start border-l-2 border-[var(--border)] pl-6">
          <h2 className="mb-3 text-lg font-semibold">{t("tips")}</h2>
          <ul className="list-disc space-y-2 pl-5 leading-7 text-[var(--muted)]">
            {TIPS.map((key) => (
              <li key={key}>{t(key)}</li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
