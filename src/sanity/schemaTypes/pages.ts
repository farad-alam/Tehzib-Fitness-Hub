import { defineArrayMember, defineField, defineType } from "sanity";
import { bilingualString, bilingualText } from "./helpers";

export const coachingPageType = defineType({
  name: "coachingPage",
  title: "Coaching Page",
  type: "document",
  fields: [
    bilingualString("heroEyebrow", "Hero Eyebrow"),
    bilingualString("heroHeadline", "Hero Headline"),
    bilingualText("heroDescription", "Hero Description", 3),
    defineField({
      name: "whoIHelp",
      title: "Who I Help (3 Audience Cards)",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "titleBn", title: "Title (Bangla)", type: "string" }),
            defineField({ name: "descBn", title: "Description (Bangla)", type: "text", rows: 2 }),
            defineField({ name: "titleEn", title: "Title (English)", type: "string" }),
            defineField({ name: "descEn", title: "Description (English)", type: "text", rows: 2 }),
          ],
        }),
      ],
    }),
    bilingualString("paymentHeading", "Two-Part Payment Heading"),
    bilingualText("paymentBody", "Two-Part Payment Description", 4),
    bilingualString("privacyHeading", "Privacy Assurance Heading"),
    bilingualText("privacyBody", "Privacy Assurance Description", 4),
  ],
  preview: { prepare: () => ({ title: "Coaching Page Content" }) },
});

export const aboutPageType = defineType({
  name: "aboutPage",
  title: "About Page",
  type: "document",
  fields: [
    bilingualString("philosophyHeading", "Coaching Philosophy Heading"),
    bilingualText("philosophyParagraph1", "Story Paragraph 1", 4),
    bilingualText("philosophyParagraph2", "Story Paragraph 2", 4),
    bilingualString("writingHeading", "Why I Write Card Heading"),
    bilingualText("writingBody", "Why I Write Card Description", 4),
    bilingualText("credentialsFootnote", "Credentials Footnote", 2),
  ],
  preview: { prepare: () => ({ title: "About Page Content" }) },
});

export const reviewsPageType = defineType({
  name: "reviewsPage",
  title: "Reviews Page",
  type: "document",
  fields: [
    bilingualString("heroEyebrow", "Hero Eyebrow"),
    bilingualString("heroHeadline", "Hero Headline"),
    bilingualText("heroDescription", "Hero Description", 3),
    bilingualString("privacyBadge", "Privacy Badge Text"),
  ],
  preview: { prepare: () => ({ title: "Reviews Page Content" }) },
});

export const contactPageType = defineType({
  name: "contactPage",
  title: "Contact Page",
  type: "document",
  fields: [
    bilingualString("heroEyebrow", "Hero Eyebrow"),
    bilingualString("heroHeadline", "Hero Headline"),
    bilingualText("heroDescription", "Hero Description", 3),
    bilingualString("replyTimeNotice", "Expected Reply Time Notice"),
  ],
  preview: { prepare: () => ({ title: "Contact Page Content" }) },
});
