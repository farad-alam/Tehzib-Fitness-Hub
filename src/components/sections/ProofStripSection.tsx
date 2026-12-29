import { Quote } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { homeCopy } from "@/data/home-copy";
import { proofStripLeadReview, type ClientReview } from "@/data/reviews";

interface ProofStripSectionProps {
  locale: Locale;
  reviews?: ClientReview[];
}

export function ProofStripSection({
  locale,
  reviews,
}: ProofStripSectionProps) {
  const { proof } = homeCopy[locale];
  const leadReview =
    reviews?.find((r) => r.isProofStripLead) || proofStripLeadReview;

  return (
    <section
      aria-label={locale === "bn" ? "অভিজ্ঞতা ও বিশ্বাসযোগ্যতা" : "Proof and credentials"}
      className="bg-white py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* 4 Trust Metrics */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {proof.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#E4E2DA] bg-[#F7F6F2] px-5 py-4"
            >
              <div className="font-display text-[24px] font-bold leading-tight text-[#1F4D3A] sm:text-[28px]">
                {stat.value}
              </div>
              <div className="mt-1 text-[14px] font-medium text-[#5B625D]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* First Review Directly Under Proof Strip (Within First 2 Screens) */}
        <div className="mt-6 rounded-2xl border border-[#D6E6DC] bg-[#E6EEE9]/65 px-6 py-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:px-8">
          <div className="flex items-start gap-4">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1F4D3A] text-white">
              <Quote className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-en text-[18px] font-semibold leading-snug text-[#1B1F1C] sm:text-[20px]">
                “{leadReview.quote}”
              </p>
              <p className="font-en mt-1.5 text-[14px] text-[#3E4541]">
                <strong className="font-bold text-[#1F4D3A]">
                  {leadReview.name}
                </strong>{" "}
                · {leadReview.occupation}
              </p>
            </div>
          </div>
          <span className="mt-3 inline-flex shrink-0 rounded-full bg-white px-3.5 py-1 text-[12px] font-bold text-[#1F4D3A] sm:mt-0">
            {proof.reviewLabel}
          </span>
        </div>
      </div>
    </section>
  );
}
