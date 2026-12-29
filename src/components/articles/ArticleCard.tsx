import Link from "next/link";
import { Clock } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { getTopicBySlug, type ArticleItem } from "@/data/articles";
import { ArticleIllustration } from "@/components/ui/ArticleIllustration";

interface ArticleCardProps {
  article: ArticleItem;
  locale: Locale;
}

export function ArticleCard({ article, locale }: ArticleCardProps) {
  const topic = getTopicBySlug(article.topic);
  const topicLabel = locale === "bn" ? topic.titleBn : topic.titleEn;
  const href = localizedPath(`/articles/${article.slug}`, locale);

  return (
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[#E4E2DA] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1F4D3A]/30 hover:shadow-[0_12px_30px_rgba(31,77,58,0.09)]"
    >
      <ArticleIllustration topic={article.topic} badgeText={topicLabel} />

      <div className="flex flex-1 flex-col p-6">
        <h3
          className={`text-[20px] font-bold leading-[1.4] text-[#1B1F1C] transition-colors group-hover:text-[#1F4D3A] ${
            article.language === "bn" ? "font-bn" : "font-en"
          }`}
        >
          {article.title}
        </h3>
        <p
          className={`mt-2.5 line-clamp-3 text-[15px] leading-[1.65] text-[#5B625D] ${
            article.language === "bn" ? "font-bn" : "font-en"
          }`}
        >
          {article.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-[13px] font-medium text-[#5B625D]">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#D9792B]" />
            <span>{article.readingTime}</span>
          </span>
          <span className="font-bold text-[#1F4D3A] group-hover:text-[#D9792B]">
            {locale === "bn" ? "পড়ুন →" : "Read →"}
          </span>
        </div>
      </div>
    </Link>
  );
}
