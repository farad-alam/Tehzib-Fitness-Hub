import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/data/site-config";

export type ChatIntent =
  | "hero"
  | "empathy"
  | "mentorship"
  | "consultancy"
  | "article"
  | "general";

export interface ChatLinkOptions {
  intent: ChatIntent;
  locale: Locale;
  articleTitle?: string;
}

export function getPrefilledChatMessage({
  intent,
  locale,
  articleTitle,
}: ChatLinkOptions): string {
  if (locale === "en") {
    switch (intent) {
      case "mentorship":
        return "Assalamu Alaikum. I'd like to know about 1-on-1 Mentorship. My goal: ___ Age: ___ Country: ___";
      case "consultancy":
        return "Assalamu Alaikum. I'd like to know about Consultancy. My goal: ___ Age: ___ Country: ___";
      case "article":
        return `Assalamu Alaikum. I just read "${articleTitle || "your article"}" on the website and have a question: ___`;
      case "empathy":
        return "Assalamu Alaikum. I'm writing from the website to share my current challenge. My goal: ___ Age: ___ Where I'll train (home/gym): ___";
      case "hero":
      case "general":
      default:
        return "Assalamu Alaikum. I'm writing from your website. My goal: ___ Age: ___ Where I'll train (home/gym): ___";
    }
  }

  switch (intent) {
    case "mentorship":
      return "আসসালামু আলাইকুম। আমি মেন্টরশিপ নিয়ে জানতে চাই। আমার লক্ষ্য: ___ বয়স: ___ দেশ: ___";
    case "consultancy":
      return "আসসালামু আলাইকুম। আমি কনসালটেন্সি নিয়ে জানতে চাই। আমার লক্ষ্য: ___ বয়স: ___ দেশ: ___";
    case "article":
      return `আসসালামু আলাইকুম। আমি “${articleTitle || "আর্টিকেল"}” লেখাটা পড়ে মেসেজ দিচ্ছি। আমার প্রশ্ন: ___`;
    case "empathy":
      return "আসসালামু আলাইকুম। ওয়েবসাইট থেকে আমার সমস্যাটা জানাতে লিখছি। আমার লক্ষ্য: ___ বয়স: ___ কোথায় এক্সারসাইজ করব (ঘরে/জিমে): ___";
    case "hero":
    case "general":
    default:
      return "আসসালামু আলাইকুম। ওয়েবসাইট থেকে লিখছি। আমার লক্ষ্য: ___ বয়স: ___ কোথায় এক্সারসাইজ করব (ঘরে/জিমে): ___";
  }
}

export function buildWhatsAppUrl(options: ChatLinkOptions): string {
  const text = encodeURIComponent(getPrefilledChatMessage(options));
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}

export function buildMessengerUrl(options: ChatLinkOptions): string {
  const text = encodeURIComponent(getPrefilledChatMessage(options));
  return `https://m.me/${siteConfig.messengerHandle}?text=${text}`;
}
