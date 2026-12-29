import { defineArrayMember, defineField, defineType } from "sanity";
import { bilingualString, bilingualText } from "./helpers";

export const homePageType = defineType({
  name: "homePage",
  title: "Home Page (All 10 Sections)",
  type: "document",
  groups: [
    { name: "hero", title: "1. Hero", default: true },
    { name: "proof", title: "2. Proof Strip" },
    { name: "empathy", title: "3. Is This You?" },
    { name: "method", title: "4. Method" },
    { name: "programs", title: "5-6. Reviews & Programs" },
    { name: "steps", title: "7. How It Works" },
    { name: "about", title: "8-10. About, FAQ, CTA" },
  ],
  fields: [
    // SEO Meta
    bilingualString("metaTitle", "SEO Page Title", "hero"),
    bilingualText("metaDescription", "SEO Meta Description", 2, "hero"),

    // 1. Hero
    bilingualString("heroEyebrow", "Hero Eyebrow Line", "hero"),
    bilingualString("heroHeadline", "Hero Main Headline", "hero"),
    bilingualText("heroText", "Hero Description", 3, "hero"),
    bilingualString("heroPrimaryCta", "Hero Primary Button (WhatsApp)", "hero"),
    bilingualString("heroSecondaryCta", "Hero Secondary Button (Messenger)", "hero"),
    bilingualString("heroReassurance", "Hero Micro-Copy Under Buttons", "hero"),
    bilingualString("heroPhotoBadge", "Portrait Badge Text", "hero"),
    bilingualString("heroPhotoCaptionTitle", "Portrait Caption Title", "hero"),
    bilingualString("heroPhotoCaptionSub", "Portrait Caption Subtitle", "hero"),

    // 2. Proof Strip
    defineField({
      name: "proofStats",
      title: "Proof Strip Stats (4 Items)",
      type: "array",
      group: "proof",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "valueBn", title: "Value (Bangla)", type: "string" }),
            defineField({ name: "labelBn", title: "Label (Bangla)", type: "string" }),
            defineField({ name: "valueEn", title: "Value (English)", type: "string" }),
            defineField({ name: "labelEn", title: "Label (English)", type: "string" }),
          ],
          preview: { select: { title: "valueEn", subtitle: "labelEn" } },
        }),
      ],
    }),
    bilingualString("proofReviewLabel", "Lead Review Pill Label", "proof"),

    // 3. Empathy
    bilingualString("empathyEyebrow", "Empathy Eyebrow", "empathy"),
    bilingualString("empathyHeading", "Empathy Heading", "empathy"),
    defineField({
      name: "empathyPointsBn",
      title: "Pain Points (Bangla)",
      type: "array",
      group: "empathy",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "empathyPointsEn",
      title: "Pain Points (English)",
      type: "array",
      group: "empathy",
      of: [{ type: "string" }],
    }),
    bilingualText("empathyClosing", "Empathy Closing Reassurance", 2, "empathy"),
    bilingualString("empathyCta", "Empathy WhatsApp Button Label", "empathy"),

    // 4. Method
    bilingualString("methodEyebrow", "Method Eyebrow", "method"),
    bilingualString("methodHeading", "Method Heading", "method"),
    bilingualText("methodSubheading", "Method Subheading", 2, "method"),
    defineField({
      name: "methodItems",
      title: "Method 4 Pillars",
      type: "array",
      group: "method",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "icon",
              title: "Icon",
              type: "string",
              options: {
                list: [
                  { title: "Clock (Fits Real Life)", value: "clock" },
                  { title: "Battery (Less Tiring)", value: "battery" },
                  { title: "Utensils (Normal Food)", value: "utensils" },
                  { title: "Book (You Learn Why)", value: "book" },
                ],
              },
            }),
            defineField({ name: "titleBn", title: "Title (Bangla)", type: "string" }),
            defineField({ name: "copyBn", title: "Description (Bangla)", type: "text", rows: 2 }),
            defineField({ name: "titleEn", title: "Title (English)", type: "string" }),
            defineField({ name: "copyEn", title: "Description (English)", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "titleEn", subtitle: "titleBn" } },
        }),
      ],
    }),

    // 5-6. Reviews & Programs headers
    bilingualString("reviewsHeading", "Reviews Section Heading", "programs"),
    bilingualText("reviewsSubheading", "Reviews Section Subheading", 2, "programs"),
    bilingualString("programsHeading", "Programs Section Heading", "programs"),
    bilingualText("programsSubheading", "Programs Section Subheading", 2, "programs"),
    bilingualText("pricingTransparency", "Transparent Pricing & 2-Part Payment Note", 3, "programs"),

    // 7. How It Works (5 Steps)
    bilingualString("howItWorksHeading", "How It Works Heading", "steps"),
    bilingualText("howItWorksSubheading", "How It Works Subheading", 2, "steps"),
    defineField({
      name: "howItWorksSteps",
      title: "5 Onboarding Steps",
      type: "array",
      group: "steps",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "numberBn", title: "Step Number (Bangla)", type: "string" }),
            defineField({ name: "titleBn", title: "Step Title (Bangla)", type: "string" }),
            defineField({ name: "descBn", title: "Step Description (Bangla)", type: "string" }),
            defineField({ name: "numberEn", title: "Step Number (English)", type: "string" }),
            defineField({ name: "titleEn", title: "Step Title (English)", type: "string" }),
            defineField({ name: "descEn", title: "Step Description (English)", type: "string" }),
          ],
          preview: { select: { title: "titleEn", subtitle: "numberEn" } },
        }),
      ],
    }),

    // 8-10. About Preview, Newsletter & Final CTA
    bilingualString("aboutHeading", "About Section Heading", "about"),
    bilingualString("aboutSubheading", "About Role Subheading", "about"),
    bilingualText("aboutBody", "About Bio Paragraph", 5, "about"),
    bilingualString("newsletterHeading", "Newsletter Box Heading", "about"),
    bilingualText("newsletterSubheading", "Newsletter Box Description", 2, "about"),
    bilingualString("finalCtaHeading", "Final CTA Banner Heading", "about"),
    bilingualText("finalCtaText", "Final CTA Banner Description", 2, "about"),
  ],
  preview: {
    prepare() {
      return { title: "Home Page Content (Bangla & English)" };
    },
  },
});
