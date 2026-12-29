import { Check, Info, Sparkles } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { homeCopy, type LocaleHomeCopy } from "@/data/home-copy";
import { ChatButton } from "@/components/ui/ChatButtons";

interface ProgramsSectionProps {
  locale: Locale;
  programsData?: LocaleHomeCopy["programs"];
  showCapacityNote?: boolean;
  capacityText?: string;
}

export function ProgramsSection({
  locale,
  programsData,
  showCapacityNote = true,
  capacityText,
}: ProgramsSectionProps) {
  const programs = programsData || homeCopy[locale].programs;
  const resolvedCapacity = capacityText || programs.capacityNote;

  return (
    <section
      id="programs"
      className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 md:py-20"
    >
      <div className="max-w-2xl">
        <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#D9792B]">
          {programs.eyebrow}
        </p>
        <h2 className="font-display mt-2 text-[30px] font-bold leading-tight text-[#1F4D3A] sm:text-[38px]">
          {programs.heading}
        </h2>
        <p className="mt-2.5 text-[16px] text-[#5B625D] sm:text-[17px]">
          {programs.subheading}
        </p>
      </div>

      <div className="mt-9 grid gap-6 lg:grid-cols-2">
        {programs.items.map((item) => (
          <div
            key={item.key}
            className={`relative flex flex-col rounded-[22px] bg-white p-7 sm:p-9 ${
              item.highlighted
                ? "border-2 border-[#D9792B] shadow-[0_14px_36px_rgba(217,121,43,0.12)]"
                : "border border-[#E4E2DA] shadow-2xs"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-[26px] font-bold text-[#1F4D3A] sm:text-[28px]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-[14px] font-semibold text-[#5B625D]">
                  {item.subtitle}
                </p>
              </div>
              {item.badge && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBE9DA] px-3.5 py-1.5 text-[12px] font-bold text-[#9A4C10]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.badge}
                </span>
              )}
            </div>

            <div className="mt-6 grid gap-3 rounded-2xl bg-[#F7F6F2] p-4 sm:grid-cols-2">
              <div>
                <div className="text-[12px] font-bold uppercase tracking-wider text-[#5B625D]">
                  {item.forWhomLabel}
                </div>
                <div className="mt-1 text-[15px] font-semibold text-[#1B1F1C]">
                  {item.forWhom}
                </div>
              </div>
              <div>
                <div className="text-[12px] font-bold uppercase tracking-wider text-[#5B625D]">
                  {item.durationLabel}
                </div>
                <div className="mt-1 text-[15px] font-semibold text-[#1F4D3A]">
                  {item.duration}
                </div>
              </div>
            </div>

            <div className="mt-6 flex-1">
              <div className="text-[13px] font-bold uppercase tracking-wider text-[#5B625D]">
                {item.includedLabel}
              </div>
              <ul className="mt-3.5 space-y-3">
                {item.included.map((feat) => (
                  <li key={feat} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E6EEE9] text-[#1F4D3A]">
                      <Check className="h-3.5 w-3.5 stroke-[2.6]" />
                    </span>
                    <span className="text-[15px] leading-relaxed text-[#3E4541]">
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-2">
              <ChatButton
                channel="whatsapp"
                intent={item.key}
                locale={locale}
                label={item.ctaLabel}
                ctaId={`program_${item.key}_wa`}
                variant={item.highlighted ? "accent" : "primary"}
                size="lg"
                className="w-full"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Honest Monthly Capacity + Pricing Transparency */}
      <div className="mt-6 grid gap-4 md:grid-cols-12">
        {showCapacityNote && (
          <div className="flex items-center gap-3 rounded-2xl border border-[#F3D9C4] bg-[#FBE9DA]/70 px-5 py-4 md:col-span-5">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#D9792B]" />
            <p className="text-[15px] font-bold text-[#1B1F1C]">
              {resolvedCapacity}
            </p>
          </div>
        )}
        <div
          className={`flex items-start gap-3 rounded-2xl border border-[#E4E2DA] bg-white px-5 py-4 ${
            showCapacityNote ? "md:col-span-7" : "md:col-span-12"
          }`}
        >
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1F4D3A]" />
          <p className="text-[14px] leading-relaxed text-[#3E4541]">
            {programs.pricingTransparency}
          </p>
        </div>
      </div>
    </section>
  );
}
