import type { Locale } from "@/i18n/routing";
import { SITE } from "@/lib/site";

export function JsonLd({ locale, description }: { locale: Locale; description: string }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "FinancialService"],
        "@id": `${SITE.url}/#org`,
        name: locale === "ar" ? SITE.nameAr : SITE.name,
        alternateName: locale === "ar" ? SITE.name : SITE.nameAr,
        url: SITE.url,
        description,
        logo: `${SITE.url}/icon.svg`,
        image: `${SITE.url}/opengraph-image`,
        sameAs: [SITE.socials.github, SITE.socials.linkedin],
        areaServed: { "@type": "Country", name: "Saudi Arabia" },
        knowsLanguage: ["ar", "en"],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        inLanguage: locale === "ar" ? "ar-SA" : "en-US",
        publisher: { "@id": `${SITE.url}/#org` },
      },
    ],
  };

  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function FaqJsonLd({ items }: { items: { q: string; a: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };

  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
