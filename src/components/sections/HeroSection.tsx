import Image from "next/image";
import { Award, ShieldCheck } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { homeCopy, type LocaleHomeCopy } from "@/data/home-copy";
import { ChatButton } from "@/components/ui/ChatButtons";

interface HeroSectionProps {
  locale: Locale;
  heroData?: LocaleHomeCopy["hero"];
  portraitUrl?: string;
}

export function HeroSection({
  locale,
  heroData,
  portraitUrl = "/images/tehzib-portrait.webp",
}: HeroSectionProps) {
  const hero = heroData || homeCopy[locale].hero;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#E4E2DA] bg-[#F7F6F2]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#E6EEE9]/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#FBE9DA]/60 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-12 sm:px-8 md:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
        {/* Left Copy Column */}
        <div className="lg:col-span-7">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E4E2DA] bg-white px-4 py-1.5 text-[13px] font-bold tracking-wide text-[#D9792B] shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-[#D9792B]" />
            <span>{hero.eyebrow}</span>
          </div>

          <h1
            className={`font-display font-bold text-[#1F4D3A] ${
              locale === "bn"
                ? "text-[36px] leading-[1.2] sm:text-[48px] lg:text-[56px]"
                : "text-[34px] leading-[1.12] sm:text-[46px] lg:text-[52px]"
            }`}
          >
            {hero.headline}
          </h1>

          <p className="mt-5 max-w-[600px] text-[17px] leading-[1.75] text-[#3E4541] sm:text-[19px]">
            {hero.text}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <ChatButton
              channel="whatsapp"
              intent="hero"
              locale={locale}
              label={hero.primaryCta}
              ctaId="hero_wa"
              variant="primary"
              size="lg"
            />
            <ChatButton
              channel="messenger"
              intent="hero"
              locale={locale}
              label={hero.secondaryCta}
              ctaId="hero_msg"
              variant="outline"
              size="lg"
            />
          </div>

          <p className="mt-4 inline-flex items-center gap-2 text-[14px] font-medium text-[#5B625D]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#1F4D3A]" />
            <span>{hero.reassurance}</span>
          </p>
        </div>

        {/* Right Portrait Card (Unobstructed WebP Studio Portrait + Clean Caption Footer) */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-[420px] overflow-hidden rounded-[24px] border border-[#E4E2DA] bg-white p-3.5 shadow-[0_14px_40px_rgba(31,77,58,0.10)]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px] bg-[#E6EEE9]">
              <Image
                src={portraitUrl}
                alt={
                  locale === "bn"
                    ? "তেহজীব রহমান — হেলথ ও স্ট্রেংথ ট্রেইনিং কোচ"
                    : "Tehzib Rahman — Health & Strength Training Coach"
                }
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-top"
              />
            </div>

            <div className="flex items-center justify-between gap-3 px-2 pb-1.5 pt-4">
              <div>
                <div className="text-[17px] font-bold leading-snug text-[#1F4D3A]">
                  {hero.photoCaptionTitle}
                </div>
                <div className="mt-0.5 text-[13px] text-[#5B625D]">
                  {hero.photoCaptionSub}
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#E6EEE9] px-3 py-1.5 text-[12px] font-bold text-[#1F4D3A]">
                <Award className="h-3.5 w-3.5 text-[#D9792B]" />
                {hero.photoBadge}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
