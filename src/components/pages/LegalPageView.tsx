import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import type { LegalDocument } from "@/data/legal";

interface LegalPageViewProps {
  locale: Locale;
  doc: LegalDocument;
}

export function LegalPageView({ locale, doc }: LegalPageViewProps) {
  const isBn = locale === "bn";

  return (
    <section className="mx-auto max-w-[820px] px-5 py-14 sm:px-8 md:py-18">
      <div className="rounded-[24px] border border-[#E4E2DA] bg-white p-7 sm:p-12">
        <div className="text-[13px] font-bold uppercase tracking-wider text-[#D9792B]">
          {isBn ? `সর্বশেষ হালনাগাদ: ${doc.updatedAt}` : `Last updated: ${doc.updatedAt}`}
        </div>
        <h1 className="font-display mt-2.5 text-[32px] font-bold leading-tight text-[#1F4D3A] sm:text-[40px]">
          {doc.title}
        </h1>
        <p className="mt-4 text-[17px] leading-[1.8] text-[#3E4541]">
          {doc.intro}
        </p>

        <div className="mt-9 space-y-8 border-t border-[#E4E2DA] pt-8">
          {doc.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="text-[20px] font-bold text-[#1F4D3A]">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-[16px] leading-[1.85] text-[#3E4541]">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-[#E4E2DA] pt-6 text-[14px] text-[#5B625D]">
          {isBn ? "কোনো প্রশ্ন থাকলে " : "Questions? "}
          <Link
            href={localizedPath("/contact", locale)}
            className="font-bold text-[#1F4D3A] underline underline-offset-4 hover:text-[#D9792B]"
          >
            {isBn ? "যোগাযোগ পেজে যান" : "Visit our Contact page"}
          </Link>
          .
        </div>
      </div>
    </section>
  );
}
