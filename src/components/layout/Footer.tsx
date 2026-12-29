import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/data/site-config";
import { BrandMark } from "@/components/ui/BrandMark";
import { buildMessengerUrl, buildWhatsAppUrl } from "@/lib/chat-links";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const links = siteConfig.footerLinks[locale];

  return (
    <footer className="bg-[#163828] pb-24 text-[#CFE0D6] md:pb-12">
      <div className="mx-auto max-w-[1200px] px-5 pt-14 sm:px-8">
        <div className="grid gap-10 border-b border-[#2C6650]/70 pb-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <BrandMark locale={locale} inverted />
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#CFE0D6]">
              {locale === "bn"
                ? "সাধারণ মানুষের জন্য বাস্তবসম্মত স্ট্রেংথ ট্রেইনিং ও বাড়ির খাবারের নিউট্রিশন কোচিং। দেশে ও বিদেশে ১০০% অনলাইন।"
                : "Calm, customized strength training and family-food nutrition coaching for everyday people — 100% online across BD, UK, USA, Canada, and Australia."}
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-[14px]">
              <a
                href={buildWhatsAppUrl({ intent: "general", locale })}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#2C6650] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#D9792B]"
              >
                {locale === "bn" ? "হোয়াটসঅ্যাপ" : "WhatsApp"}
              </a>
              <a
                href={buildMessengerUrl({ intent: "general", locale })}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#2C6650] px-4 py-2 font-semibold text-[#CFE0D6] transition-colors hover:border-white hover:text-white"
              >
                {locale === "bn" ? "মেসেঞ্জার" : "Messenger"}
              </a>
              <a
                href={siteConfig.facebookPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#2C6650] px-4 py-2 font-semibold text-[#CFE0D6] transition-colors hover:border-white hover:text-white"
              >
                Facebook
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h2 className="text-[13px] font-bold uppercase tracking-wider text-white">
              {locale === "bn" ? "পেজসমূহ" : "Explore"}
            </h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {links.pages.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#CFE0D6] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Contact */}
          <div className="md:col-span-4">
            <h2 className="text-[13px] font-bold uppercase tracking-wider text-white">
              {locale === "bn" ? "নীতিমালা ও যোগাযোগ" : "Policies & Contact"}
            </h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {links.legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#CFE0D6] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 text-[14px] text-[#B8D0C2]">
              <div className="font-en mb-1 font-semibold text-white">
                WhatsApp: {siteConfig.whatsappDisplay}
              </div>
              <div>
                {locale === "bn" ? "ইমেইল: " : "Email: "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-semibold text-white underline-offset-4 hover:underline"
                >
                  {siteConfig.email}
                </a>
              </div>
              <div className="mt-1">
                {locale === "bn"
                  ? "কোচিং চিকিৎসার বিকল্প নয়।"
                  : "Coaching is not a substitute for medical care."}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-[13px] text-[#A4C0B0]">
          <div>
            © 2026 {siteConfig.brandShort} ({siteConfig.domain})
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-white">
              বাংলা
            </Link>
            <span>·</span>
            <Link href="/en" className="hover:text-white">
              English
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
