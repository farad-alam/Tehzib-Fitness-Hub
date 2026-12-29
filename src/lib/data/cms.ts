import { draftMode } from "next/headers";
import type { Locale } from "@/lib/i18n";
import { sanityFetch } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";
import {
  articleBySlugQuery,
  articlesQuery,
  courseworkQuery,
  credentialsQuery,
  faqsQuery,
  homePageQuery,
  legalPageQuery,
  programsQuery,
  reviewsQuery,
  siteSettingsQuery,
} from "./queries";
import { siteConfig } from "@/data/site-config";
import {
  homeCopy,
  type CourseworkItem,
  type CredentialItem,
  type FaqItem,
  type LocaleHomeCopy,
  type ProgramItem,
} from "@/data/home-copy";
import { clientReviews, type ClientReview } from "@/data/reviews";
import {
  articles as localArticles,
  getArticleBySlug as getLocalArticleBySlug,
  getArticlesForLocale as getLocalArticlesForLocale,
  type ArticleItem,
  type TopicSlug,
} from "@/data/articles";
import { legalContent, type LegalDocument } from "@/data/legal";

async function isDraftPreview(): Promise<boolean> {
  try {
    const dm = await draftMode();
    return dm.isEnabled;
  } catch {
    return false;
  }
}

export interface ResolvedSiteSettings {
  brandName: { bn: string; en: string };
  tagline: { bn: string; en: string };
  whatsappNumber: string;
  whatsappDisplay: string;
  messengerHandle: string;
  facebookPageUrl: string;
  email: string;
  showMentorshipCapacity: boolean;
  mentorshipCapacityText: { bn: string; en: string };
  showMobileStickyBar: boolean;
  gaMeasurementId: string;
  metaPixelId: string;
  googleSiteVerification: string;
  portraitUrl: string;
  avatarUrl: string;
  headerLogoUrl: string;
  footerLogoUrl: string;
  copyrightText: string;
}

export async function getSiteSettings(): Promise<ResolvedSiteSettings> {
  const preview = await isDraftPreview();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const doc = await sanityFetch<any>({
    query: siteSettingsQuery,
    tags: ["siteSettings"],
    preview,
  });

  return {
    brandName: {
      bn: doc?.brandName?.bn || siteConfig.brandName.bn,
      en: doc?.brandName?.en || siteConfig.brandName.en,
    },
    tagline: {
      bn: doc?.tagline?.bn || siteConfig.tagline.bn,
      en: doc?.tagline?.en || siteConfig.tagline.en,
    },
    whatsappNumber: doc?.whatsappNumber || siteConfig.whatsappNumber,
    whatsappDisplay: doc?.whatsappDisplay || siteConfig.whatsappDisplay,
    messengerHandle: doc?.messengerHandle || siteConfig.messengerHandle,
    facebookPageUrl: doc?.facebookPageUrl || siteConfig.facebookPageUrl,
    email: doc?.email || siteConfig.email,
    showMentorshipCapacity:
      typeof doc?.showMentorshipCapacity === "boolean"
        ? doc.showMentorshipCapacity
        : true,
    mentorshipCapacityText: {
      bn: doc?.mentorshipCapacityText?.bn || homeCopy.bn.programs.capacityNote,
      en: doc?.mentorshipCapacityText?.en || homeCopy.en.programs.capacityNote,
    },
    showMobileStickyBar:
      typeof doc?.showMobileStickyBar === "boolean"
        ? doc.showMobileStickyBar
        : true,
    gaMeasurementId:
      doc?.gaMeasurementId || process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
    metaPixelId:
      doc?.metaPixelId || process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
    googleSiteVerification:
      doc?.googleSiteVerification ||
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      "",
    portraitUrl:
      urlForImage(doc?.coachPortrait) || "/images/tehzib-portrait.webp",
    avatarUrl: urlForImage(doc?.coachAvatar) || "/images/tehzib-avatar.webp",
    headerLogoUrl:
      urlForImage(doc?.headerLogoMark) || "/images/logo-mark.webp",
    footerLogoUrl:
      urlForImage(doc?.footerLogoFull) || "/images/logo-full.webp",
    copyrightText:
      doc?.copyrightText ||
      `© 2026 ${siteConfig.brandShort} (${siteConfig.domain})`,
  };
}

