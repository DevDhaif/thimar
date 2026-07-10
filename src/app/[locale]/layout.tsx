import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReactDOM from "react-dom";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { SITE, ogLocale } from "@/lib/site";
import { SmoothScroll } from "@/components/fx/SmoothScroll";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const path = `/${locale}`;

  return {
    metadataBase: new URL(SITE.url),
    title: {
      default: t("title"),
      template: `%s · ${locale === "ar" ? SITE.nameAr : SITE.name}`,
    },
    description: t("description"),
    applicationName: SITE.name,
    keywords:
      locale === "ar"
        ? ["استثمار", "صكوك", "متوافق مع الشريعة", "هيئة السوق المالية", "ثمار", "استثمار حلال", "صناديق"]
        : ["investing", "sukuk", "Shariah-compliant", "CMA", "Thimar", "halal investing", "KSA fintech"],
    authors: [{ name: SITE.name }],
    alternates: {
      canonical: path,
      languages: { "ar-SA": "/ar", "en-US": "/en", "x-default": "/ar" },
    },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title: t("title"),
      description: t("description"),
      url: path,
      locale: ogLocale(locale as Locale),
      alternateLocale: locale === "ar" ? "en_US" : "ar_SA",
    },
    twitter: {
      card: "summary_large_image",
      site: SITE.twitter,
      title: t("title"),
      description: t("description"),
    },
    robots: { index: true, follow: true, "max-image-preview": "large" },
    category: "finance",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const dir = (locale as Locale) === "ar" ? "rtl" : "ltr";


  ReactDOM.preload(`/fonts/ReadexPro-${locale === "ar" ? "arabic" : "latin"}.woff2`, {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <body className="grain antialiased">
        <NextIntlClientProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
