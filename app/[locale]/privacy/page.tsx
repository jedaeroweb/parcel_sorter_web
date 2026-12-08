import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/src/seo";
import {
  PRIVACY_CONTACT_EMAIL,
  getPrivacyContent,
  type PrivacyBlock,
} from "@/src/privacy";

import type { Metadata } from "next";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  const content = getPrivacyContent(locale);
  const home = await getTranslations({ locale, namespace: "Home" });

  return pageMetadata({
    locale,
    path: "/privacy",
    title: content.title,
    fullTitle: `${content.title} | ${home("title")}`,
    description: content.description,
    siteName: home("title"),
  });
}

function Block({ block }: { block: PrivacyBlock }) {
  switch (block.type) {
    case "p":
      return <p className="leading-7 text-[var(--muted)]">{block.text}</p>;

    case "ol":
      return (
        <ol className="list-decimal space-y-1 pl-6 leading-7 text-[var(--muted)]">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );

    case "table":
      return (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[32rem] border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-[var(--border)] text-left">
                {block.head.map((h) => (
                  <th key={h} scope="col" className="px-3 py-2 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-b border-[var(--border)] align-top">
                  <th scope="row" className="px-3 py-2 text-left font-medium">
                    {row[0]}
                  </th>
                  <td className="px-3 py-2 text-[var(--muted)]">{row[1]}</td>
                  <td className="px-3 py-2 text-[var(--muted)]">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "contact":
      return (
        <dl className="grid grid-cols-[max-content_1fr] gap-x-6 gap-y-2 border-l-2 border-[var(--border)] pl-4 leading-7">
          {block.items.map((item) => {
            const value =
              item.kind === "email" ? PRIVACY_CONTACT_EMAIL : item.value;
            if (!value) return null;

            return (
              <div key={item.label} className="contents">
                <dt className="font-medium">{item.label}</dt>
                <dd className="text-[var(--muted)]">
                  {item.kind === "url" ? (
                    <a href={value} className="underline underline-offset-2">
                      {value}
                    </a>
                  ) : item.kind === "email" ? (
                    <a href={`mailto:${value}`} className="underline underline-offset-2">
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      );
  }
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const content = getPrivacyContent(locale);

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-2 text-3xl font-bold">{content.title}</h1>
      <p className="mb-8 text-sm font-semibold text-[var(--muted)]">
        {content.effective}
      </p>

      {content.translationNote && (
        <p className="mb-8 rounded-lg border border-[var(--border)] px-4 py-3 text-sm text-[var(--muted)]">
          {content.translationNote}
        </p>
      )}

      <div className="mb-10 space-y-3">
        {content.intro.map((text) => (
          <p key={text} className="leading-7">
            {text}
          </p>
        ))}
      </div>

      {content.sections.map((section) => (
        <section key={section.heading} className="mb-10">
          <h2 className="mb-3 text-lg font-semibold">{section.heading}</h2>
          <div className="space-y-3">
            {section.blocks.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>
        </section>
      ))}

      <p className="border-t border-[var(--border)] pt-6 text-sm font-semibold text-[var(--muted)]">
        {content.effective}
      </p>
    </article>
  );
}
