import { defineArrayMember, defineField, defineType } from "sanity";
import { bilingualString, bilingualText } from "./helpers";

export const reviewType = defineType({
  name: "review",
  title: "Client Review (Text Only — No Photos)",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Client Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "occupation", title: "Occupation (e.g. Housewife, Doctor)", type: "string", validation: (r) => r.required() }),
    defineField({ name: "location", title: "City / Country (Optional)", type: "string" }),
    defineField({ name: "quote", title: "Review Quote (Exact Verbatim Words)", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({
      name: "language",
      title: "Original Language",
      type: "string",
      options: { list: ["bn", "en"], layout: "radio" },
      initialValue: "bn",
    }),
    defineField({
      name: "program",
      title: "Program",
      type: "string",
      options: { list: ["mentorship", "consultancy"], layout: "radio" },
      initialValue: "mentorship",
    }),
    defineField({ name: "isProofStripLead", title: "Pin Under Top Proof Strip", type: "boolean", initialValue: false }),
    defineField({ name: "isHomeFeatured", title: "Feature in Top 3 on Home", type: "boolean", initialValue: false }),
    defineField({ name: "order", title: "Display Order", type: "number", initialValue: 10 }),
  ],
  preview: { select: { title: "name", subtitle: "occupation" } },
});

export const programType = defineType({
  name: "program",
  title: "Coaching Program",
  type: "document",
  fields: [
    defineField({
      name: "key",
      title: "Program Key",
      type: "string",
      options: { list: ["mentorship", "consultancy"] },
      validation: (r) => r.required(),
    }),
    defineField({ name: "highlighted", title: "Highlight as Popular/Priority", type: "boolean", initialValue: false }),
    bilingualString("badge", "Highlight Badge (e.g. সবচেয়ে জনপ্রিয় / Most Popular)"),
    bilingualString("title", "Program Name"),
    bilingualString("subtitle", "Program Subtitle"),
    bilingualString("forWhom", "Who It Suits"),
    bilingualString("duration", "Duration"),
    defineField({ name: "includedBn", title: "What's Included (Bangla)", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "includedEn", title: "What's Included (English)", type: "array", of: [{ type: "string" }] }),
    bilingualString("ctaLabel", "WhatsApp CTA Button Label"),
    defineField({ name: "order", title: "Display Order", type: "number", initialValue: 1 }),
  ],
  preview: { select: { title: "title.en", subtitle: "key" } },
});

export const faqItemType = defineType({
  name: "faqItem",
  title: "FAQ Item",
  type: "document",
  fields: [
    bilingualString("question", "Question"),
    bilingualText("answer", "Answer", 3),
    defineField({ name: "showOnHome", title: "Show on Home Page", type: "boolean", initialValue: true }),
    defineField({ name: "showOnCoaching", title: "Show on Coaching Page", type: "boolean", initialValue: true }),
    defineField({ name: "showOnContact", title: "Show on Contact Page", type: "boolean", initialValue: false }),
    defineField({ name: "order", title: "Display Order", type: "number", initialValue: 1 }),
  ],
  preview: { select: { title: "question.bn", subtitle: "question.en" } },
});

export const credentialType = defineType({
  name: "credential",
  title: "Professional Certification",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Certification Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "issuer", title: "Issuing Body", type: "string" }),
    defineField({ name: "badgeCode", title: "Short Badge (e.g. ISSA, NESTA)", type: "string" }),
    bilingualString("status", "Status (e.g. সার্টিফায়েড / Certified)"),
    bilingualText("detail", "Short Summary", 2),
    defineField({ name: "certificateImage", title: "Scanned Certificate Image (Optional)", type: "image" }),
    defineField({ name: "order", title: "Display Order", type: "number", initialValue: 1 }),
  ],
  preview: { select: { title: "title", subtitle: "badgeCode" } },
});

export const universityCourseworkType = defineType({
  name: "universityCoursework",
  title: "University Coursework (Online)",
  type: "document",
  fields: [
    defineField({ name: "university", title: "University Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "course", title: "Course Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "certificateImage", title: "Course Certificate Image (Optional)", type: "image" }),
    defineField({ name: "order", title: "Display Order", type: "number", initialValue: 1 }),
  ],
  preview: { select: { title: "course", subtitle: "university" } },
});

export const legalPageType = defineType({
  name: "legalPage",
  title: "Legal & Policy Page",
  type: "document",
  fields: [
    defineField({
      name: "slug",
      title: "Page Type",
      type: "string",
      options: {
        list: [
          { title: "Privacy Policy (/privacy)", value: "privacy" },
          { title: "Terms & Refund (/terms)", value: "terms" },
          { title: "Health Disclaimer (/health-disclaimer)", value: "health-disclaimer" },
        ],
      },
      validation: (r) => r.required(),
    }),
    bilingualString("title", "Page Title"),
    bilingualString("updatedAt", "Last Updated Date"),
    bilingualText("intro", "Introduction Paragraph", 3),
    defineField({
      name: "sectionsBn",
      title: "Sections (Bangla)",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({ name: "paragraphs", title: "Paragraphs", type: "array", of: [{ type: "text" }] }),
          ],
        }),
      ],
    }),
    defineField({
      name: "sectionsEn",
      title: "Sections (English)",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({ name: "paragraphs", title: "Paragraphs", type: "array", of: [{ type: "text" }] }),
          ],
        }),
      ],
    }),
  ],
  preview: { select: { title: "title.en", subtitle: "slug" } },
});
