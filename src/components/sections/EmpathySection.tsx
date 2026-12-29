import { CheckCircle2 } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { homeCopy, type LocaleHomeCopy } from "@/data/home-copy";
import { ChatButton } from "@/components/ui/ChatButtons";

interface EmpathySectionProps {
  locale: Locale;
  empathyData?: LocaleHomeCopy["empathy"];
}

export function EmpathySection({ locale, empathyData }: EmpathySectionProps) {
  const empathy = empathyData || homeCopy[locale].empathy;

  return (
    <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 md:py-20">
      <div className="rounded-[24px] border border-[#E4E2DA] bg-white p-7 shadow-2xs sm:p-10 lg:p-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#D9792B]">
              {empathy.eyebrow}
            </p>
            <h2 className="font-display mt-2.5 text-[30px] font-bold leading-tight text-[#1F4D3A] sm:text-[38px]">
              {empathy.heading}
            </h2>
            <p className="mt-5 rounded-2xl border border-[#F3D9C4] bg-[#FBE9DA]/70 px-5 py-4 text-[17px] font-semibold leading-relaxed text-[#1B1F1C]">
              {empathy.closing}
            </p>
            <div className="mt-6">
              <ChatButton
                channel="whatsapp"
                intent="empathy"
                locale={locale}
                label={empathy.cta}
                ctaId="empathy_wa"
                variant="accent"
                size="md"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="space-y-3.5">
              {empathy.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#E4E2DA] bg-[#F7F6F2] px-5 py-4"
                >
                  <CheckCircle2
                    className="mt-1 h-5 w-5 shrink-0 text-[#D9792B]"
                    aria-hidden="true"
                  />
                  <span className="text-[16px] leading-relaxed text-[#1B1F1C] sm:text-[17px]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
