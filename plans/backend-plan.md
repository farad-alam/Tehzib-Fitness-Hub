# Backend, CMS & Tracking Implementation Plan — Tehzib Fitness Hub

**Agreement Reference:** MotionBite × Tehzib’s Fitness — Service Agreement `MB-TF-2026-001` (Premium Package)  
**Tech Stack:** Next.js 15 (App Router, TypeScript), Sanity CMS v3 (Embedded Studio at `/studio`, GROQ, On-Demand ISR), Cloudflare (Workers via `@opennextjs/cloudflare`, Turnstile, DNS/Email Auth), Resend (Client-Owned Subscriber List + Automated Welcome Email), GA4, Meta Pixel, Google Search Console.  
**Development Branch:** `feat/backend` (isolated from `main` so the client’s live `tehzib-fitness-hub.pages.dev` preview remains untouched until approval).

---

## 0. Agreement Compliance Matrix (`MB-TF-2026-001`)

Every contractual deliverable in the signed agreement is explicitly mapped below:

| Agreement Deliverable | Implementation Coverage in This Plan |
| --- | --- |
| **Next.js Website (Mobile PageSpeed 90+)** | Self-hosted fonts, WebP assets, edge caching on Cloudflare Workers, non-blocking third-party scripts (`afterInteractive` / `lazyOnload`), Lighthouse Mobile ≥ 90 verification. |
| **Full-Control Sanity Admin Panel (Navbar to Footer)** | Every page, section, navbar item, footer link, logo, photo, bio, credential, article, review, program, FAQ, and legal doc is editable in `/studio` without a developer. |
| **WhatsApp Integration + Lead Source Tracking** | Prefilled WhatsApp chat on every CTA button carrying an automatic **page & section source tag** right inside the message + GA4/Meta Pixel/API event tracking. |
| **Tracking & Analytics (GA4, Meta Pixel, GSC)** | Google Analytics 4, Meta (Facebook) Pixel with custom conversion events, and Google Search Console verification + sitemap submission — all tested before launch. |
| **Newsletter (Welcome Email + Client-Owned List)** | Signup boxes on site & articles, Cloudflare Turnstile spam guard, automated bilingual **Welcome Email**, and a **Client-owned** subscriber list (exportable CSV anytime) with SPF/DKIM/DMARC DNS auth. |
| **Full Technical SEO + On-Page SEO + AEO** | Dynamic `sitemap.ts`, `robots.ts`, `hreflang`, rich JSON-LD (`Person`, `FAQPage`, `Article`, `BreadcrumbList`, `ProfessionalService`), `llms.txt` for AI Answer Engines (AEO), dynamic OG cards. |
| **Handover, User Guide & Training** | Clear Sanity Admin User Guide + Launch QA checklist verifying every integration. |

---

## 1. High-Level System Architecture

```mermaid
flowchart LR
    Coach["Tehzib / Moderator"] --> Studio["Sanity Studio (/studio)"]
    Studio --> Sanity["Sanity Content Lake"]
    Sanity -- "GROQ + Cache Tags" --> NextApp["Next.js App on Cloudflare Workers"]
    Sanity -- "HMAC Webhook" --> Revalidate["POST /api/revalidate (On-Demand ISR)"]
    Visitor["Visitor (BD / UK / US / CA / AU)"] --> Cloudflare["Cloudflare Edge (DNS, WAF, Cache)"]
    Cloudflare --> NextApp
    NextApp --> Tracking["GA4 + Meta Pixel + /api/track"]
    NextApp -- "Turnstile Verified" --> Newsletter["POST /api/newsletter"]
    Newsletter --> Resend["Client-Owned Audience + Auto Welcome Email"]
    Visitor -- "Prefilled Source-Tagged Chat" --> Chat["WhatsApp (+880 1328-771199) & Messenger"]
```

---

## 2. Full-Control Sanity CMS Architecture (Navbar to Footer)

To fulfill **"Full control: the Client can edit every page and section, from navbar to footer, without a developer"**, Sanity Studio (`/studio`) will use a clean, non-technical **Custom Desk Structure** organized into 4 intuitive groups:

