import type { Locale } from "@/i18n/routing";
import type { PrivacyContent } from "./types";
import ko from "./ko";
import en from "./en";
import ja from "./ja";
import zh from "./zh";
import fr from "./fr";
import es from "./es";
import de from "./de";
import pt from "./pt";
import ru from "./ru";

/**
 * 개인정보 보호 문의 이메일.
 * TODO: 실제 문의 이메일 주소를 입력하세요. 비어 있으면 해당 항목은 표시되지 않습니다.
 */
export const PRIVACY_CONTACT_EMAIL = "";

const CONTENT: Record<Locale, PrivacyContent> = { ko, en, ja, zh, fr, es, de, pt, ru };

export function getPrivacyContent(locale: string): PrivacyContent {
  return CONTENT[locale as Locale] ?? CONTENT.ko;
}

export type { PrivacyContent, PrivacyBlock } from "./types";
