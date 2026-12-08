export type ContactItem = {
  label: string;
  /** kind 가 "email" 이면 생략 (PRIVACY_CONTACT_EMAIL 사용) */
  value?: string;
  kind?: "url" | "email";
};

export type PrivacyBlock =
  | { type: "p"; text: string }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: [string, string, string]; rows: [string, string, string][] }
  | { type: "contact"; items: ContactItem[] };

export type PrivacySection = {
  heading: string;
  blocks: PrivacyBlock[];
};

export type PrivacyContent = {
  title: string;
  description: string;
  /** "시행일: 2026년 12월 8일" */
  effective: string;
  /** 번역본에만: 한국어 원문이 우선한다는 안내 */
  translationNote?: string;
  intro: string[];
  sections: PrivacySection[];
};
