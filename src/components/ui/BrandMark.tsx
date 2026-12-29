import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";

interface BrandMarkProps {
  locale: Locale;
  inverted?: boolean;
}

export function BrandMark({ locale, inverted = false }: BrandMarkProps) {
  if (inverted) {
    return (
      <Link
        href={localizedPath("/", locale)}
        className="group inline-flex flex-col items-start focus-visible:rounded-xl"
        aria-label={
          locale === "bn" ? "তেহজীব ফিটনেস হাব হোম" : "Tehzib Fitness Hub Home"
        }
      >
        <Image
          src="/images/logo-full.webp"
          alt="Tehzib Fitness Hub"
          width={196}
          height={82}
          className="h-auto w-[180px] object-contain transition-transform duration-200 group-hover:scale-[1.02]"
        />
      </Link>
    );
  }

  return (
    <Link
      href={localizedPath("/", locale)}
      className="group inline-flex items-center gap-3 focus-visible:rounded-xl"
      aria-label={
        locale === "bn" ? "তেহজীব ফিটনেস হাব হোম" : "Tehzib Fitness Hub Home"
      }
    >
      <span className="flex h-11 items-center justify-center rounded-xl bg-[#16281F] px-2.5 py-1.5 shadow-xs transition-transform duration-200 group-hover:scale-[1.02]">
        <Image
          src="/images/logo-mark.webp"
          alt="TFH Logo"
          width={86}
          height={26}
          priority
          className="h-[24px] w-auto object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-en text-[17px] font-extrabold tracking-tight text-[#1B1F1C] sm:text-[18px]">
          Tehzib Fitness <span className="text-[#D9792B]">Hub</span>
        </span>
        <span className="mt-0.5 text-[11px] font-medium text-[#5B625D]">
          {locale === "bn" ? "অনলাইন হেলথ ও স্ট্রেংথ কোচিং" : "Health & Strength Coaching"}
        </span>
      </span>
    </Link>
  );
}
