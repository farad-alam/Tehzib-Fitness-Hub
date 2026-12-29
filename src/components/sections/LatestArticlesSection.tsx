import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { homeCopy } from "@/data/home-copy";
import { getArticlesForLocale, type ArticleItem } from "@/data/articles";
import { ArticleCard } from "@/components/articles/ArticleCard";

interface LatestArticlesSectionProps {
  locale: Locale;
  articlesData?: ArticleItem[];
}

export function LatestArticlesSection({
  locale,
  articlesData,
}: LatestArticlesSectionProps) {
  const { articles: copy } = homeCopy[locale];
  const latest = (articlesData || getArticlesForLocale(locale)).slice(0, 3);

  return (
    <section className="border-t border-[#E4E2DA] bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#D9792B]">
              {copy.eyebrow}
            </p>
            <h2 className="font-display mt-2 text-[30px] font-bold leading-tight text-[#1F4D3A] sm:text-[38px]">
              {copy.heading}
            </h2>
            <p className="mt-2.5 text-[16px] text-[#5B625D]">
              {copy.subheading}
            </p>
          </div>
          <Link
            href={localizedPath("/articles", locale)}
            className="inline-flex items-center gap-1.5 text-[15px] font-bold text-[#1F4D3A] transition-colors hover:text-[#D9792B]"
          >
            <span>{copy.viewAll}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-3">
          {latest.map((article) => (
            <ArticleCard key={article.slug} article={article} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}
