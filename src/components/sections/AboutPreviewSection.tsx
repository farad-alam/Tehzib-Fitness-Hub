import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, GraduationCap } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { homeCopy, type LocaleHomeCopy } from "@/data/home-copy";

interface AboutPreviewSectionProps {
  locale: Locale;
  aboutData?: LocaleHomeCopy["about"];
  portraitUrl?: string;
}

export function AboutPreviewSection({
  locale,
  aboutData,
  portraitUrl = "/images/tehzib-portrait.webp",
}: AboutPreviewSectionProps) {
  const about = aboutData || homeCopy[locale].about;

  return (
    <section
      id="about"
      className="border-b border-[#E4E2DA] bg-white py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] max-w-[390px] overflow-hidden rounded-[22px] border border-[#E4E2DA] bg-[#E6EEE9] shadow-sm">
              <Image
                src={portraitUrl}
                alt={locale === "bn" ? "তেহজীব রহমান" : "Tehzib Rahman"}
                fill
                sizes="(max-width: 1024px) 100vw, 390px"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Bio, Professional Certifications & University Coursework */}
          <div className="lg:col-span-7">
            <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#D9792B]">
              {about.eyebrow}
            </p>
            <h2 className="font-display mt-2 text-[30px] font-bold leading-tight text-[#1F4D3A] sm:text-[38px]">
              {about.heading}
            </h2>
            <p className="mt-2 text-[17px] font-bold text-[#1B1F1C]">
              {about.subheading}
            </p>
            <p className="mt-4 text-[17px] leading-[1.8] text-[#3E4541]">
              {about.body}
            </p>

            {/* Professional Certifications (ISSA & NESTA) */}
            <div className="mt-7">
              <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-[#1F4D3A]">
                <Award className="h-4 w-4 text-[#D9792B]" />
                <span>{about.certificationsHeading}</span>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {about.certifications.map((cred) => (
                  <div
                    key={cred.title}
                    className="flex flex-col justify-between rounded-2xl border border-[#E4E2DA] bg-[#F7F6F2] p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-en inline-flex items-center gap-1 rounded-md bg-[#E6EEE9] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1F4D3A]">
                          {cred.badgeCode}
                        </span>
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#1F4D3A]">
                          {cred.status}
                        </span>
                      </div>
                      <h3 className="font-en mt-2.5 text-[15px] font-bold leading-snug text-[#1B1F1C]">
                        {cred.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-[#5B625D]">
                      {cred.issuer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* University Coursework (Online) */}
            <div className="mt-6">
              <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-[#1F4D3A]">
                <GraduationCap className="h-4 w-4 text-[#D9792B]" />
                <span>{about.courseworkHeading}</span>
              </div>
              <ul className="mt-3 space-y-2 rounded-2xl border border-[#E4E2DA] bg-[#F7F6F2] p-4">
                {about.coursework.map((cw) => (
                  <li
                    key={cw.course}
                    className="font-en flex flex-wrap items-baseline gap-x-2 text-[14px] text-[#1B1F1C]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full bg-[#D9792B]" />
                    <strong className="font-bold text-[#1F4D3A]">
                      {cw.university}
                    </strong>
                    <span className="text-[#5B625D]">—</span>
                    <span className="text-[#3E4541]">{cw.course}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7">
              <Link
                href={localizedPath("/about", locale)}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#1F4D3A] px-6 py-3 text-[15px] font-bold text-[#1F4D3A] transition-colors hover:bg-[#E6EEE9]"
              >
                <span>{about.linkLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
