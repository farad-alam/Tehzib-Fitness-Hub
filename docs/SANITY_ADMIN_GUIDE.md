# Tehzib Fitness Hub — Admin & Operations Guide

This guide explains how Coach Tehzib Rahman (or his moderator) can edit every section of the website from navbar to footer, publish articles, check WhatsApp lead sources, and export newsletter subscribers — without needing a developer.

---

## 1. Logging Into the Admin Panel (`/studio`)

1. Open **`https://tehzibfitnesshub.com/studio`** and sign in with your authorized Sanity account.
2. In the left sidebar, content is grouped into 4 simple sections:
   - **Global Settings (Navbar, Footer, WhatsApp & Tracking):** Edit brand name, navbar links, mobile bottom bar, footer text/links, WhatsApp number, Mentorship monthly capacity toggle, and GA4/Meta Pixel IDs.
   - **Pages (Edit Every Section):** Edit text on Home (all 10 sections), Coaching, About, Reviews, and Contact pages in both Bangla and English.
   - **Content & Blog:** Add or edit Articles, Topics, Client Reviews (text-only), Coaching Programs, FAQs, Professional Certifications (ISSA/NESTA), and University Coursework.
   - **Legal & Policies:** Edit Privacy Policy, Terms & Refund, and Health Disclaimer.
3. Click **Publish** at the bottom right — changes go live automatically within seconds via the On-Demand Revalidation webhook (`/api/revalidate`).

---

## 2. Publishing a New Article (SEO & AEO Checklist)

1. Go to **Articles & Blog Guides** → click **+** (New document).
2. Fill in:
   - **Title & URL Slug** (keep slug clean and readable).
   - **Language** (`বাংলা` or `English`) and **Topic** (choose 1 of the 4 core topics).
   - **Short Answer First (Required):** Write a clear 2–3 sentence direct answer. This powers the top summary box, Google Featured Snippets, and AI search answers (AEO).
   - **Structured Sections:** Each section heading (`H2`) automatically appears in the clickable Table of Contents.
   - **Optional Table:** Add Bangladeshi food protein tables or weekly dumbbell routines.
   - **Key Takeaway (মূল কথা)** & **Sources** (links to WHO, NHS, Harvard Health, USDA, etc.).
   - **Keywords:** Add Bangla and Banglish search terms (e.g., `ojon komanor upay`).
3. Click **Publish** and share the article link on Facebook the same day.

---

## 3. Reading WhatsApp Lead Sources

Every WhatsApp button across the website automatically appends a source tag at the end of the visitor's message, for example:
- `[সূত্র: হোম পেজ]` / `[Source: Home]`
- `[সূত্র: কোচিং পেজ]` / `[Source: Coaching]`
- `আমি “মহিলাদের পেটের মেদ কমানোর উপায়” লেখাটা পড়ে মেসেজ দিচ্ছি... [সূত্র: আর্টিকেল]`

Ask the moderator to tag incoming website leads in WhatsApp Business so you can measure conversion rates by page every month.

---

## 4. Managing Your Newsletter Subscriber List

- Every signup on the website or blog automatically:
  1. Verifies the visitor with Cloudflare Turnstile (blocks spam bots).
  2. Adds the subscriber to your **Resend Audience** (100% owned by Tehzib Fitness Hub).
  3. Sends an immediate **Welcome Email** (in Bangla or English matching the page they signed up on).
- You can view or export your full subscriber list as CSV anytime from your Resend dashboard (`Audiences`).

---

## 5. Connecting Your Live Accounts (Developer Launch Checklist)

1. **Sanity Webhook:** In Sanity Manage → API → Webhooks, add `https://tehzibfitnesshub.com/api/revalidate` with secret `SANITY_REVALIDATE_SECRET` triggered on Create / Update / Delete.
2. **Analytics:** Add `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_META_PIXEL_ID`, and `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` to Cloudflare Workers Secrets (or inside Sanity Global Settings).
3. **Google Search Console:** Submit `https://tehzibfitnesshub.com/sitemap.xml` and verify `/` and `/en` indexing.
4. **Email Deliverability:** Verify SPF, DKIM, and DMARC records for `tehzibfitnesshub.com` in Cloudflare DNS + Resend.
