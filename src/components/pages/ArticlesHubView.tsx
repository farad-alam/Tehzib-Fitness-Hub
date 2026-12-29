import type { Locale } from "@/lib/i18n";
import { getArticlesForLocale } from "@/data/articles";
import { ArticlesBrowser } from "@/components/articles/ArticlesBrowser";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

interface ArticlesHubViewProps {
  locale: Locale;
}

export function ArticlesHubView({ locale }: ArticlesHubViewProps) {
  const isBn = locale === "bn";
  const list = getArticlesForLocale(locale);

  return (
    <>
      <section className="border-b border-[#E4E2DA] bg-white py-14 md:py-18">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#D9792B]">
            {isBn ? "ফিটনেস ও পুষ্টি গাইড" : "Guides & Articles"}
          </p>
          <h1 className="font-display mt-3 max-w-3xl text-[34px] font-bold leading-tight text-[#1F4D3A] sm:text-[48px]">
            {isBn
              ? "বাস্তবসম্মত ব্যায়াম, বাড়ির খাবার ও সুস্থ জীবনের গাইড"
              : "Practical guides on strength training, everyday food, and health"}
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[#3E4541]">
            {isBn
              ? "বিভ্রান্তিকর ডায়েট টিপস নয় — সাধারণ মানুষের দৈনন্দিন প্রশ্নগুলোর সহজ, বিজ্ঞানভিত্তিক উত্তর।"
              : "Clear, evidence-based answers on fat loss, home dumbbell training, Bangladeshi meals, and long-term energy — written primarily in Bangla with English guides."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
        <ArticlesBrowser locale={locale} initialArticles={list} />
      </section>

      <NewsletterSection locale={locale} />
      <FinalCtaSection locale={locale} />
    </>
  );
}