### Group A — Global & Site-Wide (`Singletons`)
1. **`siteSettings` (Navbar, Footer, Branding, Contacts & Tracking)**
   - **Branding:** Brand name (BN/EN), tagline (BN/EN), Header logo mark, Footer full logo, Coach portrait & avatar.
   - **Navbar:** Editable navigation links array (`labelBn`, `labelEn`, `href`, `visible`), language toggle visibility, Header WhatsApp button label.
   - **Mobile Sticky Bar:** WhatsApp & Messenger button labels (BN/EN) + enable/disable toggle.
   - **Footer:** Footer bio (BN/EN), editable page link columns, legal links, social links (Facebook page, Messenger, WhatsApp, Email), copyright line.
   - **WhatsApp & Messenger Config:** WhatsApp number (`8801328771199`), Messenger handle, prefilled message templates per intent (BN/EN) with `{page}` and `{title}` placeholders.
   - **Analytics & Verification IDs (optional Sanity override / env fallback):** GA4 Measurement ID, Meta Pixel ID, Google Search Console verification token.
   - **Capacity Notice Toggle:** `showMentorshipCapacity` (boolean) + editable text (BN/EN) so Tehzib can toggle `"প্রতি মাসে ৪–৫ জন নতুন মেন্টরশিপ ক্লায়েন্ট নেওয়া হয়"` anytime.

### Group B — Editable Page Content (`Singletons`, Bilingual BN + EN)
2. **`homePage`** — Full control over all 10 sections:
   - Hero (eyebrow, headline, subtext, CTA labels, reassurance text, photo caption & badge)
   - Proof Strip (4 editable stat items + pinned review reference)
   - Empathy / "Is This You?" (eyebrow, heading, bullet list, closing line, CTA label)
   - Coaching Method (heading, subheading, 4 pillar cards)
   - Reviews Section header & privacy note
   - Programs Section header, capacity note, pricing transparency note
   - How It Works (heading, subheading, 5 editable steps)
   - About Preview (heading, subheading, bio text, link label)
   - Newsletter Box copy (heading, subheading, button text, success message)
   - Final CTA Banner (heading, text, button labels)
3. **`coachingPage`** — Hero copy, "Who I Help" 3 audience cards, Two-Part Payment card, Privacy Assurance card.
4. **`aboutPage`** — Hero copy, full story paragraphs, philosophy section, "Why I write" card, and note under credentials.
5. **`reviewsPage`** — Page intro copy, privacy badge text, and mid-page CTA banners shown after every 3 reviews.
6. **`contactPage`** — Hero copy, reply-time notice, WhatsApp/Messenger/Email card descriptions.

### Group C — Dynamic Content Collections
7. **`article`** (Primary SEO & AEO Engine)
   - `title`, `slug`, `language` (`bn | en`), `translationOf` (reference for `hreflang`), `topic` (ref), `excerpt`, `shortAnswer` (**required 3-line AEO answer box**), `coverImage` (optional override; falls back to topic artwork), `readingTime`, `publishedAt`, `updatedAt`, `featured`, `medicalReviewer` (`name`, `credentials`, `reviewedAt`), `body` (Portable Text with H2/H3 auto-ToC, `keyTakeawayBox`, `dataTable`, `inlineCta`, `imageWithCaption`), `sources[]`, `seo` (`metaTitle`, `metaDescription`, `focusKeyword`, `ogImage`, `noIndex`).
8. **`topic`** — The 4 core topics (`titleBn`, `titleEn`, `slug`, `descriptionBn`, `descriptionEn`, `tintBg`, `order`).
9. **`review`** — Text-only client reviews (`clientName`, `occupation`, `location`, `quote`, `language`, `program`, `isProofStripLead`, `isHomeFeatured`, `order`).
10. **`program`** — Mentorship & Consultancy (`key`, `highlighted`, `badgeBn/En`, `titleBn/En`, `subtitleBn/En`, `forWhomBn/En`, `durationBn/En`, `includedBn[]/En[]`, `ctaLabelBn/En`, `order`).
11. **`faqItem`** — (`questionBn`, `questionEn`, `answerBn`, `answerEn`, `showOnHome`, `showOnCoaching`, `showOnContact`, `order`).
12. **`credential`** — Professional Certifications (ISSA, NESTA) + scanned certificate image upload (`title`, `issuer`, `statusBn/En`, `detailBn/En`, `badgeCode`, `certificateImage`, `order`).
13. **`universityCoursework`** — Online University Coursework (CU Boulder, CUHK, Stanford) (`university`, `course`, `certificateImage`, `order`).

### Group D — Legal Pages
14. **`legalPage`** — `privacy`, `terms`, `health-disclaimer` (`titleBn/En`, `updatedAtBn/En`, `introBn/En`, `sectionsBn[]/En[]`).

### Data Layer & Zero-Downtime Fallback
- All pages read via `src/lib/data/*` (async server functions using `next-sanity` GROQ queries + Next.js cache tags).
- If Sanity env vars are not yet configured locally, `src/lib/data/*` gracefully falls back to the Phase 1 TypeScript datasets so builds never break.
- **One-Time Seed Script (`scripts/seed-sanity.ts`):** Automatically imports all existing Bangla & English content, 9 reviews, 7 articles, ISSA/NESTA certifications, 3 university courses, FAQs, and legal docs into Sanity.
- **On-Demand ISR (`POST /api/revalidate`):** HMAC-verified Sanity webhook calls `revalidateTag()` on publish/edit so any change Tehzib makes in `/studio` goes live in seconds.
- **Draft Preview (`GET /api/draft` & `/api/disable-draft`):** Lets Tehzib preview unpublished changes safely.

