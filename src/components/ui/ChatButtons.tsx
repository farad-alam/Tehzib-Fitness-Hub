"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import {
  buildMessengerUrl,
  buildWhatsAppUrl,
  type ChatIntent,
} from "@/lib/chat-links";
import { trackChatLeadClick } from "@/lib/analytics";

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export function MessengerIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3C6.9 3 3 6.7 3 11.4c0 2.6 1.3 5 3.3 6.5V21l3.1-1.7c.8.2 1.7.4 2.6.4 5.1 0 9-3.7 9-8.3S17.1 3 12 3z" />
      <path d="m8.5 13 2.5-2.6 2 2 2.5-2.4" />
    </svg>
  );
}

interface ChatButtonProps {
  channel: "whatsapp" | "messenger";
  intent: ChatIntent;
  locale: Locale;
  label: string;
  articleTitle?: string;
  ctaId?: string;
  variant?: "primary" | "accent" | "outline" | "light" | "ghostDark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const variantClasses: Record<NonNullable<ChatButtonProps["variant"]>, string> = {
  primary:
    "bg-[#1F4D3A] text-white hover:bg-[#163828] shadow-sm shadow-[#1F4D3A]/15",
  accent:
    "bg-[#D9792B] text-white hover:bg-[#B85F1B] shadow-sm shadow-[#D9792B]/20",
  outline:
    "border-2 border-[#1F4D3A] bg-white text-[#1F4D3A] hover:bg-[#E6EEE9]",
  light: "bg-white text-[#1F4D3A] hover:bg-[#F7F6F2] shadow-sm",
  ghostDark:
    "border border-[#CFE0D6]/50 bg-[#2C6650]/60 text-white hover:bg-[#2C6650]",
};

const sizeClasses: Record<NonNullable<ChatButtonProps["size"]>, string> = {
  sm: "min-h-[42px] px-4 py-2 text-[14px]",
  md: "min-h-[48px] px-6 py-3 text-[15px]",
  lg: "min-h-[52px] px-7 py-3.5 text-[16px]",
};

export function ChatButton({
  channel,
  intent,
  locale,
  label,
  articleTitle,
  ctaId,
  variant = "primary",
  size = "md",
  className = "",
}: ChatButtonProps) {
  const pathname = usePathname() || (locale === "bn" ? "/" : "/en");
  const resolvedCtaId = ctaId || `${channel}_${intent}`;

  const href =
    channel === "whatsapp"
      ? buildWhatsAppUrl({
          intent,
          locale,
          articleTitle,
          sourcePage: pathname,
        })
      : buildMessengerUrl({
          intent,
          locale,
          articleTitle,
          sourcePage: pathname,
        });

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackChatLeadClick({
          channel,
          intent,
          ctaId: resolvedCtaId,
          pagePath: pathname,
          locale,
        })
      }
      data-cta-channel={channel}
      data-cta-intent={intent}
      data-cta-id={resolvedCtaId}
      data-cta-page={pathname}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-200 active:scale-[0.99] ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {channel === "whatsapp" ? (
        <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
      ) : (
        <MessengerIcon className="h-[18px] w-[18px] shrink-0" />
      )}
      <span>{label}</span>
    </a>
  );
}
