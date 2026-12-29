import { CreditCard, Lock, ShieldCheck, Users } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ChatButton } from "@/components/ui/ChatButtons";

interface CoachingPageViewProps {
  locale: Locale;
}

export function CoachingPageView({ locale }: CoachingPageViewProps) {
  const isBn = locale === "bn";

  const audience = isBn
    ? [
        {
          title: "গৃহিণী ও ব্যস্ত মা",
          desc: "বাচ্চা আর সংসারের কাজের ফাঁকে বাসায় এক জোড়া ডাম্বেল দিয়ে স্ট্রেংথ ট্রেইনিং — জিমে যাওয়ার ঝামেলা ছাড়াই।",
        },
        {
          title: "চাকরিজীবী ও পেশাজীবী",
          desc: "দীর্ঘ অফিস আর ডেস্কে বসে কাজ করার পরও সপ্তাহে ৩–৪ দিন কার্যকর ৩৫–৪০ মিনিটের সেশন।",
        },
        {
          title: "ব্যস্ত বাবা ও পারিবারিক মানুষ",
          desc: "পেটের মেদ কমানো, শক্তি বাড়ানো আর সারাদিন সতেজ থাকার বাস্তব রুটিন — ঘরে বা জিমে।",
        },
      ]
    : [
        {
          title: "Stay-at-home mothers",
          desc: "Strength training at home with a pair of dumbbells in the time you have between kids and housework.",
        },
        {
          title: "Busy professionals",
          desc: "Long office hours and desk work. Focused 35–40 minute sessions that fit a packed work week.",
        },
        {
          title: "Busy fathers",
          desc: "Build lasting strength, lose the belly, and keep energy steady for family — at home or in a gym.",
        },
      ];

  return (
    <>
      {/* Page Hero */}
      <section className="border-b border-[#E4E2DA] bg-white py-14 md:py-18">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#D9792B]">
            {isBn ? "অনলাইন ফিটনেস ও নিউট্রিশন কোচিং" : "1-on-1 Online Fitness Coaching"}
          </p>
          <h1 className="font-display mt-3 max-w-3xl text-[34px] font-bold leading-tight text-[#1F4D3A] sm:text-[48px]">
            {isBn
              ? "আপনার শরীর, সময় আর ঘরের খাবার বুঝে তৈরি ব্যক্তিগত কোচিং"
              : "Personal training built around your schedule, equipment, and everyday food"}
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[#3E4541] sm:text-[18px]">
            {isBn
              ? "বাংলাদেশ, যুক্তরাজ্য, যুক্তরাষ্ট্র, কানাডা ও অস্ট্রেলিয়াসহ বিশ্বের যেকোনো প্রান্ত থেকে ১০০% অনলাইন কোচিং। কোনো কপি-পেস্ট শিট নয় — প্রতিটি প্ল্যান শুরু থেকে আপনার জন্য লেখা।"
              : "100% online coaching for clients in Bangladesh, the UK, USA, Canada, and Australia. No templates — every workout and meal plan is written from scratch for you."}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ChatButton
              channel="whatsapp"
              intent="mentorship"
              locale={locale}
              label={isBn ? "মেন্টরশিপ নিয়ে কথা বলুন" : "Ask about Mentorship"}
              ctaId="coaching_hero_wa"
              variant="primary"
              size="lg"
            />
            <ChatButton
              channel="messenger"
              intent="mentorship"
              locale={locale}
              label={isBn ? "মেসেঞ্জারে লিখুন" : "Message on Messenger"}
              ctaId="coaching_hero_msg"
              variant="outline"
              size="lg"
            />
          </div>
        </div>
      </section>

      {/* Two Programs (Mentorship Highlighted First) */}
      <ProgramsSection locale={locale} />

      {/* Who I Help */}
      <section className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-8">
        <div className="rounded-[24px] border border-[#E4E2DA] bg-white p-7 sm:p-10">
          <div className="flex items-center gap-2 text-[#D9792B]">
            <Users className="h-5 w-5" />
            <span className="text-[13px] font-bold uppercase tracking-[0.08em]">
              {isBn ? "যাঁদের জন্য এই কোচিং" : "Who I Help"}
            </span>
          </div>
          <h2 className="font-display mt-2 text-[28px] font-bold text-[#1F4D3A] sm:text-[34px]">
            {isBn
              ? "সাধারণ মানুষের দৈনন্দিন জীবনের কথা ভেবে সাজানো"
              : "Designed for real people with busy lives"}
          </h2>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {audience.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-[#E4E2DA] bg-[#F7F6F2] p-6"
              >
                <h3 className="text-[19px] font-bold text-[#1F4D3A]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#3E4541]">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Step Process */}
      <HowItWorksSection locale={locale} />

      {/* Transparent Payment & Privacy Cards */}
      <section className="mx-auto max-w-[1200px] px-5 pt-16 sm:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[22px] border border-[#E4E2DA] bg-white p-7 sm:p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FBE9DA] text-[#D9792B]">
              <CreditCard className="h-5 w-5" />
            </span>
            <h2 className="font-display mt-4 text-[24px] font-bold text-[#1F4D3A]">
              {isBn ? "দুই ভাগে সহজ পেমেন্ট ব্যবস্থা" : "Transparent two-part payment"}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#3E4541]">
              {isBn
                ? "কোচিং ফি নির্ভর করে আপনি কোন প্রোগ্রাম এবং কত মাসের জন্য নিচ্ছেন তার ওপর। মেসেজ দিলেই প্রথমে স্পষ্টভাবে প্রোগ্রাম ও খরচের ধারণা জানানো হবে। স্লট বুকিংয়ের সময় অগ্রিম অংশ এবং কোচের সাথে আলোচনার পর বাকি অংশ পরিশোধ করা যায়।"
                : "Fees depend on whether you choose Consultancy or 3/6-month Mentorship. Send a quick message and we’ll share clear details and pricing upfront. You pay an initial advance to book your consultation, and the remaining balance once you’re ready to begin."}
            </p>
          </div>

          <div className="rounded-[22px] border border-[#D6E6DC] bg-[#E6EEE9]/60 p-7 sm:p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1F4D3A] text-white">
              <Lock className="h-5 w-5" />
            </span>
            <h2 className="font-display mt-4 text-[24px] font-bold text-[#1F4D3A]">
              {isBn ? "সম্পূর্ণ প্রাইভেসি — কোনো ছবি নয়" : "100% privacy — zero client photos"}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#3E4541]">
              {isBn
                ? "নারী ক্লায়েন্টদের কাছ থেকে কখনোই শরীরের ছবি নেওয়া হয় না, এবং কোনো ক্লায়েন্টেরই ছবি আমরা কোথাও প্রকাশ করি না। প্ল্যান তৈরির জন্য শুধু শরীরের সাধারণ মাপ ও আপনার দৈনন্দিন রুটিনের তথ্যই যথেষ্ট।"
                : "We never request photos from female clients, and we never publish before/after photos of any client. Simple tape measurements and routine notes give us everything needed to build and adjust your program."}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-[13px] font-bold text-[#1F4D3A]">
              <ShieldCheck className="h-4 w-4 text-[#D9792B]" />
              <span>
                {isBn
                  ? "আপনার তথ্য সম্পূর্ণ গোপন রাখা হয়"
                  : "All health & routine notes stay strictly confidential"}
              </span>
            </div>
          </div>
        </div>
      </section>

      <FaqSection locale={locale} />
      <FinalCtaSection locale={locale} />
    </>
  );
}
