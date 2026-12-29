"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { CheckCircle2, Loader2, Mail } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { homeCopy } from "@/data/home-copy";
import { trackNewsletterSubscribe } from "@/lib/analytics";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: "light" | "dark" | "auto";
          size?: "normal" | "compact" | "flexible";
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

interface NewsletterSectionProps {
  locale: Locale;
  variant?: "banner" | "sidebar";
}

export function NewsletterSection({
  locale,
  variant = "banner",
}: NewsletterSectionProps) {
  const { newsletter } = homeCopy[locale];
  const pathname = usePathname() || (locale === "bn" ? "/" : "/en");
  const inputId = useId();
  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);

  const [email, setEmail] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileScriptReady, setTurnstileScriptReady] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !turnstileRef.current) return;
    if (typeof window === "undefined" || !window.turnstile) return;
    if (widgetIdRef.current) return;

    widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      theme: "light",
      size: variant === "sidebar" ? "compact" : "normal",
      callback: (token) => setTurnstileToken(token),
      "expired-callback": () => setTurnstileToken(""),
      "error-callback": () => setTurnstileToken(""),
    });

    return () => {
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [turnstileScriptReady, variant]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@")) return;

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setStatus("error");
      setErrorMsg(
        locale === "bn"
          ? "অনুগ্রহ করে নিচের নিরাপত্তা যাচাইটি সম্পন্ন করুন।"
          : "Please complete the quick security check below."
      );
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          locale,
          sourcePath: pathname,
          turnstileToken: turnstileToken || undefined,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(
          data.error ||
            (locale === "bn"
              ? "সাবস্ক্রাইব করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।"
              : "Could not subscribe. Please try again.")
        );
        if (widgetIdRef.current && window.turnstile) {
          window.turnstile.reset(widgetIdRef.current);
          setTurnstileToken("");
        }
        return;
      }

      setStatus("success");
      setEmail("");
      setTurnstileToken("");
      trackNewsletterSubscribe(locale, pathname);
    } catch {
      setStatus("error");
      setErrorMsg(
        locale === "bn"
          ? "নেটওয়ার্ক সমস্যা হয়েছে। আবার চেষ্টা করুন।"
          : "Network error. Please try again."
      );
    }
  };

  const turnstileLoader = TURNSTILE_SITE_KEY ? (
    <Script
      src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
      strategy="afterInteractive"
      onLoad={() => setTurnstileScriptReady(true)}
    />
  ) : null;

  if (variant === "sidebar") {
    return (
      <div className="rounded-[20px] bg-[#FBE9DA] p-6">
        {turnstileLoader}
        <div className="flex items-center gap-2 text-[#1F4D3A]">
          <Mail className="h-5 w-5 text-[#D9792B]" />
          <h2 className="text-[18px] font-bold">
            {locale === "bn" ? "নতুন লেখা ইমেইলে পান" : "Get new articles"}
          </h2>
        </div>
        <p className="mt-2 text-[14px] leading-relaxed text-[#3E4541]">
          {newsletter.subheading}
        </p>

        {status === "success" ? (
          <div className="mt-4 flex items-start gap-2 rounded-2xl bg-white p-3.5 text-[14px] font-semibold text-[#1F4D3A]">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4D3A]" />
            <span>{newsletter.success}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-2.5">
            <label htmlFor={inputId} className="sr-only">
              {newsletter.placeholder}
            </label>
            <input
              id={inputId}
              type="email"
              required
              disabled={status === "loading"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={newsletter.placeholder}
              className="min-h-[46px] w-full rounded-full border border-[#D8C3AE] bg-white px-4 text-[15px] text-[#1B1F1C] placeholder:text-[#5B625D] disabled:opacity-70"
            />
            {TURNSTILE_SITE_KEY && <div ref={turnstileRef} className="pt-1" />}
            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1F4D3A] px-5 text-[15px] font-bold text-white transition-colors hover:bg-[#163828] disabled:opacity-70"
            >
              {status === "loading" && (
                <Loader2 className="h-4 w-4 animate-spin" />
              )}
              <span>{newsletter.button}</span>
            </button>
            {status === "error" && errorMsg && (
              <p className="text-[13px] font-semibold text-[#9A3412]">
                {errorMsg}
              </p>
            )}
          </form>
        )}
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-[1200px] px-5 pt-14 sm:px-8">
      {turnstileLoader}
      <div className="rounded-[24px] bg-[#FBE9DA] p-7 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
        <div className="max-w-lg">
          <h2 className="font-display text-[26px] font-bold leading-tight text-[#1F4D3A] sm:text-[30px]">
            {newsletter.heading}
          </h2>
          <p className="mt-2 text-[16px] text-[#3E4541]">
            {newsletter.subheading}
          </p>
        </div>

        <div className="mt-6 w-full max-w-md lg:mt-0">
          {status === "success" ? (
            <div className="flex items-start gap-3 rounded-2xl bg-white p-4 text-[15px] font-semibold text-[#1F4D3A] shadow-2xs">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1F4D3A]" />
              <span>{newsletter.success}</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <label htmlFor={inputId} className="sr-only">
                  {newsletter.placeholder}
                </label>
                <input
                  id={inputId}
                  type="email"
                  required
                  disabled={status === "loading"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={newsletter.placeholder}
                  className="min-h-[50px] flex-1 rounded-full border border-[#D8C3AE] bg-white px-5 text-[15px] text-[#1B1F1C] placeholder:text-[#5B625D] disabled:opacity-70"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex min-h-[50px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1F4D3A] px-6 text-[15px] font-bold text-white transition-colors hover:bg-[#163828] disabled:opacity-70"
                >
                  {status === "loading" && (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  )}
                  <span>{newsletter.button}</span>
                </button>
              </div>
              {TURNSTILE_SITE_KEY && <div ref={turnstileRef} />}
            </form>
          )}
          {status === "error" && errorMsg && (
            <p className="mt-2 text-[13px] font-semibold text-[#9A3412]">
              {errorMsg}
            </p>
          )}
          <p className="mt-2.5 text-[12px] text-[#5B625D]">
            {newsletter.privacy}
          </p>
        </div>
      </div>
    </section>
  );
}
