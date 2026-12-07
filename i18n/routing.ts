import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ko", "en", "ja", "zh", "fr", "es", "de", "pt", "ru"],
  defaultLocale: "ko",
  localeCookie: {
    name: "locale",
  },
});

export type Locale = (typeof routing.locales)[number];
