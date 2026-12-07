import { Link } from "@/i18n/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/src/seo";

import type { Metadata } from "next";
import { config } from "@/src/config";
import {
  getLeaderboard,
  type LeaderboardItem,
} from "@/src/rankingApi";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    page?: string;
  }>;
};

function formatDuration(ms: number) {
  const totalSeconds = Math.round(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const { locale } = await params;
  const { page } = await searchParams;

  const t = await getTranslations({ locale, namespace: "Rankings" });
  const home = await getTranslations({ locale, namespace: "Home" });

  const metadata = pageMetadata({
    locale,
    path: "/rankings",
    title: t("title"),
    fullTitle: `${t("title")} | ${home("title")}`,
    description: t("description"),
    siteName: home("title"),
  });

  // 2페이지 이후는 색인하지 않고 링크만 따라가게 (canonical 은 1페이지)
  if (page && page !== "1") {
    metadata.robots = { index: false, follow: true };
  }

  return metadata;
}


export default async function Rankings({
  params,
  searchParams,
}: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Rankings");

  const { page } = await searchParams;

  const pageSize = config.ranking.pageSize;

  let rankings: LeaderboardItem[] = [];
  let loadFailed = false;

  try {
    const leaderboard = await getLeaderboard(
      config.ranking.maxRank,
      { cache: "no-store" }
    );
    rankings = leaderboard.items;
  } catch (err) {
    console.error("failed to load leaderboard", err);
    loadFailed = true;
  }

  const totalPages = Math.max(
    1,
    Math.ceil(rankings.length / pageSize)
  );

  const currentPage = Math.min(
    totalPages,
    Math.max(1, Math.floor(Number(page ?? 1)) || 1)
  );

  const pageRows = rankings.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">
        {t("heading")}
      </h1>

<div
  className="
    overflow-hidden
    rounded-2xl
    border
    border-zinc-300
    dark:border-zinc-700
    shadow-xl
  "
>
  <table className="w-full">
    <thead
      className="
        bg-zinc-900
        text-white

        dark:bg-zinc-100
        dark:text-black
      "
    >
      <tr>
        <th className="p-4 text-left">#</th>

        <th className="p-4 text-left">
          {t("nickname")}
        </th>

        <th className="p-4 text-right">
          {t("performance")}
        </th>

        <th className="p-4 text-right">
          {t("line")}
        </th>

        <th className="p-4 text-right">
          {t("accuracy")}
        </th>

        <th className="p-4 text-right">
          {t("playTime")}
        </th>
      </tr>
    </thead>

    <tbody>
      {pageRows.length === 0 && (
        <tr>
          <td
            colSpan={6}
            className="p-8 text-center text-zinc-500"
          >
            {loadFailed ? t("loadFailed") : t("empty")}
          </td>
        </tr>
      )}

      {pageRows.map((row) => (
        <tr
          key={`${row.rank}-${row.nickname}-${row.score}-${row.duration_ms}`}
          className="
            border-t
            border-zinc-300
            dark:border-zinc-700

            odd:bg-zinc-50
            even:bg-white

            dark:odd:bg-zinc-900
            dark:even:bg-zinc-950

            transition-colors
            hover:bg-yellow-100
            dark:hover:bg-zinc-800
          "
        >
          <td className="p-4 font-bold text-yellow-500">
            {row.rank}
          </td>

          <td className="p-4">
            {row.nickname}
          </td>

          <td className="p-4 text-right font-semibold">
            {row.score.toLocaleString()}
          </td>

          <td className="p-4 text-right">
            {row.stage ?? "-"}
          </td>

          <td className="p-4 text-right">
            {row.accuracy == null ? "-" : `${row.accuracy}%`}
          </td>

          <td className="p-4 text-right">
            {formatDuration(row.duration_ms)}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

<div className="mt-8 flex justify-center gap-2">
  {Array.from(
    { length: totalPages },
    (_, i) => i + 1
  ).map((pageNo) => (
    <Link
      key={pageNo}
      href={{
        pathname: "/rankings",
        query: pageNo === 1 ? {} : { page: String(pageNo) },
      }}
      aria-current={pageNo === currentPage ? "page" : undefined}
      className={`
        min-w-10
        rounded-xl
        border
        px-4
        py-2
        text-center
        transition

        ${
          pageNo === currentPage
            ? `
              border-sky-500
              bg-sky-600
              text-white
              shadow-lg
            `
            : `
              border-zinc-300
              hover:bg-zinc-100

              dark:border-zinc-700
              dark:hover:bg-zinc-800
            `
        }
      `}
    >
      {pageNo}
    </Link>
  ))}
</div>
    </div>
  );
}