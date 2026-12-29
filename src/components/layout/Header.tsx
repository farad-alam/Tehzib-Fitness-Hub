"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { localizedPath, switchLocalePath } from "@/lib/i18n";
import { getNavItems } from "@/data/site-config";
import { BrandMark } from "@/components/ui/BrandMark";
import { ChatButton } from "@/components/ui/ChatButtons";

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname() || (locale === "bn" ? "/" : "/en");
  const navItems = getNavItems(locale);
  const targetLocale: Locale = locale === "bn" ? "en" : "bn";
  const toggleHref = switchLocalePath(pathname, targetLocale);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4E2DA] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <BrandMark locale={locale} />

        {/* Desktop Nav */}
        <nav
          aria-label={locale === "bn" ? "মূল নেভিগেশন" : "Main navigation"}
          className="hidden items-center gap-7 lg:flex"
        >
          {navItems.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[15px] font-semibold transition-colors ${
                  active
                    ? "text-[#1F4D3A] underline decoration-[#D9792B] decoration-2 underline-offset-8"
                    : "text-[#3E4541] hover:text-[#1F4D3A]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            href={toggleHref}
            className="inline-flex min-h-[38px] items-center rounded-full border border-[#D5D9D3] bg-[#F7F6F2] px-3.5 text-[13px] font-bold text-[#1F4D3A] transition-colors hover:border-[#1F4D3A] hover:bg-[#E6EEE9]"
            title={
              locale === "bn"
                ? "Switch to English"
                : "বাংলায় দেখুন"
            }
          >
            <span className={locale === "bn" ? "text-[#1F4D3A]" : "text-[#5B625D]"}>
              বাং
            </span>
            <span className="mx-1.5 text-[#D5D9D3]">/</span>
            <span className={locale === "en" ? "text-[#1F4D3A]" : "text-[#5B625D]"}>
              EN
            </span>
          </Link>

          <ChatButton
            channel="whatsapp"
            intent="hero"
            locale={locale}
            label={locale === "bn" ? "হোয়াটসঅ্যাপ" : "WhatsApp"}
            ctaId="header_wa"
            variant="primary"
            size="sm"
          />
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <Link
            href={toggleHref}
            className="inline-flex min-h-[40px] items-center rounded-full border border-[#D5D9D3] bg-[#F7F6F2] px-3 text-[13px] font-bold text-[#1F4D3A]"
            aria-label={locale === "bn" ? "Switch to English" : "বাংলায় দেখুন"}
          >
            {locale === "bn" ? "EN" : "বাংলা"}
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E4E2DA] bg-white text-[#1F4D3A] transition-colors hover:bg-[#E6EEE9]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-[#E4E2DA] bg-white px-5 pb-6 pt-4 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[46px] items-center rounded-xl px-4 text-[16px] font-semibold transition-colors ${
                    active
                      ? "bg-[#E6EEE9] text-[#1F4D3A]"
                      : "text-[#1B1F1C] hover:bg-[#F7F6F2]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href={localizedPath("/contact", locale)}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[46px] items-center rounded-xl px-4 text-[16px] font-semibold text-[#1B1F1C] hover:bg-[#F7F6F2]"
            >
              {locale === "bn" ? "যোগাযোগ" : "Contact"}
            </Link>
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-[#E4E2DA] pt-4 sm:grid-cols-2">
            <ChatButton
              channel="whatsapp"
              intent="hero"
              locale={locale}
              label={locale === "bn" ? "হোয়াটসঅ্যাপে কথা বলুন" : "Chat on WhatsApp"}
              ctaId="mobile_drawer_wa"
              variant="primary"
              size="md"
              className="w-full"
            />
            <ChatButton
              channel="messenger"
              intent="hero"
              locale={locale}
              label={locale === "bn" ? "মেসেঞ্জারে লিখুন" : "Message on Messenger"}
              ctaId="mobile_drawer_msg"
              variant="outline"
              size="md"
              className="w-full"
            />
          </div>
        </div>
      )}
    </header>
  );
}
