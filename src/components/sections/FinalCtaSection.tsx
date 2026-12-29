import type { Locale } from "@/lib/i18n";
import { homeCopy } from "@/data/home-copy";
import { ChatButton } from "@/components/ui/ChatButtons";

interface FinalCtaSectionProps {
  locale: Locale;
  headingOverride?: string;
  textOverride?: string;
}

export function FinalCtaSection({
  locale,
  headingOverride,
  textOverride,
}: FinalCtaSectionProps) {
  const { finalCta } = homeCopy[locale];

  return (
    <section className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 md:py-16">
      <div className="relative overflow-hidden rounded-[26px] bg-[#1F4D3A] px-7 py-10 text-white shadow-[0_14px_40px_rgba(31,77,58,0.18)] sm:px-12 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#2C6650]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 right-20 h-44 w-44 rounded-full bg-[#D9792B]/30"
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-[30px] font-bold leading-tight text-white sm:text-[38px]">
              {headingOverride || finalCta.heading}
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-[#CFE0D6]">
              {textOverride || finalCta.text}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ChatButton
              channel="whatsapp"
              intent="hero"
              locale={locale}
              label={finalCta.primaryCta}
              ctaId="final_cta_wa"
              variant="accent"
              size="lg"
            />
            <ChatButton
              channel="messenger"
              intent="hero"
              locale={locale}
              label={finalCta.secondaryCta}
              ctaId="final_cta_msg"
              variant="light"
              size="lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
