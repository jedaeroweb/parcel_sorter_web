"use client";

import { Languages, Check } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { useEffect, useRef, useState } from "react";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import "flag-icons/css/flag-icons.min.css";

export default function Footer() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // 메뉴가 열려 있을 때 바깥을 클릭하면 닫기
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () =>
      document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  const locale = useLocale();
  const t = useTranslations("Footer");

const langs = [
  { code: "ko", label: "한국어", flag: "kr" },
  { code: "en", label: "English", flag: "gb" },
  { code: "ja", label: "日本語", flag: "jp" },
  { code: "zh", label: "中文", flag: "cn" },
  { code: "fr", label: "Français", flag: "fr" },
  { code: "es", label: "Español", flag: "es" },
  { code: "de", label: "Deutsch", flag: "de" },
  { code: "pt", label: "Português", flag: "br" },
  { code: "ru", label: "Русский", flag: "ru" },
];

  const current = langs.find((l) => l.code === locale) || langs[0];

  return (
<footer className="bg-stone-100 dark:bg-zinc-900 border-t border-stone-200 dark:border-zinc-700">

  <div
    className="
      mx-auto
      max-w-7xl
      px-6
      py-6

      flex
      flex-col
      gap-4

      md:flex-row
      md:items-center
      md:justify-between
    "
  >

    {/* 왼쪽 : 테마 + 언어 */}
    <div className="flex items-center justify-center gap-3">

      <ThemeSwitcher />

      <div ref={menuRef} className="relative">

        <button
          onClick={() => setOpen(!open)}
          aria-haspopup="true"
          aria-expanded={open}
          className="
            flex items-center gap-2
            rounded-full
            border border-stone-300 dark:border-zinc-700
            bg-white dark:bg-zinc-800
            px-4 py-2
            shadow-sm
            hover:bg-stone-100
            dark:hover:bg-zinc-700
            transition
          "
        >
          <Languages size={18} />
<span className="flex items-center gap-2">
  <span className={`fi fi-${current.flag}`} />
  {current.label}
</span>
        </button>

        {/* 검색엔진이 다른 언어 링크를 찾을 수 있도록 닫혀 있어도 렌더링한다 */}
          <div
            className={`
              ${open ? "" : "hidden"}
              absolute
              bottom-12
              left-0
              w-48
              rounded-xl
              border border-stone-200
              dark:border-zinc-700
              bg-white
              dark:bg-zinc-800
              shadow-xl
              overflow-hidden
              z-50
            `}
          >
            {langs.map((lang) => (
              <Link
                key={lang.code}
                href={pathname}
                locale={lang.code}
                hrefLang={lang.code}
                lang={lang.code}
                onClick={() => setOpen(false)}
                className="
                  flex items-center justify-between
                  px-4 py-3
                  hover:bg-stone-100
                  dark:hover:bg-zinc-700
                  transition
                "
              >
                <span className="flex items-center gap-2">
                  <span className={`fi fi-${lang.flag}`} />
                  {lang.label}
                </span>

                {locale === lang.code && (
                  <Check size={16} />
                )}
              </Link>
            ))}
          </div>

      </div>

    </div>

    {/* 오른쪽 : 개인정보취급방침 + Copyright */}
    <div className="flex flex-col items-center gap-1 md:items-end">
    <Link
      href="/privacy"
      className="
        text-sm
        font-bold
        text-stone-700
        dark:text-white
        hover:text-amber-700
        dark:hover:text-sky-400
      "
    >
      {t("privacy")}
    </Link>

    <address
      className="
        not-italic
        text-center
        md:text-right
        text-sm
        text-stone-500
        dark:text-zinc-400
      "
    >
      <a
        href="https://www.jedaeroweb.co.kr"
        target="_blank"
        rel="noopener noreferrer"
        className="
          font-semibold
          text-stone-700
          dark:text-white
          hover:text-amber-700
          dark:hover:text-sky-400
        "
      >
        Jedaeroweb
      </a>

      <span className="mx-2">|</span>

      Copyleft © 2020 Jedaeroweb. All wrongs reserved.
    </address>
    </div>

  </div>

</footer>
  );
}