export async function getHomePageCopy(locale: Locale): Promise<LocaleHomeCopy> {
  const preview = await isDraftPreview();
  const base = homeCopy[locale];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [doc, cmsPrograms, cmsFaqs, cmsCreds, cmsCourses] = await Promise.all([
    sanityFetch<any>({ query: homePageQuery, tags: ["homePage"], preview }),
    sanityFetch<any[]>({ query: programsQuery, tags: ["programs"], preview }),
    sanityFetch<any[]>({ query: faqsQuery, tags: ["faqs"], preview }),
    sanityFetch<any[]>({
      query: credentialsQuery,
      tags: ["credentials"],
      preview,
    }),
    sanityFetch<any[]>({
      query: courseworkQuery,
      tags: ["credentials"],
      preview,
    }),
  ]);

  if (!doc && !cmsPrograms?.length && !cmsFaqs?.length) {
    return base;
  }

  const pick = (obj: { bn?: string; en?: string } | undefined, fallback: string) =>
    obj?.[locale] || fallback;

  const programs: ProgramItem[] =
    cmsPrograms && cmsPrograms.length > 0
      ? cmsPrograms.map((p, idx) => {
          const fallbackProg = base.programs.items[idx] || base.programs.items[0];
          return {
            key: p.key || fallbackProg.key,
            highlighted: Boolean(p.highlighted),
            badge: pick(p.badge, fallbackProg.badge || "") || undefined,
            title: pick(p.title, fallbackProg.title),
            subtitle: pick(p.subtitle, fallbackProg.subtitle),
            forWhomLabel: fallbackProg.forWhomLabel,
            forWhom: pick(p.forWhom, fallbackProg.forWhom),
            durationLabel: fallbackProg.durationLabel,
            duration: pick(p.duration, fallbackProg.duration),
            includedLabel: fallbackProg.includedLabel,
            included:
              (locale === "bn" ? p.includedBn : p.includedEn) ||
              fallbackProg.included,
            ctaLabel: pick(p.ctaLabel, fallbackProg.ctaLabel),
          };
        })
      : base.programs.items;

  const faqItems: FaqItem[] =
    cmsFaqs && cmsFaqs.length > 0
      ? cmsFaqs
          .filter((f) => f.showOnHome !== false)
          .map((f) => ({
            question: f.question?.[locale] || "",
            answer: f.answer?.[locale] || "",
          }))
          .filter((f) => f.question && f.answer)
      : base.faq.items;

  const certifications: CredentialItem[] =
    cmsCreds && cmsCreds.length > 0
      ? cmsCreds.map((c) => ({
          title: c.title,
          issuer: c.issuer || "",
          badgeCode: c.badgeCode || "",
          status: c.status?.[locale] || "",
          detail: c.detail?.[locale] || "",
        }))
      : base.about.certifications;

  const coursework: CourseworkItem[] =
    cmsCourses && cmsCourses.length > 0
      ? cmsCourses.map((c) => ({
          university: c.university,
          course: c.course,
        }))
      : base.about.coursework;

  return {
    ...base,
    meta: {
      title: pick(doc?.metaTitle, base.meta.title),
      description: pick(doc?.metaDescription, base.meta.description),
    },
    hero: {
      eyebrow: pick(doc?.heroEyebrow, base.hero.eyebrow),
      headline: pick(doc?.heroHeadline, base.hero.headline),
      text: pick(doc?.heroText, base.hero.text),
      primaryCta: pick(doc?.heroPrimaryCta, base.hero.primaryCta),
      secondaryCta: pick(doc?.heroSecondaryCta, base.hero.secondaryCta),
      reassurance: pick(doc?.heroReassurance, base.hero.reassurance),
      photoBadge: pick(doc?.heroPhotoBadge, base.hero.photoBadge),
      photoCaptionTitle: pick(
        doc?.heroPhotoCaptionTitle,
        base.hero.photoCaptionTitle
      ),
      photoCaptionSub: pick(doc?.heroPhotoCaptionSub, base.hero.photoCaptionSub),
    },
    empathy: {
      ...base.empathy,
      eyebrow: pick(doc?.empathyEyebrow, base.empathy.eyebrow),
      heading: pick(doc?.empathyHeading, base.empathy.heading),
      points:
        (locale === "bn" ? doc?.empathyPointsBn : doc?.empathyPointsEn) ||
        base.empathy.points,
      closing: pick(doc?.empathyClosing, base.empathy.closing),
      cta: pick(doc?.empathyCta, base.empathy.cta),
    },
    programs: {
      ...base.programs,
      heading: pick(doc?.programsHeading, base.programs.heading),
      subheading: pick(doc?.programsSubheading, base.programs.subheading),
      pricingTransparency: pick(
        doc?.pricingTransparency,
        base.programs.pricingTransparency
      ),
      items: programs,
    },
    about: {
      ...base.about,
      heading: pick(doc?.aboutHeading, base.about.heading),
      subheading: pick(doc?.aboutSubheading, base.about.subheading),
      body: pick(doc?.aboutBody, base.about.body),
      certifications,
      coursework,
    },
    faq: {
      ...base.faq,
      items: faqItems.length > 0 ? faqItems : base.faq.items,
    },
    newsletter: {
      ...base.newsletter,
      heading: pick(doc?.newsletterHeading, base.newsletter.heading),
      subheading: pick(doc?.newsletterSubheading, base.newsletter.subheading),
    },
    finalCta: {
      ...base.finalCta,
      heading: pick(doc?.finalCtaHeading, base.finalCta.heading),
      text: pick(doc?.finalCtaText, base.finalCta.text),
    },
  };
}

