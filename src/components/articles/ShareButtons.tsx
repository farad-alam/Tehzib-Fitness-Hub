"use client";

import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/i18n";
import { trackArticleShare } from "@/lib/analytics";

interface ShareButtonsProps {
  title: string;
  path: string;
  locale: Locale;
}

export function ShareButtons({ title, path, locale }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const fullUrl = `${SITE_URL}${path}`;
  const isBn = locale === "bn";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        typeof window !== "undefined" ? window.location.href : fullUrl
      );
      setCopied(true);
      trackArticleShare("copy", path, locale);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    fullUrl
  )}`;
  const waShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${title} — ${fullUrl}`
  )}`;

  return (
    <div className="flex flex-wrap items-center gap-2.5 text-[14px]">
      <span className="inline-flex items-center gap-1.5 font-bold text-[#5B625D]">
        <Share2 className="h-4 w-4" />
        <span>{isBn ? "শেয়ার করুন:" : "Share:"}</span>
      </span>
      <a
        href={fbUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackArticleShare("facebook", path, locale)}
        className="inline-flex min-h-[42px] items-center rounded-full border border-[#D5D9D3] bg-white px-4 font-semibold text-[#1F4D3A] transition-colors hover:border-[#1F4D3A] hover:bg-[#E6EEE9]"
      >
        Facebook
      </a>
      <a
        href={waShareUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackArticleShare("whatsapp", path, locale)}
        className="inline-flex min-h-[42px] items-center rounded-full border border-[#D5D9D3] bg-white px-4 font-semibold text-[#1F4D3A] transition-colors hover:border-[#1F4D3A] hover:bg-[#E6EEE9]"
      >
        WhatsApp
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full border border-[#D5D9D3] bg-white px-4 font-semibold text-[#1F4D3A] transition-colors hover:border-[#1F4D3A] hover:bg-[#E6EEE9]"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-[#1F4D3A]" />
            <span>{isBn ? "লিংক কপি হয়েছে" : "Link copied"}</span>
          </>
        ) : (
          <>
            <Link2 className="h-4 w-4" />
            <span>{isBn ? "লিংক কপি করুন" : "Copy link"}</span>
          </>
        )}
      </button>
    </div>
  );
}
