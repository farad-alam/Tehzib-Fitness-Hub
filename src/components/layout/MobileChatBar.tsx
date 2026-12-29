"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { buildMessengerUrl, buildWhatsAppUrl } from "@/lib/chat-links";
import { trackChatLeadClick } from "@/lib/analytics";
import { MessengerIcon, WhatsAppIcon } from "@/components/ui/ChatButtons";

interface MobileChatBarProps {
  locale: Locale;
}

export function MobileChatBar({ locale }: MobileChatBarProps) {
  const pathname = usePathname() || (locale === "bn" ? "/" : "/en");
  const waHref = buildWhatsAppUrl({
    intent: "hero",
    locale,
    sourcePage: pathname,
  });
  const msgHref = buildMessengerUrl({
    intent: "hero",
    locale,
    sourcePage: pathname,
  });

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E4E2DA] bg-white/95 px-4 py-2.5 shadow-[0_-6px_24px_rgba(27,31,28,0.08)] backdrop-blur-md md:hidden"
      style={{ paddingBottom: "max(0.65rem, env(safe-area-inset-bottom))" }}
      role="region"
      aria-label={locale === "bn" ? "সরাসরি মেসেজ করুন" : "Direct messaging bar"}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackChatLeadClick({
              channel: "whatsapp",
              intent: "hero",
              ctaId: "mobile_sticky_wa",
              pagePath: pathname,
              locale,
            })
          }
          data-cta-channel="whatsapp"
          data-cta-id="mobile_sticky_wa"
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#1F4D3A] px-4 text-[15px] font-bold text-white shadow-sm active:scale-[0.98]"
        >
          <WhatsAppIcon className="h-[18px] w-[18px]" />
          <span>{locale === "bn" ? "হোয়াটসঅ্যাপ" : "WhatsApp"}</span>
        </a>
        <a
          href={msgHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackChatLeadClick({
              channel: "messenger",
              intent: "hero",
              ctaId: "mobile_sticky_msg",
              pagePath: pathname,
              locale,
            })
          }
          data-cta-channel="messenger"
          data-cta-id="mobile_sticky_msg"
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border-2 border-[#1F4D3A] bg-white px-4 text-[15px] font-bold text-[#1F4D3A] active:scale-[0.98]"
        >
          <MessengerIcon className="h-[18px] w-[18px]" />
          <span>{locale === "bn" ? "মেসেঞ্জার" : "Messenger"}</span>
        </a>
      </div>
    </div>
  );
}
