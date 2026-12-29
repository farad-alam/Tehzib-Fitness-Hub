import type { Locale } from "@/lib/i18n";

export const siteConfig = {
  brandName: {
    bn: "তেহজীব ফিটনেস হাব",
    en: "Tehzib Fitness Hub",
  },
  brandShort: "Tehzib Fitness Hub",
  coachName: {
    bn: "তেহজীব রহমান",
    en: "Tehzib Rahman",
  },
  tagline: {
    bn: "স্ট্রেংথ ট্রেইনিং, সাধারণ মানুষের জন্য।",
    en: "Real Coaching. Real Results.",
  },
  // Official WhatsApp number provided by Tehzib Rahman
  whatsappNumber: "8801328771199",
  whatsappDisplay: "+880 1328-771199",
  messengerHandle: "TehzibsFitness",
  facebookPageUrl: "https://www.facebook.com/p/Tehzibs-Fitness-100082895046717/",
  email: "hello@tehzibfitnesshub.com",
  domain: "tehzibfitnesshub.com",
  nav: {
    bn: [
      { label: "কোচিং", href: "/coaching" },
      { label: "রিভিউ", href: "/reviews" },
      { label: "কোচ সম্পর্কে", href: "/about" },
      { label: "আর্টিকেল", href: "/articles" },
    ],
    en: [
      { label: "Coaching", href: "/en/coaching" },
      { label: "Reviews", href: "/en/reviews" },
      { label: "About", href: "/en/about" },
      { label: "Articles", href: "/en/articles" },
    ],
  },
  footerLinks: {
    bn: {
      pages: [
        { label: "হোম", href: "/" },
        { label: "কোচিং প্রোগ্রাম", href: "/coaching" },
        { label: "ক্লায়েন্ট রিভিউ", href: "/reviews" },
        { label: "কোচ সম্পর্কে", href: "/about" },
        { label: "আর্টিকেল", href: "/articles" },
        { label: "যোগাযোগ", href: "/contact" },
      ],
    legal: [
        { label: "প্রাইভেসি পলিসি", href: "/privacy" },
        { label: "শর্তাবলি ও রিফান্ড", href: "/terms" },
        { label: "স্বাস্থ্য সতর্কতা", href: "/health-disclaimer" },
      ],
    },
    en: {
      pages: [
        { label: "Home", href: "/en" },
        { label: "Coaching Programs", href: "/en/coaching" },
        { label: "Client Reviews", href: "/en/reviews" },
        { label: "About Tehzib", href: "/en/about" },
        { label: "Articles", href: "/en/articles" },
        { label: "Contact", href: "/en/contact" },
      ],
      legal: [
        { label: "Privacy Policy", href: "/en/privacy" },
        { label: "Terms & Refund", href: "/en/terms" },
        { label: "Health Disclaimer", href: "/en/health-disclaimer" },
      ],
    },
  },
} as const;

export function getNavItems(locale: Locale) {
  return siteConfig.nav[locale];
}