---

## 3. WhatsApp Integration & Lead Source Tracking

To satisfy **"WhatsApp chat on every call-to-action button, with lead source tracking so the Client can see which page each enquiry came from"**:

1. **Page-Aware Prefilled WhatsApp Messages (Visible Directly to Coach/Moderator):**
   - Every `ChatButton` automatically passes the current page/source context into the prefilled `wa.me/8801328771199?text=...` message:
     - Home Hero: `... [পেজ: হোম — হিরো]` / `[Page: Home - Hero]`
     - Coaching Mentorship: `... [পেজ: কোচিং — মেন্টরশিপ]` / `[Page: Coaching - Mentorship]`
     - Reviews Mid-CTA: `... [পেজ: রিভিউ]` / `[Page: Reviews]`
     - Specific Article: `আসসালামু আলাইকুম। আমি “[article title]” লেখাটা পড়ে মেসেজ দিচ্ছি। আমার প্রশ্ন: ___ [পেজ: আর্টিকেল]`
     - Mobile Sticky Bar: dynamically detects `usePathname()` so even sticky-bar clicks report the exact current page!
2. **Tri-Layer Conversion Tracking on Click:**
   - **Google Analytics 4:** Fires `whatsapp_lead_click` & `messenger_lead_click` events with `{ page_path, button_id, intent, locale }`.
   - **Meta Pixel:** Fires standard `Contact` (and `Lead` for Mentorship/Consultancy buttons) with `{ content_name: page_path, content_category: intent }`.
   - **Server/Edge Endpoint (`POST /api/track`):** Non-blocking `navigator.sendBeacon()` logs lightweight click telemetry (compatible with Cloudflare Analytics Engine / D1).

---

## 4. Tracking & Analytics Setup (GA4, Meta Pixel, Google Search Console)

All tracking scripts will be loaded with performance-first Next.js strategies (`afterInteractive`) to protect the **Mobile PageSpeed 90+** commitment:

1. **Google Analytics 4 (GA4):**
   - Integrated via `@next/third-parties/google` (`<GoogleAnalytics gaId={...} />`) in root layout.
   - Custom events wired across client components:
     - `whatsapp_lead_click` (page, button_id, intent, locale)
     - `messenger_lead_click` (page, button_id, intent, locale)
     - `newsletter_subscribe` (locale, source_page)
     - `article_share` (method: facebook/whatsapp/copy, article_slug)
     - `language_switch` (from_locale, to_locale)
   - Tested in **GA4 DebugView & Realtime**.

2. **Meta Pixel (Facebook Pixel):**
   - Dedicated `src/components/analytics/MetaPixel.tsx` component loaded cleanly with `next/script` (`strategy="afterInteractive"`), plus `<noscript>` fallback pixel.
   - Automatically tracks `PageView` on initial load and every Next.js App Router client navigation (`usePathname` listener).
   - Fires standard Meta events for ad retargeting & optimization:
     - `ViewContent` on `/coaching` and `/articles/[slug]`
     - `Contact` on every WhatsApp / Messenger CTA click (with `content_name` = page path & button ID)
     - `Lead` on Mentorship & Consultancy CTA clicks
     - `CompleteRegistration` on successful newsletter signup
   - Tested with **Meta Pixel Helper** Chrome extension and **Meta Events Manager → Test Events**.

3. **Google Search Console (GSC):**
   - Site ownership verified via DNS TXT record on Cloudflare DNS (cleanest, zero HTML bloat) AND/OR Next.js `metadata.verification.google`.
   - Submit `https://tehzibfitnesshub.com/sitemap.xml` immediately after domain cutover.
   - Inspect and request indexing for `/` (Bangla), `/en` (English), `/coaching`, and all launch articles.

---

## 5. Newsletter System (Welcome Email + Client-Owned Subscriber List)

To satisfy **"Signup box on the website and blogs, with a welcome email and a subscriber list owned by the Client"**:

