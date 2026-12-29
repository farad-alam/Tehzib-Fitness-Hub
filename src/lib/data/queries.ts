import { groq } from "next-sanity";

export const siteSettingsQuery = groq`*[_type == "siteSettings" && _id == "siteSettings"][0]{
  brandName,
  tagline,
  coachName,
  headerLogoMark,
  footerLogoFull,
  coachPortrait,
  coachAvatar,
  navItems,
  headerCtaLabel,
  showMobileStickyBar,
  mobileBarWhatsappLabel,
  mobileBarMessengerLabel,
  footerDescription,
  footerPageLinks,
  footerDisclaimer,
  copyrightText,
  whatsappNumber,
  whatsappDisplay,
  messengerHandle,
  facebookPageUrl,
  email,
  showMentorshipCapacity,
  mentorshipCapacityText,
  gaMeasurementId,
  metaPixelId,
  googleSiteVerification
}`;

export const homePageQuery = groq`*[_type == "homePage" && _id == "homePage"][0]`;

export const reviewsQuery = groq`*[_type == "review"] | order(order asc){
  "id": _id,
  name,
  occupation,
  location,
  quote,
  language,
  program,
  isProofStripLead,
  isHomeFeatured
}`;

export const programsQuery = groq`*[_type == "program"] | order(order asc){
  key,
  highlighted,
  badge,
  title,
  subtitle,
  forWhom,
  duration,
  includedBn,
  includedEn,
  ctaLabel
}`;

export const faqsQuery = groq`*[_type == "faqItem"] | order(order asc){
  question,
  answer,
  showOnHome,
  showOnCoaching,
  showOnContact
}`;

export const credentialsQuery = groq`*[_type == "credential"] | order(order asc){
  title,
  issuer,
  badgeCode,
  status,
  detail,
  certificateImage
}`;

export const courseworkQuery = groq`*[_type == "universityCoursework"] | order(order asc){
  university,
  course,
  certificateImage
}`;

export const articlesQuery = groq`*[_type == "article"] | order(featured desc, _createdAt desc){
  "slug": slug.current,
  language,
  "topic": topic->slug.current,
  title,
  excerpt,
  shortAnswer,
  publishedAt,
  updatedAt,
  readingTime,
  keywords,
  featured,
  medicalReviewNote,
  sections,
  "table": select(
    defined(table.caption) => {
      "caption": table.caption,
      "headers": table.headers,
      "rows": table.rows[].cells
    }
  ),
  keyTakeaway,
  sources
}`;

export const articleBySlugQuery = groq`*[_type == "article" && slug.current == $slug][0]{
  "slug": slug.current,
  language,
  "topic": topic->slug.current,
  title,
  excerpt,
  shortAnswer,
  publishedAt,
  updatedAt,
  readingTime,
  keywords,
  featured,
  medicalReviewNote,
  sections,
  "table": select(
    defined(table.caption) => {
      "caption": table.caption,
      "headers": table.headers,
      "rows": table.rows[].cells
    }
  ),
  keyTakeaway,
  sources,
  seoTitle,
  seoDescription
}`;

export const legalPageQuery = groq`*[_type == "legalPage" && slug == $slug][0]{
  slug,
  title,
  updatedAt,
  intro,
  sectionsBn,
  sectionsEn
}`;
