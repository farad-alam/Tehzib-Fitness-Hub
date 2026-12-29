import { BatteryCharging, BookOpen, Clock, Utensils } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { homeCopy } from "@/data/home-copy";

interface MethodSectionProps {
  locale: Locale;
}

const iconMap = {
  clock: Clock,
  battery: BatteryCharging,
  utensils: Utensils,
  book: BookOpen,
};

export function MethodSection({ locale }: MethodSectionProps) {
  const { method } = homeCopy[locale];

  return (
    <section className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-8 md:pb-20">
      <div className="max-w-2xl">
        <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#D9792B]">
          {method.eyebrow}
        </p>
        <h2 className="font-display mt-2 text-[30px] font-bold leading-tight text-[#1F4D3A] sm:text-[38px]">
          {method.heading}
        </h2>
        <p className="mt-3 text-[16px] leading-relaxed text-[#5B625D] sm:text-[17px]">
          {method.subheading}
        </p>
      </div>

      <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {method.items.map((item) => {
          const Icon = iconMap[item.icon];
          return (
            <div
              key={item.title}
              className="flex flex-col rounded-[20px] border border-[#E4E2DA] bg-white p-6 transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(31,77,58,0.07)]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6EEE9] text-[#1F4D3A]">
                <Icon className="h-6 w-6 text-[#D9792B]" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-[20px] font-bold leading-snug text-[#1F4D3A]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#3E4541]">
                {item.copy}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