- **Endpoint:** `POST /api/newsletter` (Edge-compatible Route Handler).
- **Flow:**
  1. Validates `{ email, locale, sourcePath, turnstileToken }` using **Zod**.
  2. Verifies **Cloudflare Turnstile** token server-side (`siteverify`) to block bots without annoying CAPTCHAs.
  3. Adds the subscriber to a **Client-Owned Resend Audience** (account created under Tehzib’s email/ownership, with one-click CSV export and unsubscribe management) tagged with `locale` (`bn` / `en`) and `sourcePath`.
  4. Immediately triggers an **Automated Welcome Email** via Resend (`from: Tehzib Fitness Hub <hello@tehzibfitnesshub.com>`):
     - **Bangla Welcome Email** (for Bangla signups): Warm welcome from Tehzib, links to the top 3 starter guides (belly fat, home food diet chart, dumbbell starter plan), and direct WhatsApp coaching link.
     - **English Welcome Email** (for `/en` signups): Natural English welcome, starter guides, and WhatsApp link.
- **Email Deliverability:** Configure SPF, DKIM, and DMARC records on Cloudflare DNS for `tehzibfitnesshub.com`.

---

## 6. Technical SEO, On-Page SEO & AEO (Answer Engine Optimization)

1. **`src/app/sitemap.ts`:** Dynamic XML sitemap combining all static Bangla/English pages + all published Sanity articles with `lastModified` and `alternates.languages` (`bn`, `en`).
2. **`src/app/robots.ts`:** Allows full crawling of public routes, disallows `/studio` and `/api/*`, references `sitemap.xml`.
3. **Structured Data (JSON-LD):**
   - `Person` schema for Tehzib Rahman (`hasCredential`: ISSA Health Coach, NESTA Fitness Nutrition Coach; `alumniOf` / coursework: CU Boulder, CUHK, Stanford; `sameAs`: Facebook page).
   - `ProfessionalService` schema (Online Fitness & Nutrition Coaching serving BD, UK, US, CA, AU).
   - `FAQPage` schema on Home, Coaching, and Contact pages.
   - `Article` + `BreadcrumbList` schema on every article (including `author`, `datePublished`, `dateModified`, `inLanguage`, and optional `reviewedBy` doctor).
4. **AEO (Answer Engine Optimization):**
   - Every article opens with a concise 3-line **Short Answer** block formatted for Featured Snippets and AI Overviews.
   - Dedicated `public/llms.txt` (or dynamic `/llms.txt` route) giving AI assistants structured summaries of Tehzib’s coaching, credentials, privacy policy, and key Bangla/English guides.
5. **Dynamic OpenGraph Share Cards (`opengraph-image.tsx`):** Branded forest-green & terracotta cards for crisp Facebook link previews.

---

## 7. Performance (Mobile PageSpeed 90+ Target) & Cloudflare Deployment

- **Adapter:** `@opennextjs/cloudflare` deploying to **Cloudflare Workers** (with static assets served from Cloudflare Edge).
- **Staging vs Production:**
  - `main` stays on Cloudflare Pages (`tehzib-fitness-hub.pages.dev`) while Tehzib reviews the frontend.
  - `feat/backend` deploys to a staging Worker (`tehzib-fitness-hub-staging.*.workers.dev`) for full QA of Sanity Studio, Meta Pixel, GA4, Welcome Email, and PageSpeed 90+ audit.
  - After client approval, merge `feat/backend` → `main` and cut over custom domain `tehzibfitnesshub.com` with Full (Strict) TLS, HTTP/3, Brotli, and Security Headers (`CSP`, `X-Frame-Options`, `Referrer-Policy`).
- **Environment Variables:**
  - `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_API_READ_TOKEN`, `SANITY_REVALIDATE_SECRET`
  - `NEXT_PUBLIC_GA_MEASUREMENT_ID`
  - `NEXT_PUBLIC_META_PIXEL_ID`
  - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`
  - `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`
  - `RESEND_API_KEY`, `RESEND_AUDIENCE_ID`, `RESEND_FROM_EMAIL`
  - `NEXT_PUBLIC_SITE_URL`

---

## 8. Handover, Training & Launch QA Checklist

- [ ] Sanity Admin Panel: verify Tehzib can edit navbar, hero, programs, FAQs, articles, and footer without a developer, and changes reflect live via `/api/revalidate`.
- [ ] WhatsApp Lead Source: test clicking Hero, Mentorship, Consultancy, Article, and Mobile Sticky Bar buttons — confirm each prefilled message clearly identifies the source page.
- [ ] Tracking QA: verify GA4 Realtime events, Meta Pixel Helper / Test Events (`PageView`, `Contact`, `Lead`, `CompleteRegistration`), and Google Search Console sitemap status.
- [ ] Newsletter QA: submit real test email → confirm Turnstile passes, contact appears in Tehzib’s Resend Audience, and Welcome Email lands in Primary Inbox.
- [ ] Speed QA: run Google PageSpeed Insights on Mobile for `/` and `/articles/[slug]` → confirm score **90+**.
- [ ] Deliver concise **Sanity Admin User Guide** + conduct 1-on-1 handover training session.