export async function getReviews(): Promise<ClientReview[]> {
  const preview = await isDraftPreview();
  const cmsReviews = await sanityFetch<ClientReview[]>({
    query: reviewsQuery,
    tags: ["reviews"],
    preview,
  });
  return cmsReviews && cmsReviews.length > 0 ? cmsReviews : clientReviews;
}

export async function getArticles(locale?: Locale): Promise<ArticleItem[]> {
  const preview = await isDraftPreview();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const cmsArticles = await sanityFetch<any[]>({
    query: articlesQuery,
    tags: ["articles"],
    preview,
  });

  if (cmsArticles && cmsArticles.length > 0) {
    const normalized: ArticleItem[] = cmsArticles
      .filter((a) => a.slug && a.title)
      .map((a) => ({
        slug: a.slug,
        language: a.language === "en" ? "en" : "bn",
        topic: (a.topic || "weight-belly-fat") as TopicSlug,
        title: a.title,
        excerpt: a.excerpt || "",
        shortAnswer: a.shortAnswer || "",
        publishedAt: a.publishedAt || "",
        updatedAt: a.updatedAt || "",
        readingTime: a.readingTime || "",
        keywords: a.keywords || [],
        featured: Boolean(a.featured),
        medicalReviewNote: a.medicalReviewNote || undefined,
        sections: a.sections || [],
        table: a.table?.caption ? a.table : undefined,
        keyTakeaway: a.keyTakeaway || "",
        sources: a.sources || [],
      }));

    if (!locale) return normalized;
    if (locale === "bn") {
      return normalized.filter((a) => a.language === "bn");
    }
    return [
      ...normalized.filter((a) => a.language === "en"),
      ...normalized.filter((a) => a.language === "bn"),
    ];
  }

  return locale ? getLocalArticlesForLocale(locale) : localArticles;
}

export async function getArticleBySlugFromCms(
  slug: string
): Promise<ArticleItem | undefined> {
  const preview = await isDraftPreview();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const cmsArticle = await sanityFetch<any>({
    query: articleBySlugQuery,
    params: { slug },
    tags: ["articles", `article:${slug}`],
    preview,
  });

  if (cmsArticle && cmsArticle.slug) {
    return {
      slug: cmsArticle.slug,
      language: cmsArticle.language === "en" ? "en" : "bn",
      topic: (cmsArticle.topic || "weight-belly-fat") as TopicSlug,
      title: cmsArticle.title,
      excerpt: cmsArticle.excerpt || "",
      shortAnswer: cmsArticle.shortAnswer || "",
      publishedAt: cmsArticle.publishedAt || "",
      updatedAt: cmsArticle.updatedAt || "",
      readingTime: cmsArticle.readingTime || "",
      keywords: cmsArticle.keywords || [],
      featured: Boolean(cmsArticle.featured),
      medicalReviewNote: cmsArticle.medicalReviewNote || undefined,
      sections: cmsArticle.sections || [],
      table: cmsArticle.table?.caption ? cmsArticle.table : undefined,
      keyTakeaway: cmsArticle.keyTakeaway || "",
      sources: cmsArticle.sources || [],
    };
  }

  return getLocalArticleBySlug(slug);
}

export async function getLegalDocument(
  slug: "privacy" | "terms" | "health-disclaimer",
  locale: Locale
): Promise<LegalDocument> {
  const preview = await isDraftPreview();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const doc = await sanityFetch<any>({
    query: legalPageQuery,
    params: { slug },
    tags: ["legal", `legal:${slug}`],
    preview,
  });

  const fallbackMap = {
    privacy: legalContent[locale].privacy,
    terms: legalContent[locale].terms,
    "health-disclaimer": legalContent[locale].healthDisclaimer,
  };
  const fallback = fallbackMap[slug];

  if (!doc) return fallback;

  return {
    title: doc.title?.[locale] || fallback.title,
    updatedAt: doc.updatedAt?.[locale] || fallback.updatedAt,
    intro: doc.intro?.[locale] || fallback.intro,
    sections:
      (locale === "bn" ? doc.sectionsBn : doc.sectionsEn) || fallback.sections,
  };
}
