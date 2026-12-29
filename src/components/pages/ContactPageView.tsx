import { Clock, ExternalLink, Mail } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/data/site-config";
import { homeCopy } from "@/data/home-copy";
import { ChatButton, MessengerIcon, WhatsAppIcon } from "@/components/ui/ChatButtons";
import { FaqSection } from "@/components/sections/FaqSection";

interface ContactPageViewProps {
  locale: Locale;
}

export function ContactPageView({ locale }: ContactPageViewProps) {
  const isBn = locale === "bn";
  const shortFaq = homeCopy[locale].faq.items.slice(0, 4);

  return (
    <>
      <section className="border-b border-[#E4E2DA] bg-white py-14 md:py-18">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#D9792B]">
            {isBn ? "যোগাযোগ" : "Contact"}
          </p>
          <h1 className="font-display mt-3 max-w-2xl text-[34px] font-bold leading-tight text-[#1F4D3A] sm:text-[46px]">
            {isBn
              ? "সরাসরি কথা বলুন — কোনো জটিল ফর্ম নয়"
              : "Message directly — no complicated forms"}
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[#3E4541]">
            {isBn
              ? "কোচিং, প্রোগ্রাম ফি বা কোথা থেকে শুরু করবেন জানতে হোয়াটসঅ্যাপ বা ফেসবুক মেসেঞ্জারে সরাসরি লিখুন। বাটনে ক্লিক করলেই একটি সহজ মেসেজ আগে থেকে লেখা থাকবে।"
              : "For coaching details, pricing, or help choosing a program, message directly on WhatsApp or Facebook Messenger. Clicking a button prefills a simple starter message for you."}
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FBE9DA] px-4 py-2 text-[14px] font-semibold text-[#9A4C10]">
            <Clock className="h-4 w-4" />
            <span>
              {isBn
                ? "সাধারণত ২৪ ঘণ্টার মধ্যে (সকাল ১০টা – রাত ১০টা, বাংলাদেশ সময়) উত্তর দেওয়া হয়।"
                : "Replies usually arrive within a few hours (10 AM – 10 PM Bangladesh Time, GMT+6)."}
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {/* WhatsApp Primary */}
          <div className="flex flex-col rounded-[22px] border-2 border-[#1F4D3A] bg-white p-7 shadow-sm">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1F4D3A] text-white">
              <WhatsAppIcon className="h-6 w-6" />
            </span>
            <h2 className="font-display mt-5 text-[24px] font-bold text-[#1F4D3A]">
              {isBn ? "হোয়াটসঅ্যাপ (সবচেয়ে দ্রুত)" : "WhatsApp (Fastest)"}
            </h2>
            <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-[#3E4541]">
              {isBn
                ? "মেন্টরশিপ, কনসালটেন্সি ও খরচ জানতে হোয়াটসঅ্যাপে মেসেজ দিন।"
                : "Best for coaching inquiries, Mentorship availability, and quick questions from any country."}
            </p>
            <div className="font-en mt-3 text-[14px] font-bold text-[#1F4D3A]">
              {siteConfig.whatsappDisplay}
            </div>
            <div className="mt-5">
              <ChatButton
                channel="whatsapp"
                intent="hero"
                locale={locale}
                label={isBn ? "হোয়াটসঅ্যাপে লিখুন" : "Open WhatsApp"}
                ctaId="contact_wa"
                variant="primary"
                size="md"
                className="w-full"
              />
            </div>
          </div>

          {/* Messenger */}
          <div className="flex flex-col rounded-[22px] border border-[#E4E2DA] bg-white p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6EEE9] text-[#1F4D3A]">
              <MessengerIcon className="h-6 w-6" />
            </span>
            <h2 className="font-display mt-5 text-[24px] font-bold text-[#1F4D3A]">
              {isBn ? "ফেসবুক মেসেঞ্জার" : "Facebook Messenger"}
            </h2>
            <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-[#3E4541]">
              {isBn
                ? "ফেসবুক থেকে এসে থাকলে সরাসরি আমাদের পেজের মেসেঞ্জারে লিখতে পারেন।"
                : "Prefer Facebook? Send a direct message to Tehzib’s Fitness page on Messenger."}
            </p>
            <div className="mt-6 space-y-2.5">
              <ChatButton
                channel="messenger"
                intent="hero"
                locale={locale}
                label={isBn ? "মেসেঞ্জারে লিখুন" : "Open Messenger"}
                ctaId="contact_msg"
                variant="outline"
                size="md"
                className="w-full"
              />
              <a
                href={siteConfig.facebookPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-1.5 py-2 text-[14px] font-semibold text-[#5B625D] hover:text-[#1F4D3A]"
              >
                <span>{isBn ? "ফেসবুক পেজ দেখুন" : "Visit Facebook page"}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col rounded-[22px] border border-[#E4E2DA] bg-white p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FBE9DA] text-[#D9792B]">
              <Mail className="h-6 w-6" />
            </span>
            <h2 className="font-display mt-5 text-[24px] font-bold text-[#1F4D3A]">
              {isBn ? "ইমেইল" : "Email"}
            </h2>
            <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-[#3E4541]">
              {isBn
                ? "মিডিয়া, সহযোগিতা বা প্রাইভেসি সংক্রান্ত অনুরোধের জন্য ইমেইল করতে পারেন।"
                : "For general questions, media inquiries, or privacy/data requests."}
            </p>
            <div className="mt-6">
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-en inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-[#D5D9D3] bg-[#F7F6F2] px-5 text-[14px] font-bold text-[#1F4D3A] transition-colors hover:border-[#1F4D3A]"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <FaqSection locale={locale} items={shortFaq} compact />
    </>
  );
}
