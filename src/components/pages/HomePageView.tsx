import type { Locale } from "@/lib/i18n";
import {
  getArticles,
  getHomePageCopy,
  getReviews,
  getSiteSettings,
} from "@/lib/data/cms";
import {
  JsonLd,
  buildCoachPersonJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
} from "@/components/seo/JsonLd";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProofStripSection } from "@/components/sections/ProofStripSection";
import { EmpathySection } from "@/components/sections/EmpathySection";
import { MethodSection } from "@/components/sections/MethodSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { AboutPreviewSection } from "@/components/sections/AboutPreviewSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { LatestArticlesSection } from "@/components/sections/LatestArticlesSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

interface HomePageViewProps {
  locale: Locale;
}

export async function HomePageView({ locale }: HomePageViewProps) {
  const [copy, reviews, articles, settings] = await Promise.all([
    getHomePageCopy(locale),
    getReviews(),
    getArticles(locale),
    getSiteSettings(),
  ]);

  return (
    <>
      <JsonLd data={buildCoachPersonJsonLd()} />
      <JsonLd data={buildServiceJsonLd()} />
      <JsonLd data={buildFaqJsonLd(copy.faq.items)} />
      <HeroSection
        locale={locale}
        heroData={copy.hero}
        portraitUrl={settings.portraitUrl}
      />
      <ProofStripSection locale={locale} reviews={reviews} />
      <EmpathySection locale={locale} empathyData={copy.empathy} />
      <MethodSection locale={locale} />
      <ReviewsSection locale={locale} reviewsData={reviews} />
      <ProgramsSection
        locale={locale}
        programsData={copy.programs}
        showCapacityNote={settings.showMentorshipCapacity}
        capacityText={settings.mentorshipCapacityText[locale]}
      />
      <HowItWorksSection locale={locale} />
      <AboutPreviewSection
        locale={locale}
        aboutData={copy.about}
        portraitUrl={settings.portraitUrl}
      />
      <FaqSection locale={locale} items={copy.faq.items} />
      <LatestArticlesSection locale={locale} articlesData={articles} />
      <NewsletterSection locale={locale} />
      <FinalCtaSection
        locale={locale}
        headingOverride={copy.finalCta.heading}
        textOverride={copy.finalCta.text}
      />
    </>
  );
}
