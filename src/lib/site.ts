import type { Locale } from "@/i18n/routing";

export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://thimar-eight.vercel.app",
  name: "Thimar",
  nameAr: "ثمار",
  twitter: "@thimar",
  socials: {
    github: "https://github.com/devdhaif",
    linkedin: "https://www.linkedin.com/in/devdhaif",
  },
} as const;

export const ogLocale = (locale: Locale) => (locale === "ar" ? "ar_SA" : "en_US");
