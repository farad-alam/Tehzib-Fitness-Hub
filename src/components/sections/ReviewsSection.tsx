"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Lock, Quote } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { homeCopy } from "@/data/home-copy";
import {
  homeFeaturedReviews,
  homeSliderReviews,
  type ClientReview,
} from "@/data/reviews";

interface ReviewsSectionProps {
  locale: Locale;
  reviewsData?: ClientReview[];
}

function ReviewCard({ review }: { review: ClientReview }) {
  return (
    <figure className="flex h-full flex-col justify-between rounded-[20px] border border-[#E4E2DA] bg-white p-6 shadow-2xs">
      <div>
        <Quote
          className="h-6 w-6 text-[#D9792B]/80"
          aria-hidden="true"
        />
        <blockquote
          className={`mt-4 text-[17px] leading-[1.7] text-[#1B1F1C] ${
            review.language === "bn" ? "font-bn" : "font-en"
          }`}
        >
          “{review.quote}”
        </blockquote>
      </div>
      <figcaption className="mt-6 border-t border-[#E4E2DA] pt-4">
        <div className="font-en text-[15px] font-bold text-[#1F4D3A]">
          {review.name}
        </div>
        <div className="font-en mt-0.5 text-[13px] text-[#5B625D]">
          {review.occupation}
          {review.location ? ` · ${review.location}` : ""}
        </div>
      </figcaption>
    </figure>
  );
}

export function ReviewsSection({ locale, reviewsData }: ReviewsSectionProps) {
  const { reviews } = homeCopy[locale];
  const [sliderIndex, setSliderIndex] = useState(0);

  const featured =
    reviewsData?.filter((r) => r.isHomeFeatured) || homeFeaturedReviews;
  const sliderItems =
    reviewsData?.filter((r) => !r.isHomeFeatured && !r.isProofStripLead) ||
    homeSliderReviews;
  const activeFeatured = featured.length > 0 ? featured : homeFeaturedReviews;
  const activeSliderList =
    sliderItems.length > 0 ? sliderItems : homeSliderReviews;

  const totalSlides = activeSliderList.length;
  const activeSlide = activeSliderList[sliderIndex % totalSlides];
  const nextSlide = activeSliderList[(sliderIndex + 1) % totalSlides];

  const handlePrev = () =>
    setSliderIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  const handleNext = () => setSliderIndex((prev) => (prev + 1) % totalSlides);

  return (
    <section className="border-y border-[#E4E2DA] bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#D9792B]">
              {reviews.eyebrow}
            </p>
            <h2 className="font-display mt-2 text-[30px] font-bold leading-tight text-[#1F4D3A] sm:text-[38px]">
              {reviews.heading}
            </h2>
            <p className="mt-2.5 text-[16px] text-[#5B625D]">
              {reviews.subheading}
            </p>
          </div>
          <Link
            href={localizedPath("/reviews", locale)}
            className="inline-flex items-center gap-1.5 text-[15px] font-bold text-[#1F4D3A] transition-colors hover:text-[#D9792B]"
          >
            <span>{reviews.allLink}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Top 3 Highlighted Reviews */}
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {activeFeatured.map((item) => (
            <ReviewCard key={item.id} review={item} />
          ))}
        </div>

        {/* Interactive Slider for Remaining Reviews */}
        <div className="mt-8 rounded-[22px] border border-[#E4E2DA] bg-[#F7F6F2] p-6 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[14px] font-bold uppercase tracking-wider text-[#1F4D3A]">
              {reviews.moreLabel} ({sliderIndex + 1}/{totalSlides})
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={locale === "bn" ? "আগের রিভিউ" : "Previous review"}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D5D9D3] bg-white text-[#1F4D3A] transition-colors hover:border-[#1F4D3A] hover:bg-[#E6EEE9]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={locale === "bn" ? "পরের রিভিউ" : "Next review"}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D5D9D3] bg-white text-[#1F4D3A] transition-colors hover:border-[#1F4D3A] hover:bg-[#E6EEE9]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <ReviewCard review={activeSlide} />
            <div className="hidden md:block">
              <ReviewCard review={nextSlide} />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#5B625D]">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-[#1F4D3A]" />
              {reviews.privacyNote}
            </span>
            <div className="flex items-center gap-1.5">
              {activeSliderList.map((rev, idx) => (
                <button
                  key={rev.id}
                  type="button"
                  onClick={() => setSliderIndex(idx)}
                  aria-label={`Review ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === sliderIndex
                      ? "w-7 bg-[#1F4D3A]"
                      : "w-2.5 bg-[#D5D9D3] hover:bg-[#1F4D3A]/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
