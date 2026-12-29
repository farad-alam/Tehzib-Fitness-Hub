import type { Locale } from "@/lib/i18n";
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

export function HomePageView({ locale }: HomePageViewProps) {
  return (
    <>
      <HeroSection locale={locale} />
      <ProofStripSection locale={locale} />
      <EmpathySection locale={locale} />
      <MethodSection locale={locale} />
      <ReviewsSection locale={locale} />
      <ProgramsSection locale={locale} />
      <HowItWorksSection locale={locale} />
      <AboutPreviewSection locale={locale} />
      <FaqSection locale={locale} />
      <LatestArticlesSection locale={locale} />
      <NewsletterSection locale={locale} />
      <FinalCtaSection locale={locale} />
    </>
  );
}
