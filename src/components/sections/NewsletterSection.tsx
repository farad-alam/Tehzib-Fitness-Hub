"use client";

import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { homeCopy } from "@/data/home-copy";

interface NewsletterSectionProps {
  locale: Locale;
  variant?: "banner" | "sidebar";
}

export function NewsletterSection({
  locale,
  variant = "banner",
}: NewsletterSectionProps) {
  const { newsletter } = homeCopy[locale];
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubmitted(true);
    setEmail("");
  };

  if (variant === "sidebar") {
    return (
      <div className="rounded-[20px] bg-[#FBE9DA] p-6">
        <div className="flex items-center gap-2 text-[#1F4D3A]">
          <Mail className="h-5 w-5 text-[#D9792B]" />
          <h2 className="text-[18px] font-bold">
            {locale === "bn" ? "নতুন লেখা ইমেইলে পান" : "Get new articles"}
          </h2>
        </div>
        <p className="mt-2 text-[14px] leading-relaxed text-[#3E4541]">
          {newsletter.subheading}
        </p>

        {submitted ? (
          <div className="mt-4 flex items-start gap-2 rounded-2xl bg-white p-3.5 text-[14px] font-semibold text-[#1F4D3A]">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4D3A]" />
            <span>{newsletter.success}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-2.5">
            <label htmlFor="sidebar-email" className="sr-only">
              {newsletter.placeholder}
            </label>
            <input
              id="sidebar-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={newsletter.placeholder}
              className="min-h-[46px] w-full rounded-full border border-[#D8C3AE] bg-white px-4 text-[15px] text-[#1B1F1C] placeholder:text-[#5B625D]"
            />
            <button
              type="submit"
              className="min-h-[46px] w-full cursor-pointer rounded-full bg-[#1F4D3A] px-5 text-[15px] font-bold text-white transition-colors hover:bg-[#163828]"
            >
              {newsletter.button}
            </button>
          </form>
        )}
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-[1200px] px-5 pt-14 sm:px-8">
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
          {submitted ? (
            <div className="flex items-start gap-3 rounded-2xl bg-white p-4 text-[15px] font-semibold text-[#1F4D3A] shadow-2xs">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1F4D3A]" />
              <span>{newsletter.success}</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-2.5 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                {newsletter.placeholder}
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={newsletter.placeholder}
                className="min-h-[50px] flex-1 rounded-full border border-[#D8C3AE] bg-white px-5 text-[15px] text-[#1B1F1C] placeholder:text-[#5B625D]"
              />
              <button
                type="submit"
                className="min-h-[50px] shrink-0 cursor-pointer rounded-full bg-[#1F4D3A] px-6 text-[15px] font-bold text-white transition-colors hover:bg-[#163828]"
              >
                {newsletter.button}
              </button>
            </form>
          )}
          <p className="mt-2.5 text-[12px] text-[#5B625D]">
            {newsletter.privacy}
          </p>
        </div>
      </div>
    </section>
  );
}
