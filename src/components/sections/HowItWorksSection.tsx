import type { Locale } from "@/lib/i18n";
import { homeCopy } from "@/data/home-copy";

interface HowItWorksSectionProps {
  locale: Locale;
}

export function HowItWorksSection({ locale }: HowItWorksSectionProps) {
  const { howItWorks } = homeCopy[locale];

  return (
    <section className="bg-[#1F4D3A] py-16 text-[#F7F6F2] md:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#F3D9C4]">
            {howItWorks.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-[30px] font-bold leading-tight text-white sm:text-[38px]">
            {howItWorks.heading}
          </h2>
          <p className="mt-2.5 text-[16px] text-[#CFE0D6] sm:text-[17px]">
            {howItWorks.subheading}
          </p>
        </div>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {howItWorks.steps.map((step) => (
            <li
              key={step.number}
              className="flex flex-col rounded-[18px] border border-[#3B7B62]/60 bg-[#2C6650] p-6"
            >
              <span className="font-display inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F6F2] text-[15px] font-bold text-[#1F4D3A]">
                {step.number}
              </span>
              <h3 className="mt-4 text-[18px] font-bold leading-snug text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#DCE8E1]">
                {step.desc}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
