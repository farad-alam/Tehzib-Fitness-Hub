import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  GraduationCap,
  HeartHandshake,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { homeCopy } from "@/data/home-copy";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

interface AboutPageViewProps {
  locale: Locale;
}

export function AboutPageView({ locale }: AboutPageViewProps) {
  const isBn = locale === "bn";
  const { about } = homeCopy[locale];

  return (
    <>
      {/* Hero Split */}
      <section className="border-b border-[#E4E2DA] bg-white py-14 md:py-18">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#D9792B]">
              {about.eyebrow}
            </p>
            <h1 className="font-display mt-3 text-[34px] font-bold leading-tight text-[#1F4D3A] sm:text-[48px]">
              {about.heading}
            </h1>
            <p className="mt-3 text-[19px] font-bold text-[#1B1F1C]">
              {about.subheading}
            </p>
            <p className="mt-4 text-[17px] leading-[1.85] text-[#3E4541]">
              {about.body}
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#E4E2DA] pt-6">
              <div>
                <div className="font-display text-[26px] font-bold text-[#1F4D3A]">
                  {isBn ? "৮০০+" : "800+"}
                </div>
                <div className="text-[13px] text-[#5B625D]">
                  {isBn ? "অনলাইন ক্লায়েন্ট" : "Clients coached"}
                </div>
              </div>
              <div>
                <div className="font-display text-[26px] font-bold text-[#1F4D3A]">
                  {isBn ? "১.১৫ লাখ+" : "115k+"}
                </div>
                <div className="text-[13px] text-[#5B625D]">
                  {isBn ? "ফেসবুক পাঠক" : "Facebook readers"}
                </div>
              </div>
              <div>
                <div className="font-display text-[26px] font-bold text-[#1F4D3A]">
                  {isBn ? "৫+ দেশ" : "5+ Countries"}
                </div>
                <div className="text-[13px] text-[#5B625D]">
                  BD · UK · US · CA · AU
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] max-w-[400px] overflow-hidden rounded-[24px] border border-[#E4E2DA] bg-[#E6EEE9] shadow-md">
              <Image
                src="/images/tehzib-portrait.webp"
                alt={isBn ? "তেহজীব রহমান" : "Tehzib Rahman"}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Professional Certifications & University Coursework */}
      <section className="border-b border-[#E4E2DA] bg-[#F7F6F2] py-16">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Professional Certifications */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.08em] text-[#D9792B]">
                <Award className="h-4 w-4" />
                <span>{about.certificationsHeading}</span>
              </div>
              <h2 className="font-display mt-2 text-[28px] font-bold text-[#1F4D3A] sm:text-[32px]">
                {isBn ? "আন্তর্জাতিক প্রফেশনাল সার্টিফিকেশন" : "Professional Certifications"}
              </h2>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {about.certifications.map((cred) => (
                  <div
                    key={cred.title}
                    className="flex flex-col overflow-hidden rounded-[20px] border border-[#E4E2DA] bg-white shadow-2xs"
                  >
                    <div className="flex h-36 flex-col items-center justify-center border-b border-[#E4E2DA] bg-gradient-to-br from-[#1F4D3A] to-[#2C6650] p-5 text-center text-white">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15">
                        <Award className="h-5 w-5 text-[#FBE9DA]" />
                      </div>
                      <div className="font-en mt-2.5 text-[13px] font-extrabold tracking-[0.16em] text-[#FBE9DA]">
                        {cred.badgeCode}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#CFE0D6]">
                        {cred.issuer}
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <span className="w-fit rounded-full bg-[#E6EEE9] px-3 py-1 text-[11px] font-bold text-[#1F4D3A]">
                        {cred.status}
                      </span>
                      <h3 className="font-en mt-3 text-[17px] font-bold text-[#1B1F1C]">
                        {cred.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#5B625D]">
                        {cred.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* University Coursework (Online) */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.08em] text-[#D9792B]">
                <GraduationCap className="h-4 w-4" />
                <span>{about.courseworkHeading}</span>
              </div>
              <h2 className="font-display mt-2 text-[28px] font-bold text-[#1F4D3A] sm:text-[32px]">
                {isBn
                  ? "বিশ্ববিদ্যালয় কোর্সওয়ার্ক (অনলাইন)"
                  : "University Coursework (Online)"}
              </h2>

              <div className="mt-6 space-y-4">
                {about.coursework.map((cw, idx) => (
                  <div
                    key={cw.course}
                    className="flex items-start gap-4 rounded-[20px] border border-[#E4E2DA] bg-white p-5 shadow-2xs"
                  >
                    <span className="font-en flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6EEE9] text-[14px] font-extrabold text-[#1F4D3A]">
                      0{idx + 1}
                    </span>
                    <div>
                      <div className="font-en text-[13px] font-bold uppercase tracking-wide text-[#D9792B]">
                        {cw.university}
                      </div>
                      <h3 className="font-en mt-1 text-[17px] font-bold text-[#1B1F1C]">
                        {cw.course}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#E4E2DA] bg-white p-5 text-[14px] text-[#3E4541]">
            <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-[#1F4D3A]" />
            <span>
              {isBn
                ? "প্রতিটি কোচিং প্রোগ্রাম ও পুষ্টি গাইড আন্তর্জাতিকভাবে স্বীকৃত এক্সারসাইজ সায়েন্স, অ্যানাটমি ও নিউট্রিশন বিজ্ঞানের ওপর ভিত্তি করে তৈরি।"
                : "Every workout and meal plan is grounded in exercise science, musculoskeletal anatomy, and evidence-based nutrition."}
            </span>
          </div>
        </div>
      </section>

      {/* Coaching Philosophy & Writing */}
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-7">
            <h2 className="font-display text-[28px] font-bold text-[#1F4D3A] sm:text-[34px]">
              {isBn
                ? "কেন সাধারণ মানুষের জন্য স্ট্রেংথ ট্রেইনিং বেছে নিলাম"
                : "Why I focus on everyday strength instead of extreme fitness"}
            </h2>
            <p className="text-[17px] leading-[1.85] text-[#3E4541]">
              {isBn
                ? "বাংলাদেশের বেশিরভাগ সাধারণ মানুষ — বিশেষ করে কর্মজীবী মানুষ ও গৃহিণী মায়েরা — ফিটনেস বলতে শুধু কঠিন ডায়েট আর ক্লান্তিকর কার্ডিও বোঝেন। ফলে বারবার শুরু করেও ব্যথা, দুর্বলতা আর সময়ের অভাবে হাল ছেড়ে দেন।"
                : "Most everyday people — especially busy mothers, parents, and desk workers — are only ever shown extreme fat-loss diets or intimidating gym routines. So they keep starting, getting exhausted, and blaming themselves."}
            </p>
            <p className="text-[17px] leading-[1.85] text-[#3E4541]">
              {isBn
                ? "আমার লক্ষ্য খুব সহজ: বিজ্ঞানসম্মত স্ট্রেংথ ট্রেইনিং আর বাড়ির স্বাভাবিক খাবারকে এতটা সহজ করে তোলা, যাতে একজন মা ঘরে বসেই এক জোড়া ডাম্বেল দিয়ে শক্তি বাড়াতে পারেন, কিংবা একজন ব্যস্ত চাকরিজীবী অফিস আর পরিবার সামলেও সারা জীবন সুস্থ থাকতে পারেন।"
                : "My goal is simple: make evidence-based strength training and normal family food so practical that a stay-at-home mother with one pair of dumbbells, or a busy parent working long hours, can build strength and energy that lasts for decades."}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[22px] border border-[#D6E6DC] bg-[#E6EEE9]/65 p-7">
              <div className="flex items-center gap-2.5 text-[#1F4D3A]">
                <BookOpen className="h-5 w-5 text-[#D9792B]" />
                <h3 className="text-[19px] font-bold">
                  {isBn ? "লেখার মাধ্যমে হাজারো মানুষের পাশে" : "Helping thousands through writing"}
                </h3>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-[#3E4541]">
                {isBn
                  ? "ইন্টারনেটে ওজন কমানো আর ডায়েট নিয়ে ভুল তথ্যের অভাব নেই। সবাই যেন বিনামূল্যে সঠিক, সহজ আর বাস্তব গাইড পড়ে নিজের শরীরকে বুঝতে পারেন — সে কারণেই ফেসবুকে ১ লাখ ১৫ হাজার+ পাঠকের পাশাপাশি এই ওয়েবসাইটে নিয়মিত লেখা।"
                  : "Misinformation around weight loss and Bengali food is everywhere. Writing clear, free guides lets thousands of readers understand their bodies and start safely before ever considering coaching."}
              </p>
              <Link
                href={localizedPath("/articles", locale)}
                className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-bold text-[#1F4D3A] hover:text-[#D9792B]"
              >
                <span>{isBn ? "সব আর্টিকেল পড়ুন" : "Explore all articles"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection locale={locale} />
    </>
  );
}
