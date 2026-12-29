/**
 * One-time Sanity CMS seed script.
 * Populates all 14 schemas (Navbar, Footer, Home 10 sections, Reviews, Programs,
 * FAQs, Certifications, University Coursework, 4 Topics, Articles, and Legal docs)
 * directly from the approved Phase 1 TypeScript datasets.
 *
 * Run with:
 *   pnpm run sanity:seed
 */
import { createClient } from "next-sanity";
import { siteConfig } from "../src/data/site-config";
import { homeCopy } from "../src/data/home-copy";
import { clientReviews } from "../src/data/reviews";
import { articleTopics, articles } from "../src/data/articles";
import { legalContent } from "../src/data/legal";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN in environment."
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2025-05-01",
  token,
  useCdn: false,
});

async function seed() {
  console.log(`Seeding Sanity project ${projectId} (${dataset})...`);
  const tx = client.transaction();

  // 1. Global Site Settings
  tx.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    brandName: siteConfig.brandName,
    tagline: siteConfig.tagline,
    coachName: siteConfig.coachName,
    whatsappNumber: siteConfig.whatsappNumber,
    whatsappDisplay: siteConfig.whatsappDisplay,
    messengerHandle: siteConfig.messengerHandle,
    facebookPageUrl: siteConfig.facebookPageUrl,
    email: siteConfig.email,
    showMentorshipCapacity: true,
    mentorshipCapacityText: {
      bn: homeCopy.bn.programs.capacityNote,
      en: homeCopy.en.programs.capacityNote,
    },
    showMobileStickyBar: true,
    headerCtaLabel: { bn: "হোয়াটসঅ্যাপ", en: "WhatsApp" },
    mobileBarWhatsappLabel: { bn: "হোয়াটসঅ্যাপ", en: "WhatsApp" },
    mobileBarMessengerLabel: { bn: "মেসেঞ্জার", en: "Messenger" },
    copyrightText: `© 2026 ${siteConfig.brandShort} (${siteConfig.domain})`,
    navItems: siteConfig.nav.bn.map((item, i) => ({
      _key: `nav_${i}`,
      labelBn: item.label,
      labelEn: siteConfig.nav.en[i]?.label || item.label,
      path: item.href,
      enabled: true,
    })),
  });

  // 2. Home Page Singleton
  tx.createOrReplace({
    _id: "homePage",
    _type: "homePage",
    metaTitle: { bn: homeCopy.bn.meta.title, en: homeCopy.en.meta.title },
    metaDescription: {
      bn: homeCopy.bn.meta.description,
      en: homeCopy.en.meta.description,
    },
    heroEyebrow: { bn: homeCopy.bn.hero.eyebrow, en: homeCopy.en.hero.eyebrow },
    heroHeadline: {
      bn: homeCopy.bn.hero.headline,
      en: homeCopy.en.hero.headline,
    },
    heroText: { bn: homeCopy.bn.hero.text, en: homeCopy.en.hero.text },
    heroPrimaryCta: {
      bn: homeCopy.bn.hero.primaryCta,
      en: homeCopy.en.hero.primaryCta,
    },
    heroSecondaryCta: {
      bn: homeCopy.bn.hero.secondaryCta,
      en: homeCopy.en.hero.secondaryCta,
    },
    heroReassurance: {
      bn: homeCopy.bn.hero.reassurance,
      en: homeCopy.en.hero.reassurance,
    },
    heroPhotoBadge: {
      bn: homeCopy.bn.hero.photoBadge,
      en: homeCopy.en.hero.photoBadge,
    },
    heroPhotoCaptionTitle: {
      bn: homeCopy.bn.hero.photoCaptionTitle,
      en: homeCopy.en.hero.photoCaptionTitle,
    },
    heroPhotoCaptionSub: {
      bn: homeCopy.bn.hero.photoCaptionSub,
      en: homeCopy.en.hero.photoCaptionSub,
    },
    empathyEyebrow: {
      bn: homeCopy.bn.empathy.eyebrow,
      en: homeCopy.en.empathy.eyebrow,
    },
    empathyHeading: {
      bn: homeCopy.bn.empathy.heading,
      en: homeCopy.en.empathy.heading,
    },
    empathyPointsBn: homeCopy.bn.empathy.points,
    empathyPointsEn: homeCopy.en.empathy.points,
    empathyClosing: {
      bn: homeCopy.bn.empathy.closing,
      en: homeCopy.en.empathy.closing,
    },
    empathyCta: { bn: homeCopy.bn.empathy.cta, en: homeCopy.en.empathy.cta },
    programsHeading: {
      bn: homeCopy.bn.programs.heading,
      en: homeCopy.en.programs.heading,
    },
    programsSubheading: {
      bn: homeCopy.bn.programs.subheading,
      en: homeCopy.en.programs.subheading,
    },
    pricingTransparency: {
      bn: homeCopy.bn.programs.pricingTransparency,
      en: homeCopy.en.programs.pricingTransparency,
    },
    aboutHeading: {
      bn: homeCopy.bn.about.heading,
      en: homeCopy.en.about.heading,
    },
    aboutSubheading: {
      bn: homeCopy.bn.about.subheading,
      en: homeCopy.en.about.subheading,
    },
    aboutBody: { bn: homeCopy.bn.about.body, en: homeCopy.en.about.body },
    newsletterHeading: {
      bn: homeCopy.bn.newsletter.heading,
      en: homeCopy.en.newsletter.heading,
    },
    newsletterSubheading: {
      bn: homeCopy.bn.newsletter.subheading,
      en: homeCopy.en.newsletter.subheading,
    },
    finalCtaHeading: {
      bn: homeCopy.bn.finalCta.heading,
      en: homeCopy.en.finalCta.heading,
    },
    finalCtaText: {
      bn: homeCopy.bn.finalCta.text,
      en: homeCopy.en.finalCta.text,
    },
  });

  // 3. Topics
  articleTopics.forEach((topic, idx) => {
    tx.createOrReplace({
      _id: `topic-${topic.slug}`,
      _type: "topic",
      slug: { _type: "slug", current: topic.slug },
      titleBn: topic.titleBn,
      titleEn: topic.titleEn,
      descriptionBn: topic.descriptionBn,
      descriptionEn: topic.descriptionEn,
      tintBg: topic.tintBg,
      order: idx + 1,
    });
  });

  // 4. Reviews
  clientReviews.forEach((rev, idx) => {
    tx.createOrReplace({
      _id: `review-${rev.id}`,
      _type: "review",
      name: rev.name,
      occupation: rev.occupation,
      location: rev.location || "",
      quote: rev.quote,
      language: rev.language,
      program: rev.program,
      isProofStripLead: Boolean(rev.isProofStripLead),
      isHomeFeatured: Boolean(rev.isHomeFeatured),
      order: idx + 1,
    });
  });

  // 5. Programs
  homeCopy.bn.programs.items.forEach((bnProg, idx) => {
    const enProg = homeCopy.en.programs.items[idx];
    tx.createOrReplace({
      _id: `program-${bnProg.key}`,
      _type: "program",
      key: bnProg.key,
      highlighted: bnProg.highlighted,
      badge: { bn: bnProg.badge || "", en: enProg.badge || "" },
      title: { bn: bnProg.title, en: enProg.title },
      subtitle: { bn: bnProg.subtitle, en: enProg.subtitle },
      forWhom: { bn: bnProg.forWhom, en: enProg.forWhom },
      duration: { bn: bnProg.duration, en: enProg.duration },
      includedBn: bnProg.included,
      includedEn: enProg.included,
      ctaLabel: { bn: bnProg.ctaLabel, en: enProg.ctaLabel },
      order: idx + 1,
    });
  });

  // 6. FAQs
  homeCopy.bn.faq.items.forEach((bnFaq, idx) => {
    const enFaq = homeCopy.en.faq.items[idx];
    tx.createOrReplace({
      _id: `faq-${idx + 1}`,
      _type: "faqItem",
      question: { bn: bnFaq.question, en: enFaq.question },
      answer: { bn: bnFaq.answer, en: enFaq.answer },
      showOnHome: true,
      showOnCoaching: true,
      showOnContact: idx < 4,
      order: idx + 1,
    });
  });

  // 7. Certifications & University Coursework
  homeCopy.bn.about.certifications.forEach((bnCred, idx) => {
    const enCred = homeCopy.en.about.certifications[idx];
    tx.createOrReplace({
      _id: `credential-${idx + 1}`,
      _type: "credential",
      title: bnCred.title,
      issuer: bnCred.issuer,
      badgeCode: bnCred.badgeCode,
      status: { bn: bnCred.status, en: enCred.status },
      detail: { bn: bnCred.detail, en: enCred.detail },
      order: idx + 1,
    });
  });

  homeCopy.en.about.coursework.forEach((cw, idx) => {
    tx.createOrReplace({
      _id: `coursework-${idx + 1}`,
      _type: "universityCoursework",
      university: cw.university,
      course: cw.course,
      order: idx + 1,
    });
  });

  // 8. Articles
  articles.forEach((art) => {
    tx.createOrReplace({
      _id: `article-${art.slug}`,
      _type: "article",
      title: art.title,
      slug: { _type: "slug", current: art.slug },
      language: art.language,
      topic: { _type: "reference", _ref: `topic-${art.topic}` },
      excerpt: art.excerpt,
      shortAnswer: art.shortAnswer,
      publishedAt: art.publishedAt,
      updatedAt: art.updatedAt,
      readingTime: art.readingTime,
      featured: Boolean(art.featured),
      medicalReviewNote: art.medicalReviewNote || "",
      keywords: art.keywords,
      sections: art.sections.map((s, idx) => ({
        _key: `sec_${idx}`,
        _type: "articleSection",
        id: s.id,
        heading: s.heading,
        paragraphs: s.paragraphs,
        bullets: s.bullets || [],
      })),
      table: art.table
        ? {
            caption: art.table.caption,
            headers: art.table.headers,
            rows: art.table.rows.map((cells, rIdx) => ({
              _key: `row_${rIdx}`,
              cells,
            })),
          }
        : undefined,
      keyTakeaway: art.keyTakeaway,
      sources: art.sources.map((src, sIdx) => ({
        _key: `src_${sIdx}`,
        ...src,
      })),
    });
  });

  // 9. Legal Pages
  (
    [
      ["privacy", legalContent.bn.privacy, legalContent.en.privacy],
      ["terms", legalContent.bn.terms, legalContent.en.terms],
      [
        "health-disclaimer",
        legalContent.bn.healthDisclaimer,
        legalContent.en.healthDisclaimer,
      ],
    ] as const
  ).forEach(([slug, bnDoc, enDoc]) => {
    tx.createOrReplace({
      _id: `legal-${slug}`,
      _type: "legalPage",
      slug,
      title: { bn: bnDoc.title, en: enDoc.title },
      updatedAt: { bn: bnDoc.updatedAt, en: enDoc.updatedAt },
      intro: { bn: bnDoc.intro, en: enDoc.intro },
      sectionsBn: bnDoc.sections.map((s, i) => ({ _key: `bn_${i}`, ...s })),
      sectionsEn: enDoc.sections.map((s, i) => ({ _key: `en_${i}`, ...s })),
    });
  });

  await tx.commit();
  console.log("Sanity seed complete! All documents created/updated.");
}

seed().catch((err) => {
  console.error("Sanity seed failed:", err);
  process.exit(1);
});
