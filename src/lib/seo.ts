import type { Metadata } from "next";
import { PRODUCT_MODELS } from "@/lib/configurator-math";
import { SITE_META } from "@/content/site-copy";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured && configured.startsWith("http")) {
    return configured.replace(/\/+$/, "");
  }
  return "https://kemtrid.studio";
}

export const SITE_METADATA: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Kemtrid — Productized Web Elevation, Brand Systems & App MVPs",
    template: "%s | Kemtrid",
  },
  description:
    "Productized software, website elevation, brand systems, and full-stack MVP engineering in fixed 7–30 day EUR sprints. Zero hourly billing.",
  applicationName: "Kemtrid",
  keywords: [
    "Kemtrid",
    "productized web design agency",
    "website elevation",
    "Next.js MVP engineering",
    "brand identity systems",
    "B2B SaaS redesign",
    "EUR fixed-price software sprint",
  ],
  authors: [{ name: "Kemtrid Studio" }],
  creator: "Kemtrid Studio",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: getSiteUrl(),
    siteName: "Kemtrid",
    title: "Kemtrid — Productized Web Elevation, Brand Systems & App MVPs",
    description:
      "Fixed-sprint web elevation, brand systems, and shippable Next.js MVPs engineered with Swiss grid precision and 95+ Lighthouse telemetry.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Kemtrid — Productized Web Elevation, Brand Systems & App MVPs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kemtrid — Productized Web Elevation, Brand Systems & App MVPs",
    description:
      "Fixed-sprint web elevation, brand systems, and shippable Next.js MVPs in transparent EUR models.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export function buildJsonLdGraph() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Kemtrid",
        url: siteUrl,
        logo: `${siteUrl}/brand/kemtrid-logo.png`,
        email: SITE_META.email,
        description:
          "Productized web elevation, visual brand systems, and modular software MVP engineering studio.",
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#service`,
        name: "Kemtrid — Productized Web Elevation, Brand Systems & App MVPs",
        url: siteUrl,
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: "Worldwide",
        priceRange: "€1,800 - €12,500",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Kemtrid Productized Engineering Models",
          itemListElement: PRODUCT_MODELS.map((model, index) => ({
            "@type": "Offer",
            position: index + 1,
            name: `${model.code} — ${model.name}`,
            description: `${model.idealClient} Deliverables: ${model.deliverablesSummary}`,
            priceCurrency: "EUR",
            price: model.foundingEur,
            priceSpecification: [
              {
                "@type": "UnitPriceSpecification",
                name: "Founding Cohort Rate",
                priceCurrency: "EUR",
                price: model.foundingEur,
              },
              {
                "@type": "PriceSpecification",
                name: "Standard Range",
                priceCurrency: "EUR",
                minPrice: model.baseMinEur,
                maxPrice: model.baseMaxEur,
              },
            ],
            eligibleDuration: {
              "@type": "QuantitativeValue",
              minValue: model.sprintMinDays,
              maxValue: model.sprintMaxDays,
              unitCode: "DAY",
            },
          })),
        },
      },
    ],
  };
}
