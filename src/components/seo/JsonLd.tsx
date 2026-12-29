import { SITE_URL, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/data/site-config";
import type { FaqItem } from "@/data/home-copy";
import type { ArticleItem } from "@/data/articles";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function buildCoachPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Tehzib Rahman",
    alternateName: "তেহজীব রহমান",
    jobTitle: "Health Coach & Strength Training Specialist",
    url: SITE_URL,
    image: `${SITE_URL}/images/tehzib-portrait.webp`,
    sameAs: [siteConfig.facebookPageUrl],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "Health Coach (ISSA)",
        recognizedBy: {
          "@type": "Organization",
          name: "International Sports Sciences Association",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Fitness Nutrition Coach (NESTA)",
        recognizedBy: {
          "@type": "Organization",
          name: "National Exercise & Sports Trainers Association",
        },
      },
    ],
    knowsAbout: [
      "Strength Training for Beginners",
      "Home Dumbbell Workouts",
      "Bangladeshi Everyday Nutrition",
      "Sustainable Fat Loss",
    ],
  };
}

export function buildServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.brandShort,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo-full.webp`,
    image: `${SITE_URL}/images/tehzib-portrait.webp`,
    telephone: siteConfig.whatsappDisplay,
    email: siteConfig.email,
    areaServed: [
      "Bangladesh",
      "United Kingdom",
      "United States",
      "Canada",
      "Australia",
    ],
    availableLanguage: ["Bengali", "English"],
    sameAs: [siteConfig.facebookPageUrl],
  };
}

export function buildFaqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildArticleJsonLd(article: ArticleItem, locale: Locale) {
  const url =
    locale === "en"
      ? `${SITE_URL}/en/articles/${article.slug}`
      : `${SITE_URL}/articles/${article.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    inLanguage: article.language === "bn" ? "bn-BD" : "en",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Person",
      name: "Tehzib Rahman",
      url: `${SITE_URL}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandShort,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo-full.webp`,
      },
    },
  };
}
