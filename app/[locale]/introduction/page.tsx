import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "Introduction",
  });

  return {
    title: `${t("title")}`,
  };
}

const STEPS = [
  "drag-items",
  "group-similar",
  "find-number",
  "change-full-RT",
  "achieve-high-score",
] as const;

const TIPS = ["plan", "rush", "group", "avoidDroppingItems"] as const;

export default async function HowToPlay() {
  const t = await getTranslations("Introduction");

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">{t("heading")}</h1>

      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div>
          <section className="mb-10">
            <h2 className="mb-3 text-lg font-semibold">{t("what-is-this")}</h2>
            <p className="max-w-2xl whitespace-pre-line leading-7 text-[var(--muted)]">
              {t("description")}
            </p>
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
    </main>
  );
}
