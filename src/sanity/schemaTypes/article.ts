import { defineArrayMember, defineField, defineType } from "sanity";

export const topicType = defineType({
  name: "topic",
  title: "Article Topic",
  type: "document",
  fields: [
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "titleEn" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "titleBn", title: "Title (Bangla)", type: "string", validation: (r) => r.required() }),
    defineField({ name: "titleEn", title: "Title (English)", type: "string", validation: (r) => r.required() }),
    defineField({ name: "descriptionBn", title: "Description (Bangla)", type: "text", rows: 2 }),
    defineField({ name: "descriptionEn", title: "Description (English)", type: "text", rows: 2 }),
    defineField({ name: "tintBg", title: "Card Tint Hex", type: "string", initialValue: "#D6E6DC" }),
    defineField({ name: "order", title: "Display Order", type: "number", initialValue: 1 }),
  ],
  preview: { select: { title: "titleBn", subtitle: "titleEn" } },
});

export const articleType = defineType({
  name: "article",
  title: "Article (Blog / Guide)",
  type: "document",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "meta", title: "Metadata & Trust" },
    { name: "seo", title: "SEO & AEO" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Article Title",
      type: "string",
      group: "content",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      group: "content",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "language",
      title: "Language",
      type: "string",
      group: "content",
      options: {
        list: [
          { title: "বাংলা (Bangla)", value: "bn" },
          { title: "English", value: "en" },
        ],
        layout: "radio",
      },
      initialValue: "bn",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "topic",
      title: "Topic (One of the 4 Core Topics)",
      type: "reference",
      group: "content",
      to: [{ type: "topic" }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Short Excerpt (Card Summary)",
      type: "text",
      rows: 3,
      group: "content",
      validation: (r) => r.required().max(240),
    }),
    defineField({
      name: "shortAnswer",
      title: "Short Answer First (Top 3-Line AEO Box — Required)",
      type: "text",
      rows: 4,
      group: "content",
      description: "Give the direct answer in 2-3 clear sentences for readers, Featured Snippets, and AI answers.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "coverImage",
      title: "Optional Cover Image (defaults to branded topic illustration if empty)",
      type: "image",
      group: "content",
      options: { hotspot: true },
    }),
    defineField({
      name: "sections",
      title: "Structured Article Sections (Auto-generates Table of Contents)",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({
          type: "object",
          name: "articleSection",
          fields: [
            defineField({ name: "id", title: "Anchor ID (e.g. step-1)", type: "string", validation: (r) => r.required() }),
            defineField({ name: "heading", title: "Section Heading (H2)", type: "string", validation: (r) => r.required() }),
            defineField({
              name: "paragraphs",
              title: "Paragraphs",
              type: "array",
              of: [{ type: "text" }],
            }),
            defineField({
              name: "bullets",
              title: "Optional Bullet Points",
              type: "array",
              of: [{ type: "string" }],
            }),
          ],
          preview: { select: { title: "heading", subtitle: "id" } },
        }),
      ],
    }),
    defineField({
      name: "table",
      title: "Optional Food / Workout Routine Table",
      type: "object",
      group: "content",
      fields: [
        defineField({ name: "caption", title: "Table Heading", type: "string" }),
        defineField({ name: "headers", title: "Column Headers", type: "array", of: [{ type: "string" }] }),
        defineField({
          name: "rows",
          title: "Table Rows",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              fields: [
                defineField({ name: "cells", title: "Row Cells", type: "array", of: [{ type: "string" }] }),
              ],
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "keyTakeaway",
      title: "Key Takeaway Box (মূল কথা)",
      type: "text",
      rows: 3,
      group: "content",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "sources",
      title: "Health & Science Sources (Citations)",
      type: "array",
      group: "meta",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", title: "Source Title", type: "string" }),
            defineField({ name: "publisher", title: "Publisher (e.g. WHO, NHS, Harvard Health)", type: "string" }),
            defineField({ name: "url", title: "URL", type: "url" }),
          ],
        }),
      ],
    }),
    defineField({
      name: "publishedAt",
      title: "Published Date Label",
      type: "string",
      group: "meta",
    }),
    defineField({
      name: "updatedAt",
      title: "Last Updated Label",
      type: "string",
      group: "meta",
    }),
    defineField({
      name: "readingTime",
      title: "Reading Time (e.g. ৬ মিনিট পড়া / 6 min read)",
      type: "string",
      group: "meta",
    }),
    defineField({
      name: "featured",
      title: "Featured Article",
      type: "boolean",
      group: "meta",
      initialValue: false,
    }),
    defineField({
      name: "medicalReviewNote",
      title: "Medical Review / Doctor Check Note (Optional)",
      type: "string",
      group: "meta",
    }),
    defineField({
      name: "keywords",
      title: "Search & Banglish Keywords (e.g. ojon komanor upay)",
      type: "array",
      group: "seo",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "translationOf",
      title: "Counterpart Article in Other Language (for hreflang)",
      type: "reference",
      group: "seo",
      to: [{ type: "article" }],
    }),
    defineField({
      name: "seoTitle",
      title: "Custom SEO Meta Title (Optional)",
      type: "string",
      group: "seo",
    }),
    defineField({
      name: "seoDescription",
      title: "Custom SEO Meta Description (Optional)",
      type: "text",
      rows: 2,
      group: "seo",
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "language" },
  },
});
