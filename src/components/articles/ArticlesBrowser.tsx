"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import {
  articleTopics,
  type ArticleItem,
  type TopicSlug,
} from "@/data/articles";
import { ArticleCard } from "@/components/articles/ArticleCard";

interface ArticlesBrowserProps {
  locale: Locale;
  initialArticles: ArticleItem[];
  initialTopic?: TopicSlug | "all";
}

export function ArticlesBrowser({
  locale,
  initialArticles,
  initialTopic = "all",
}: ArticlesBrowserProps) {
  const isBn = locale === "bn";
  const [selectedTopic, setSelectedTopic] = useState<TopicSlug | "all">(
    initialTopic
  );
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialArticles.filter((article) => {
      const matchesTopic =
        selectedTopic === "all" || article.topic === selectedTopic;
      if (!matchesTopic) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [initialArticles, selectedTopic, query]);

  return (
    <div>
      {/* Search + 4 Topics Filter Bar */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedTopic("all")}
            className={`min-h-[44px] cursor-pointer rounded-full border px-4 py-2 text-[14px] font-bold transition-colors ${
              selectedTopic === "all"
                ? "border-[#1F4D3A] bg-[#1F4D3A] text-white"
                : "border-[#D5D9D3] bg-white text-[#1F4D3A] hover:border-[#1F4D3A]"
            }`}
          >
            {isBn ? "সব বিষয়" : "All topics"}
          </button>

          {articleTopics.map((topic) => {
            const active = selectedTopic === topic.slug;
            return (
              <button
                key={topic.slug}
                type="button"
                onClick={() => setSelectedTopic(topic.slug)}
                className={`min-h-[44px] cursor-pointer rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors ${
                  active
                    ? "border-[#1F4D3A] bg-[#1F4D3A] text-white"
                    : "border-[#D5D9D3] bg-white text-[#1F4D3A] hover:border-[#1F4D3A]"
                }`}
              >
                {isBn ? topic.titleBn : topic.titleEn}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-[320px]">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B625D]"
            aria-hidden="true"
          />
          <label htmlFor="article-search" className="sr-only">
            {isBn ? "আর্টিকেল খুঁজুন" : "Search articles"}
          </label>
          <input
            id="article-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isBn
                ? "খুঁজুন: পেটের মেদ, প্রোটিন, ডাম্বেল..."
                : "Search: belly fat, protein, dumbbell..."
            }
            className="min-h-[46px] w-full rounded-full border border-[#D5D9D3] bg-white pl-11 pr-10 text-[15px] text-[#1B1F1C] placeholder:text-[#5B625D] focus:border-[#1F4D3A]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#5B625D] hover:bg-[#E6EEE9] hover:text-[#1F4D3A]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <ArticleCard key={article.slug} article={article} locale={locale} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-[22px] border border-[#E4E2DA] bg-white px-6 py-12 text-center">
          <p className="text-[18px] font-bold text-[#1F4D3A]">
            {isBn
              ? "এই নামে কোনো আর্টিকেল পাওয়া যায়নি।"
              : "No matching articles found."}
          </p>
          <p className="mt-2 text-[15px] text-[#5B625D]">
            {isBn
              ? "অন্য কোনো শব্দ দিয়ে খুঁজুন অথবা সব বিষয় দেখুন।"
              : "Try a different keyword or reset the topic filter."}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedTopic("all");
            }}
            className="mt-5 min-h-[44px] cursor-pointer rounded-full bg-[#1F4D3A] px-6 text-[14px] font-bold text-white hover:bg-[#163828]"
          >
            {isBn ? "সব আর্টিকেল দেখুন" : "Show all articles"}
          </button>
        </div>
      )}
    </div>
  );
}
