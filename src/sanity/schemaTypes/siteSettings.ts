import { defineArrayMember, defineField, defineType } from "sanity";
import { bilingualString, bilingualText } from "./helpers";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Global Site Settings (Navbar, Footer, Contacts & Tracking)",
  type: "document",
  groups: [
    { name: "brand", title: "Brand & Photos", default: true },
    { name: "navbar", title: "Navbar & Mobile Bar" },
    { name: "footer", title: "Footer" },
    { name: "chat", title: "WhatsApp & Messenger" },
    { name: "tracking", title: "Analytics & SEO" },
  ],
  fields: [
    bilingualString("brandName", "Brand Name", "brand"),
    bilingualString("tagline", "Tagline", "brand"),
    bilingualString("coachName", "Coach Name", "brand"),
    defineField({
      name: "headerLogoMark",
      title: "Header Logo Mark (TFH Emblem)",
      type: "image",
      group: "brand",
      options: { hotspot: true },
    }),
    defineField({
      name: "footerLogoFull",
      title: "Footer Full Logo Lockup",
      type: "image",
      group: "brand",
    }),
    defineField({
      name: "coachPortrait",
      title: "Coach Main Portrait (Hero & About)",
      type: "image",
      group: "brand",
      options: { hotspot: true },
    }),
    defineField({
      name: "coachAvatar",
      title: "Coach Square Avatar (Articles)",
      type: "image",
      group: "brand",
      options: { hotspot: true },
    }),

    // Navbar & Mobile Sticky Bar
    defineField({
      name: "navItems",
      title: "Top Navigation Links",
      type: "array",
      group: "navbar",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "labelBn", title: "Label (Bangla)", type: "string" }),
            defineField({ name: "labelEn", title: "Label (English)", type: "string" }),
            defineField({
              name: "path",
              title: "Route Path (e.g. /coaching, /reviews, /about, /articles)",
              type: "string",
            }),
            defineField({
              name: "enabled",
              title: "Show in Navbar",
              type: "boolean",
              initialValue: true,
            }),
          ],
          preview: {
            select: { title: "labelEn", subtitle: "path" },
          },
        }),
      ],
    }),
    bilingualString("headerCtaLabel", "Header WhatsApp CTA Label", "navbar"),
    defineField({
      name: "showMobileStickyBar",
      title: "Show Fixed Mobile Bottom WhatsApp + Messenger Bar",
      type: "boolean",
      group: "navbar",
      initialValue: true,
    }),
    bilingualString("mobileBarWhatsappLabel", "Mobile Bar WhatsApp Label", "navbar"),
    bilingualString("mobileBarMessengerLabel", "Mobile Bar Messenger Label", "navbar"),

    // Footer
    bilingualText("footerDescription", "Footer Brand Description", 3, "footer"),
    defineField({
      name: "footerPageLinks",
      title: "Footer Explore Links",
      type: "array",
      group: "footer",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "labelBn", title: "Label (Bangla)", type: "string" }),
            defineField({ name: "labelEn", title: "Label (English)", type: "string" }),
            defineField({ name: "path", title: "Route Path", type: "string" }),
          ],
          preview: { select: { title: "labelEn", subtitle: "path" } },
        }),
      ],
    }),
    bilingualString("footerDisclaimer", "Footer Short Medical Note", "footer"),
    defineField({
      name: "copyrightText",
      title: "Copyright Line",
      type: "string",
      group: "footer",
      initialValue: "© 2026 Tehzib Fitness Hub (tehzibfitnesshub.com)",
    }),

    // WhatsApp & Messenger
    defineField({
      name: "whatsappNumber",
      title: "WhatsApp Number (Digits with country code, e.g. 8801328771199)",
      type: "string",
      group: "chat",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "whatsappDisplay",
      title: "WhatsApp Display Number (e.g. +880 1328-771199)",
      type: "string",
      group: "chat",
    }),
    defineField({
      name: "messengerHandle",
      title: "Facebook Messenger Username / Page ID",
      type: "string",
      group: "chat",
    }),
    defineField({
      name: "facebookPageUrl",
      title: "Facebook Page URL",
      type: "url",
      group: "chat",
    }),
    defineField({
      name: "email",
      title: "Contact Email",
      type: "string",
      group: "chat",
    }),
    defineField({
      name: "showMentorshipCapacity",
      title: "Show Monthly Mentorship Capacity Line",
      type: "boolean",
      group: "chat",
      initialValue: true,
    }),
    bilingualString("mentorshipCapacityText", "Monthly Mentorship Capacity Text", "chat"),

    // Analytics & Verification (optional CMS override over env vars)
    defineField({
      name: "gaMeasurementId",
      title: "Google Analytics 4 Measurement ID (e.g. G-XXXXXXXXXX)",
      type: "string",
      group: "tracking",
    }),
    defineField({
      name: "metaPixelId",
      title: "Meta (Facebook) Pixel ID",
      type: "string",
      group: "tracking",
    }),
    defineField({
      name: "googleSiteVerification",
      title: "Google Search Console Verification Code",
      type: "string",
      group: "tracking",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Global Site Settings (Navbar to Footer)" };
    },
  },
});
