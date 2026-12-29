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
  sourcePage?: string;
  whatsappNumber?: string;
  messengerHandle?: string;
}

export function formatLeadSourceLabel(
  sourcePage: string | undefined,
  locale: Locale
): string {
  const clean = (sourcePage || "/").replace(/^\/en(\/|$)/, "/") || "/";

  if (locale === "en") {
    if (clean === "/") return "Home";
    if (clean.startsWith("/coaching")) return "Coaching";
    if (clean.startsWith("/reviews")) return "Reviews";
    if (clean.startsWith("/about")) return "About";
    if (clean.startsWith("/articles/")) return "Article";
    if (clean.startsWith("/articles")) return "Articles Hub";
    if (clean.startsWith("/contact")) return "Contact";
    return clean;
  }

  if (clean === "/") return "হোম পেজ";
  if (clean.startsWith("/coaching")) return "কোচিং পেজ";
  if (clean.startsWith("/reviews")) return "রিভিউ পেজ";
  if (clean.startsWith("/about")) return "কোচ সম্পর্কে";
  if (clean.startsWith("/articles/")) return "আর্টিকেল";
  if (clean.startsWith("/articles")) return "আর্টিকেল পাতা";
  if (clean.startsWith("/contact")) return "যোগাযোগ পেজ";
  return clean;
}

export function getPrefilledChatMessage({
  intent,
  locale,
  articleTitle,
  sourcePage,
}: ChatLinkOptions): string {
  const sourceLabel = formatLeadSourceLabel(sourcePage, locale);

  if (locale === "en") {
    const tag = `[Source: ${sourceLabel}]`;
    switch (intent) {
      case "mentorship":
        return `Assalamu Alaikum. I'd like to know about 1-on-1 Mentorship. My goal: ___ Age: ___ Country: ___ ${tag}`;
      case "consultancy":
        return `Assalamu Alaikum. I'd like to know about Consultancy. My goal: ___ Age: ___ Country: ___ ${tag}`;
      case "article":
        return `Assalamu Alaikum. I just read "${articleTitle || "your article"}" on the website and have a question: ___ ${tag}`;
      case "empathy":
        return `Assalamu Alaikum. I'm writing from the website to share my current challenge. My goal: ___ Age: ___ Where I'll train (home/gym): ___ ${tag}`;
      case "hero":
      case "general":
      default:
        return `Assalamu Alaikum. I'm writing from your website. My goal: ___ Age: ___ Where I'll train (home/gym): ___ ${tag}`;
    }
  }

  const tag = `[সূত্র: ${sourceLabel}]`;
  switch (intent) {
    case "mentorship":
      return `আসসালামু আলাইকুম। আমি মেন্টরশিপ নিয়ে জানতে চাই। আমার লক্ষ্য: ___ বয়স: ___ দেশ: ___ ${tag}`;
    case "consultancy":
      return `আসসালামু আলাইকুম। আমি কনসালটেন্সি নিয়ে জানতে চাই। আমার লক্ষ্য: ___ বয়স: ___ দেশ: ___ ${tag}`;
    case "article":
      return `আসসালামু আলাইকুম। আমি “${articleTitle || "আর্টিকেল"}” লেখাটা পড়ে মেসেজ দিচ্ছি। আমার প্রশ্ন: ___ ${tag}`;
    case "empathy":
      return `আসসালামু আলাইকুম। ওয়েবসাইট থেকে আমার সমস্যাটা জানাতে লিখছি। আমার লক্ষ্য: ___ বয়স: ___ কোথায় এক্সারসাইজ করব (ঘরে/জিমে): ___ ${tag}`;
    case "hero":
    case "general":
    default:
      return `আসসালামু আলাইকুম। ওয়েবসাইট থেকে লিখছি। আমার লক্ষ্য: ___ বয়স: ___ কোথায় এক্সারসাইজ করব (ঘরে/জিমে): ___ ${tag}`;
  }
}

export function buildWhatsAppUrl(options: ChatLinkOptions): string {
  const number = options.whatsappNumber || siteConfig.whatsappNumber;
  const text = encodeURIComponent(getPrefilledChatMessage(options));
  return `https://wa.me/${number}?text=${text}`;
}

export function buildMessengerUrl(options: ChatLinkOptions): string {
  const handle = options.messengerHandle || siteConfig.messengerHandle;
  const text = encodeURIComponent(getPrefilledChatMessage(options));
  return `https://m.me/${handle}?text=${text}`;
}
