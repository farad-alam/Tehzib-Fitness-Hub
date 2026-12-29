import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  Award,
  BookMarked,
  Clock,
  ExternalLink,
  List,
  Stethoscope,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import {
  articleTopics,
  getArticlesForLocale,
  getRelatedArticles,
  getTopicBySlug,
  type ArticleItem,
} from "@/data/articles";
import { ArticleIllustration } from "@/components/ui/ArticleIllustration";
import { ChatButton } from "@/components/ui/ChatButtons";
import { ShareButtons } from "@/components/articles/ShareButtons";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { JsonLd, buildArticleJsonLd } from "@/components/seo/JsonLd";

interface ArticleReaderViewProps {
  article: ArticleItem;
  locale: Locale;
}

export function ArticleReaderView({ article, locale }: ArticleReaderViewProps) {
  const isBn = locale === "bn";
  const topic = getTopicBySlug(article.topic);
  const topicTitle = isBn ? topic.titleBn : topic.titleEn;
  const related = getRelatedArticles(article, 3);
  const popular = getArticlesForLocale(locale)
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);
  const articlePath = localizedPath(`/articles/${article.slug}`, locale);

  return (
    <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 md:py-14">
      <JsonLd data={buildArticleJsonLd(article, locale)} />
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* MAIN ARTICLE COLUMN */}
        <article
          className={`lg:col-span-8 ${
            article.language === "bn" ? "font-bn" : "font-en"
          }`}
        >
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-[14px] text-[#5B625D]"
          >
            <Link
              href={localizedPath("/", locale)}
              className="hover:text-[#1F4D3A]"
            >
              {isBn ? "হোম" : "Home"}
            </Link>
            <span>/</span>
            <Link
              href={localizedPath("/articles", locale)}
              className="hover:text-[#1F4D3A]"
            >
              {isBn ? "আর্টিকেল" : "Articles"}
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#1F4D3A]">{topicTitle}</span>
          </nav>

          {/* Topic & Medical Note Pills */}
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#D6E6DC] px-3.5 py-1 text-[13px] font-bold text-[#1F4D3A]">
              {topicTitle}
            </span>
            {article.medicalReviewNote && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBE9DA] px-3.5 py-1 text-[12px] font-semibold text-[#9A4C10]">
                <Stethoscope className="h-3.5 w-3.5" />
                {article.medicalReviewNote}
              </span>
            )}
          </div>

          {/* Headline */}
          <h1 className="font-display text-[32px] font-bold leading-[1.28] text-[#1F4D3A] sm:text-[42px]">
            {article.title}
          </h1>

          {/* Author & Metadata Bar */}
          <div className="mt-6 flex flex-wrap items-center gap-4 border-y border-[#E4E2DA] py-4">
            <div className="relative h-12 w-12 overflow-hidden rounded-full border border-[#E4E2DA] bg-[#E6EEE9]">
              <Image
                src="/images/tehzib-avatar.webp"
                alt="Tehzib Rahman"
                fill
                sizes="48px"
                className="object-cover object-top"
              />
            </div>
            <div className="flex-1 min-w-[200px]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-[#1B1F1C]">
                  {isBn ? "তেহজীব রহমান" : "Tehzib Rahman"}
                </span>
                <span className="font-en inline-flex items-center gap-1 rounded-full bg-[#E6EEE9] px-2.5 py-0.5 text-[11px] font-bold text-[#1F4D3A]">
                  <Award className="h-3 w-3 text-[#D9792B]" />
                  ISSA & NESTA Certified
                </span>
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[13px] text-[#5B625D]">
                <span>
                  {isBn ? "প্রকাশ:" : "Published:"} {article.publishedAt}
                </span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#D9792B]" />
                  {article.readingTime}
                </span>
              </div>
            </div>
          </div>

          {/* Cover Artwork */}
          <div className="mt-7">
            <ArticleIllustration topic={article.topic} variant="hero" />
          </div>

          {/* Short Answer First (First 3 Lines Rule) */}
          <div className="mt-8 rounded-[20px] border-l-4 border-[#1F4D3A] bg-white p-6 shadow-2xs sm:p-7">
            <div className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#D9792B]">
              {isBn ? "সংক্ষেপে উত্তর" : "Short Answer"}
            </div>
            <p className="mt-2.5 text-[17px] font-medium leading-[1.8] text-[#1B1F1C] sm:text-[18px]">
              {article.shortAnswer}
            </p>
          </div>

          {/* Table of Contents */}
          <div className="mt-7 rounded-[18px] border border-[#E4E2DA] bg-[#F7F6F2] p-5 sm:p-6">
            <div className="flex items-center gap-2 text-[14px] font-bold uppercase tracking-wider text-[#1F4D3A]">
              <List className="h-4 w-4 text-[#D9792B]" />
              <span>{isBn ? "এই লেখায় যা থাকছে" : "Table of Contents"}</span>
            </div>
            <ol className="mt-3 space-y-2 text-[15px]">
              {article.sections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="font-semibold text-[#3E4541] underline-offset-4 hover:text-[#1F4D3A] hover:underline"
                  >
                    {sec.heading}
                  </a>
                </li>
              ))}
              {article.table && (
                <li>
                  <a
                    href="#article-data-table"
                    className="font-semibold text-[#3E4541] underline-offset-4 hover:text-[#1F4D3A] hover:underline"
                  >
                    {article.table.caption}
                  </a>
                </li>
              )}
            </ol>
          </div>

          {/* Article Body Sections */}
          <div className="article-prose mt-8 text-[18px] leading-[1.85] sm:text-[19px]">
            {article.sections.map((sec) => (
              <section key={sec.id} id={sec.id}>
                <h2 className="font-display text-[25px] font-bold leading-snug sm:text-[28px]">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                {sec.bullets && (
                  <ul>
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Structured Food or Exercise Table */}
          {article.table && (
            <section id="article-data-table" className="mt-10 scroll-mt-24">
              <h2 className="font-display mb-4 text-[24px] font-bold text-[#1F4D3A]">
                {article.table.caption}
              </h2>
              <div className="overflow-x-auto rounded-[18px] border border-[#E4E2DA] bg-white">
                <table className="w-full min-w-[480px] border-collapse text-left text-[15px]">
                  <thead>
                    <tr className="bg-[#1F4D3A] text-white">
                      {article.table.headers.map((header) => (
                        <th key={header} className="px-5 py-3.5 font-bold">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4E2DA]">
                    {article.table.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className={rIdx % 2 === 1 ? "bg-[#F7F6F2]/70" : "bg-white"}
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-5 py-3.5 ${
                              cIdx === 0
                                ? "font-bold text-[#1F4D3A]"
                                : "text-[#3E4541]"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Key Takeaway Box */}
          <div className="mt-10 rounded-[20px] border border-[#E4E2DA] bg-white p-6 sm:p-7">
            <div className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#D9792B]">
              {isBn ? "মূল কথা" : "Key Takeaway"}
            </div>
            <p className="mt-2 text-[18px] font-semibold leading-[1.75] text-[#1B1F1C]">
              {article.keyTakeaway}
            </p>
          </div>

          {/* Sources & Evidence */}
          {article.sources.length > 0 && (
            <div className="mt-8 rounded-[18px] border border-[#E4E2DA] bg-[#F7F6F2] p-6">
              <div className="flex items-center gap-2 text-[14px] font-bold uppercase tracking-wider text-[#1F4D3A]">
                <BookMarked className="h-4 w-4 text-[#D9792B]" />
                <span>{isBn ? "তথ্যসূত্র (Sources)" : "Sources & References"}</span>
              </div>
              <ul className="mt-3 space-y-2 text-[14px]">
                {article.sources.map((src) => (
                  <li key={src.url}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-en inline-flex items-center gap-1.5 font-medium text-[#1F4D3A] underline-offset-4 hover:text-[#D9792B] hover:underline"
                    >
                      <span>
                        {src.title} — {src.publisher}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Health Disclaimer Strip */}
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#F3D9C4] bg-[#FBE9DA]/55 p-4 text-[14px] leading-relaxed text-[#3E4541]">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D9792B]" />
            <p>
              {isBn
                ? "স্বাস্থ্য সতর্কতা: এই লেখাটি সাধারণ সচেতনতার জন্য। কোনো দীর্ঘমেয়াদি অসুস্থতা, ব্যথা বা ওষুধ চলমান থাকলে নতুন এক্সারসাইজ বা ডায়েট শুরুর আগে অবশ্যই আপনার চিকিৎসকের পরামর্শ নিন।"
                : "Health note: This guide is for general education only. If you have a medical condition, chronic pain, or take medication, consult your doctor before changing your exercise or diet."}
            </p>
          </div>

          {/* Contextual Inline Coaching CTA (One Clear Chat Button with Article Title Prefilled) */}
          <div className="mt-10 rounded-[22px] bg-[#1F4D3A] p-7 text-white sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
            <div className="max-w-lg">
              <h2 className="font-display text-[24px] font-bold leading-snug text-white">
                {isBn
                  ? "আপনার নিজের রুটিন অনুযায়ী প্ল্যান চান?"
                  : "Want a custom plan tailored to your routine?"}
              </h2>
              <p className="mt-2 text-[15px] text-[#CFE0D6]">
                {isBn
                  ? "এই লেখাটি নিয়ে কোনো প্রশ্ন থাকলে বা ব্যক্তিগত কোচিং সম্পর্কে জানতে সরাসরি মেসেজ দিন।"
                  : "Have a question about this guide or want a plan built around your home meals and schedule?"}
              </p>
            </div>
            <div className="mt-5 shrink-0 sm:mt-0">
              <ChatButton
                channel="whatsapp"
                intent="article"
                articleTitle={article.title}
                locale={locale}
                label={isBn ? "হোয়াটসঅ্যাপে জিজ্ঞেস করুন" : "Ask on WhatsApp"}
                ctaId="article_inline_wa"
                variant="accent"
                size="lg"
              />
            </div>
          </div>

          {/* Share Row */}
          <div className="mt-8">
            <ShareButtons
              title={article.title}
              path={articlePath}
              locale={locale}
            />
          </div>

          {/* Author Credentials Box */}
          <div className="mt-8 flex flex-col gap-5 rounded-[20px] border border-[#E4E2DA] bg-white p-6 sm:flex-row sm:items-center">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-[#E4E2DA] bg-[#E6EEE9]">
              <Image
                src="/images/tehzib-avatar.webp"
                alt="Tehzib Rahman"
                fill
                sizes="80px"
                className="object-cover object-top"
              />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[18px] font-bold text-[#1F4D3A]">
                  {isBn ? "তেহজীব রহমান" : "Tehzib Rahman"}
                </span>
                <span className="font-en rounded-full bg-[#E6EEE9] px-2.5 py-0.5 text-[11px] font-bold text-[#1F4D3A]">
                  ISSA Health Coach · NESTA Nutrition Coach
                </span>
              </div>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[#5B625D]">
                {isBn
                  ? "অনলাইন স্ট্রেংথ ট্রেইনিং ও নিউট্রিশন কোচ। ৮০০+ সাধারণ মানুষকে বাড়ির খাবার ও বাস্তবসম্মত ব্যায়ামের মাধ্যমে সুস্থ জীবনে সাহায্য করেছেন।"
                  : "Online strength & nutrition coach who has helped 800+ everyday clients build sustainable fitness with home meals and practical strength training."}
              </p>
              <Link
                href={localizedPath("/about", locale)}
                className="mt-2 inline-block text-[14px] font-bold text-[#1F4D3A] hover:text-[#D9792B]"
              >
                {isBn ? "কোচ সম্পর্কে আরও জানুন →" : "More about Tehzib →"}
              </Link>
            </div>
          </div>
        </article>

        {/* STICKY SIDEBAR */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
          {/* Popular Articles */}
          <div className="rounded-[20px] border border-[#E4E2DA] bg-white p-6">
            <h2 className="text-[17px] font-bold text-[#1F4D3A]">
              {isBn ? "জনপ্রিয় লেখা" : "Popular articles"}
            </h2>
            <div className="mt-4 divide-y divide-[#E4E2DA]">
              {popular.map((item) => (
                <Link
                  key={item.slug}
                  href={localizedPath(`/articles/${item.slug}`, locale)}
                  className="block py-3.5 first:pt-0 last:pb-0"
                >
                  <div
                    className={`text-[15px] font-bold leading-snug text-[#1B1F1C] transition-colors hover:text-[#1F4D3A] ${
                      item.language === "bn" ? "font-bn" : "font-en"
                    }`}
                  >
                    {item.title}
                  </div>
                  <div className="mt-1 text-[12px] text-[#5B625D]">
                    {item.readingTime}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter Sidebar Box */}
          <NewsletterSection locale={locale} variant="sidebar" />

          {/* 4 Core Topics */}
          <div className="rounded-[20px] border border-[#E4E2DA] bg-white p-6">
            <h2 className="text-[17px] font-bold text-[#1F4D3A]">
              {isBn ? "বিষয়সমূহ" : "Topics"}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {articleTopics.map((t) => (
                <Link
                  key={t.slug}
                  href={localizedPath("/articles", locale)}
                  className="rounded-full bg-[#E6EEE9] px-3.5 py-2 text-[13px] font-semibold text-[#1F4D3A] transition-colors hover:bg-[#1F4D3A] hover:text-white"
                >
                  {isBn ? t.titleBn : t.titleEn}
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* 3 Related Articles */}
      <section className="mt-16 border-t border-[#E4E2DA] pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-[28px] font-bold text-[#1F4D3A]">
            {isBn ? "আরও পড়তে পারেন" : "Related articles"}
          </h2>
          <Link
            href={localizedPath("/articles", locale)}
            className="text-[15px] font-bold text-[#1F4D3A] hover:text-[#D9792B]"
          >
            {isBn ? "সব আর্টিকেল দেখুন →" : "View all articles →"}
          </Link>
        </div>
        <div className="mt-7 grid gap-6 md:grid-cols-3">
          {related.map((item) => (
            <ArticleCard key={item.slug} article={item} locale={locale} />
          ))}
        </div>
      </section>
    </div>
  );
}
