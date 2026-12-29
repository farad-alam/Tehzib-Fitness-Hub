import { Lock, Quote } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { getReviews } from "@/lib/data/cms";
import { ChatButton } from "@/components/ui/ChatButtons";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

interface ReviewsPageViewProps {
  locale: Locale;
}

export async function ReviewsPageView({ locale }: ReviewsPageViewProps) {
  const isBn = locale === "bn";
  const allReviews = await getReviews();
  const groups = [
    allReviews.slice(0, 3),
    allReviews.slice(3, 6),
    allReviews.slice(6),
  ].filter((g) => g.length > 0);

  const midCtas = isBn
    ? [
        {
          heading: "আপনার জীবনের সাথে মানানসই প্ল্যান চান?",
          text: "ঘরে বা জিমে — আপনার লক্ষ্য আর রুটিন লিখে একটি মেসেজ দিন।",
        },
        {
          heading: "মেন্টরশিপ নাকি কনসালটেন্সি — কোনটা আপনার জন্য ভালো?",
          text: "দুই লাইনে আপনার বর্তমান অবস্থা লিখুন, আমরা স্পষ্টভাবে জানিয়ে দেব।",
        },
      ]
    : [
        {
          heading: "Want a program built around your real schedule?",
          text: "Tell us your goal and whether you train at home or a gym — no pressure.",
        },
        {
          heading: "Unsure between Mentorship and Consultancy?",
          text: "Send a short message and we’ll help you choose the right fit.",
        },
      ];

  return (
    <>
      <section className="border-b border-[#E4E2DA] bg-white py-14 md:py-18">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#D9792B]">
            {isBn ? "ক্লায়েন্ট রিভিউ" : "Client Reviews"}
          </p>
          <h1 className="font-display mt-3 max-w-3xl text-[34px] font-bold leading-tight text-[#1F4D3A] sm:text-[48px]">
            {isBn
              ? "যাঁরা তেহজীব রহমানের সাথে কাজ করেছেন"
              : "Real words from people coached by Tehzib"}
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[#3E4541]">
            {isBn
              ? "সব রিভিউ ক্লায়েন্টদের নিজস্ব ভাষায় তুলে ধরা হয়েছে। সবার ব্যক্তিগত গোপনীয়তা রক্ষার জন্য আমরা কোনো ক্লায়েন্টের ছবি ব্যবহার করি না।"
              : "All nine reviews are shown in each client’s original language (Bangla or English) without editing. We keep reviews text-only to respect client privacy."}
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#E6EEE9] px-4 py-2 text-[13px] font-bold text-[#1F4D3A]">
            <Lock className="h-4 w-4 text-[#D9792B]" />
            <span>
              {isBn
                ? "৮০০+ অনলাইন ক্লায়েন্ট · প্রাইভেসি-সুরক্ষিত টেক্সট রিভিউ"
                : "800+ clients coached · Privacy-first text reviews"}
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8">
        <div className="space-y-12">
          {groups.map((group, groupIdx) => (
            <div key={groupIdx} className="space-y-8">
              <div className="grid gap-6 md:grid-cols-3">
                {group.map((review) => (
                  <figure
                    key={review.id}
                    className="flex h-full flex-col justify-between rounded-[20px] border border-[#E4E2DA] bg-white p-7 shadow-2xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Quote
                          className="h-6 w-6 text-[#D9792B]/80"
                          aria-hidden="true"
                        />
                        <span className="rounded-full bg-[#F7F6F2] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#5B625D]">
                          {review.program === "mentorship"
                            ? isBn
                              ? "মেন্টরশিপ"
                              : "Mentorship"
                            : isBn
                              ? "কনসালটেন্সি"
                              : "Consultancy"}
                        </span>
                      </div>
                      <blockquote
                        className={`mt-4 text-[17px] leading-[1.75] text-[#1B1F1C] ${
                          review.language === "bn" ? "font-bn" : "font-en"
                        }`}
                      >
                        “{review.quote}”
                      </blockquote>
                    </div>

                    <figcaption className="mt-6 border-t border-[#E4E2DA] pt-4">
                      <div className="font-en text-[15px] font-bold text-[#1F4D3A]">
                        {review.name}
                      </div>
                      <div className="font-en mt-0.5 text-[13px] text-[#5B625D]">
                        {review.occupation}
                        {review.location ? ` · ${review.location}` : ""}
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>

              {/* Contextual Chat CTA After Every 3 Reviews */}
              {groupIdx < 2 && (
                <div className="flex flex-col items-start justify-between gap-5 rounded-[22px] border border-[#D6E6DC] bg-[#E6EEE9]/70 px-6 py-6 sm:flex-row sm:items-center sm:px-8">
                  <div className="max-w-xl">
                    <h2 className="text-[20px] font-bold text-[#1F4D3A]">
                      {midCtas[groupIdx].heading}
                    </h2>
                    <p className="mt-1 text-[15px] text-[#3E4541]">
                      {midCtas[groupIdx].text}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <ChatButton
                      channel="whatsapp"
                      intent="hero"
                      locale={locale}
                      label={isBn ? "হোয়াটসঅ্যাপে লিখুন" : "Chat on WhatsApp"}
                      ctaId={`reviews_mid_${groupIdx + 1}_wa`}
                      variant="primary"
                      size="md"
                    />
                    <ChatButton
                      channel="messenger"
                      intent="hero"
                      locale={locale}
                      label={isBn ? "মেসেঞ্জার" : "Messenger"}
                      ctaId={`reviews_mid_${groupIdx + 1}_msg`}
                      variant="outline"
                      size="md"
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <FinalCtaSection locale={locale} />
    </>
  );
}
