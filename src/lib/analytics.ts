"use client";

import type { Locale } from "@/lib/i18n";
import type { ChatIntent } from "@/lib/chat-links";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export interface ChatTrackPayload {
  channel: "whatsapp" | "messenger";
  intent: ChatIntent;
  ctaId: string;
  pagePath: string;
  locale: Locale;
}

export function trackChatLeadClick(payload: ChatTrackPayload): void {
  if (typeof window === "undefined") return;

  // 1. Google Analytics 4 event
  if (typeof window.gtag === "function") {
    window.gtag(
      "event",
      payload.channel === "whatsapp"
        ? "whatsapp_lead_click"
        : "messenger_lead_click",
      {
        event_category: "lead_generation",
        event_label: payload.ctaId,
        page_path: payload.pagePath,
        cta_intent: payload.intent,
        locale: payload.locale,
      }
    );
  }

  // 2. Meta (Facebook) Pixel standard conversion events
  if (typeof window.fbq === "function") {
    window.fbq("track", "Contact", {
      content_name: payload.pagePath,
      content_category: `${payload.channel}_${payload.intent}`,
      cta_id: payload.ctaId,
      locale: payload.locale,
    });

    if (payload.intent === "mentorship" || payload.intent === "consultancy") {
      window.fbq("track", "Lead", {
        content_name: payload.intent,
        content_category: payload.pagePath,
        locale: payload.locale,
      });
    }
  }

  // 3. Lightweight non-blocking edge telemetry beacon
  try {
    const body = JSON.stringify({
      type: "chat_click",
      ...payload,
      timestamp: new Date().toISOString(),
    });
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: "application/json" });
      navigator.sendBeacon("/api/track", blob);
    } else {
      fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    // Telemetry must never block user navigation to WhatsApp
  }
}

export function trackNewsletterSubscribe(
  locale: Locale,
  sourcePath: string
): void {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", "newsletter_subscribe", {
      event_category: "engagement",
      page_path: sourcePath,
      locale,
    });
  }

  if (typeof window.fbq === "function") {
    window.fbq("track", "CompleteRegistration", {
      content_name: "newsletter",
      content_category: sourcePath,
      locale,
    });
  }
}

export function trackArticleShare(
  method: "facebook" | "whatsapp" | "copy",
  path: string,
  locale: Locale
): void {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", "share", {
      method,
      content_type: "article",
      item_id: path,
      locale,
    });
  }
}
