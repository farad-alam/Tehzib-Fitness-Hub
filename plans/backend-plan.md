# Backend & CMS Implementation Plan — Tehzib’s Fitness

**Tech Stack:** Next.js (App Router Route Handlers & Server Components), Sanity CMS v3 (Embedded Studio + GROQ + On-Demand ISR), Cloudflare (Workers via `@opennextjs/cloudflare` or Cloudflare Pages, Turnstile, Web Analytics, KV/D1 optional), Resend / Buttondown (Newsletter Delivery).  
**Goal of Phase 2 (Backend):** Replace the Phase 1 static mock data layer cleanly with Sanity CMS without touching UI components, add spam-proof newsletter & contact/analytics endpoints, enforce technical SEO (`sitemap`, `robots`, JSON-LD, `hreflang`), and deploy globally on Cloudflare's edge network for sub-second loading in Bangladesh, UK, USA, Canada, and Australia.

---

## 1. High-Level System Architecture

```mermaid
flowchart LR
    Coach["Tehzib / Moderator"] --> Studio["Sanity Studio (/studio)"]
    Studio --> Sanity["Sanity Content Lake"]
    Sanity -- "GROQ + CDN" --> NextApp["Next.js App on Cloudflare Edge"]
    Sanity -- "Webhook (HMAC verified)" --> Revalidate["/api/revalidate (On-Demand ISR)"]
    Visitor["Visitor (BD / UK / US / CA / AU)"] --> Cloudflare["Cloudflare Edge (DNS, WAF, Cache)"]
    Cloudflare --> NextApp
    NextApp -- "Prefilled CTA + Click Event" --> Analytics["/api/track & CF Analytics / GA4"]
    NextApp -- "Turnstile Verified" --> Newsletter["/api/newsletter -> Resend / Audience DB"]
    Visitor --> Chat["WhatsApp & Facebook Messenger"]
```

---

## 2. Sanity CMS Content Architecture

### 2.1 Document Schemas (`sanity/schemas/`)

1. **`siteSettings` (Singleton)**
   - `whatsappNumber` (string — E.164 format, e.g., `8801XXXXXXXXX`)
   - `messengerUsername` (string — Facebook page username/ID)
   - `email` (string)
   - `facebookUrl` (url)
   - `mentorshipSlotsTextBn` / `mentorshipSlotsTextEn` (string — e.g., `"প্রতি মাসে ৪–৫ জন নতুন মেন্টরশিপ ক্লায়েন্ট নেওয়া হয়।"` — toggleable boolean `showCapacityNote` so Tehzib can turn it off instantly if capacity changes)
   - `stats` (object: `clientsCoached`, `facebookFollowers`, `countriesList`)
   - `replyTimeTextBn` / `replyTimeTextEn`
   - `chatTemplates` (object: `heroBn`, `heroEn`, `mentorshipBn`, `mentorshipEn`, `consultancyBn`, `consultancyEn`, `articleBn`, `articleEn`)

2. **`article` (Primary SEO Engine)**
   - `title` (string, required)
   - `slug` (slug, unique per language)
   - `language` (`'bn' | 'en'`)
   - `translationOf` (reference to counterpart `article` for automatic `hreflang` linking!)
   - `topic` (reference to `topic` — one of the 4 core topics)
   - `excerpt` (text, 140–180 chars)
   - `shortAnswer` (text — **required**, rendered in the top 3-line summary box per SEO rules)
   - `coverImage` (Sanity image with `alt` text & hotspot)
   - `readingTimeMinutes` (number — auto-calculable fallback)
   - `publishedAt` / `updatedAt` (datetime)
   - `featured` (boolean)
   - `author` (reference to `author` — Tehzib Rahman)
   - `medicalReviewer` (optional object: `name`, `credentials`, `reviewedAt` — supports the "Doctor check needed" requirement in the content plan!)
   - `body` (Portable Text with custom blocks):
     - Standard headings (`h2`, `h3` -> auto-generates Table of Contents with deterministic anchor IDs)
     - `keyTakeawayBox` ("মূল কথা" callout block)
     - `dataTable` (structured rows/columns for Bangladeshi food protein charts & workout routines)
     - `inlineCta` (optional mid-article coaching prompt)
     - `imageWithCaption` (lazy-loaded WebP via Sanity CDN)
   - `sources` (array of `{ title, publisher, url }`)
   - `seo` (object: `metaTitle`, `metaDescription`, `focusKeyword`, `ogImage`, `noIndex`)

3. **`topic` (4 Core Topics)**
   - `titleBn`, `titleEn`, `slug`, `descriptionBn`, `descriptionEn`, `accentColorToken`, `order`

4. **`review` (Social Proof — Text Only, Zero Photos)**
   - `clientName` (string, required)
   - `occupation` (string, required — e.g. `housewife`, `Doctor, Researcher`)
   - `quote` (text, required — preserved verbatim)
   - `language` (`'bn' | 'en'`)
   - `programType` (`'mentorship' | 'consultancy' | 'general'`)
   - `isHeroProofReview` (boolean — pins Mohammad Masumul Haque under Proof Strip)
   - `isFeaturedOnHome` (boolean — pins top 3)
   - `order` (number)

5. **`program` (Mentorship & Consultancy)**
   - `key` (`'mentorship' | 'consultancy'`)
   - `isHighlighted` (boolean)
   - `badgeBn` / `badgeEn`
   - `titleBn` / `titleEn`
   - `forWhomBn` / `forWhomEn`
   - `durationBn` / `durationEn`
   - `featuresBn[]` / `featuresEn[]`
   - `ctaLabelBn` / `ctaLabelEn`
   - `order` (number)

6. **`faqItem`**
   - `questionBn`, `questionEn`, `answerBn`, `answerEn`, `showOnHome` (boolean), `showOnCoaching` (boolean), `showOnContact` (boolean), `order`

7. **`credential` (Certificates & Education)**
   - `title`, `issuer`, `status` (`'completed' | 'in_progress'`), `year`, `certificateImage` (Sanity image), `descriptionBn`, `descriptionEn`, `order`

8. **`legalPage`**
   - `slug` (`'privacy' | 'terms' | 'health-disclaimer'`), `titleBn`, `titleEn`, `lastUpdated`, `bodyBn` (Portable Text), `bodyEn` (Portable Text)

---

## 3. Data Fetching & Caching Strategy (Zero-Friction Swap)

The Phase 1 frontend reads from clean async repository functions (`src/lib/data/*`). In Phase 2, those functions swap from mock data to Sanity GROQ queries with zero UI refactoring:

- **Sanity Client (`src/sanity/client.ts`):** Uses `next-sanity` with `useCdn: true` for published reads and `fetch` cache tags (`tags: ['articles', 'home', 'reviews', 'settings']`).
- **On-Demand Revalidation (`src/app/api/revalidate/route.ts`):**
  - Receives Sanity GROQ-powered webhook on document publish/update/delete.
  - Verifies HMAC signature (`SANITY_REVALIDATE_SECRET`) using Web Crypto API (Cloudflare Workers compatible).
  - Calls `revalidateTag()` for the affected document type and specific article slug (`article:${slug}`), giving instant updates with static-level edge speed.
- **Draft Preview Mode (`src/app/api/draft/route.ts`):**
  - Allows Tehzib to preview draft Bangla/English articles securely from Sanity Studio before publishing.

---

## 4. API Routes & Business Logic (Edge-Compatible)

All Route Handlers will run cleanly on Cloudflare Workers (Web Standard APIs only — no Node-only native modules):

### 4.1 Newsletter Subscription (`POST /api/newsletter`)
- **Input:** `{ email: string, locale: 'bn' | 'en', turnstileToken: string, sourcePath: string }`
- **Protection:**
  1. Strict Zod validation + disposable email guard.
  2. Cloudflare Turnstile server-side verification (`https://challenges.cloudflare.com/turnstile/v0/siteverify`).
  3. Cloudflare Rate Limiting rule (e.g., max 5 requests / 10 min per IP).
- **Storage / Delivery:** Adds contact to **Resend Audiences** (or **MailerLite / Buttondown** — free tier supports early growth and one-click broadcast when a new article publishes) tagged with `locale: bn | en`.
- **Optional Automation:** Sanity webhook triggers a draft broadcast email in Resend/MailerLite when a new article is published (approved by Tehzib before sending so there is never spam).

### 4.2 Conversion & CTA Click Attribution (`POST /api/track`)
Directly supports the plan's **"What to measure after launch"** KPIs:
- Tracks every WhatsApp & Messenger button click by:
  - `page` (`/`, `/coaching`, `/articles/pet-komano`, etc.)
  - `buttonId` (`hero_wa`, `hero_msg`, `empathy_wa`, `mentorship_wa`, `consultancy_wa`, `article_inline_wa`, `mobile_bar_wa`, `final_cta_wa`)
  - `locale` (`bn` | `en`)
  - `channel` (`whatsapp` | `messenger`)
- Uses `navigator.sendBeacon()` on click (zero navigation delay) to:
  1. Fire GA4 custom event (`chat_cta_click`) AND/OR
  2. Record lightweight aggregated counts in **Cloudflare Analytics Engine** (or Cloudflare D1 `cta_events` table) for a simple private dashboard showing exact clicks per page and button!
- Appends a clean invisible/natural source tag or readable prefix in the prefilled WhatsApp message (`ওয়েবসাইট থেকে লিখছি`) so the moderator can easily tag website leads in WhatsApp Business labels.

### 4.3 Dynamic Article Search
- **Phase 2A (0–200 articles):** Fetch lightweight article index (`title`, `slug`, `excerpt`, `topic`, `keywords`, `readingTime`) cached at edge; instant zero-latency client filtering supporting both Bangla script and Banglish keywords (e.g., `ojon komanor upay`).
- **Phase 2B (200+ articles):** Dedicated `GET /api/articles/search?q=...&topic=...&lang=...` powered by Sanity GROQ `match` scoring with edge cache headers (`s-maxage=60, stale-while-revalidate=300`).

---

## 5. Technical SEO & Internationalization Engine

1. **Hreflang & Canonical Alternates:** Every page outputs `<link rel="alternate" hreflang="bn" ... />`, `<link rel="alternate" hreflang="en" ... />`, and `x-default` pointing to `/` (Bangla primary).
2. **Dynamic `sitemap.ts`:** Auto-generates XML sitemap for all static Bangla & English routes + all Sanity published articles with `lastModified` and `alternates.languages`.
3. **Dynamic `robots.ts`:** Allows full indexing, disallows `/studio` and `/api/*`, references `https://tehzibfitnesshub.com/sitemap.xml`.
4. **Structured Data (JSON-LD):**
   - Home / About: `Person` + `HealthAndBeautyBusiness` / `ProfessionalService` schema (credentials, social profiles, service areas: BD, UK, US, CA, AU).
   - Home / Coaching / Contact: `FAQPage` schema for rich search snippets.
   - Article Pages: `Article` + `BreadcrumbList` schema with `author`, optional `reviewedBy` (Doctor), `datePublished`, `dateModified`, and `inLanguage`.
5. **Dynamic OpenGraph Images (`opengraph-image.tsx`):** Auto-generates crisp Bangla/English branded share cards for Facebook (critical because Tehzib shares every new article to 115k+ Facebook followers!).

---

## 6. Cloudflare Deployment & Infrastructure Plan

- **Hosting Adapter:** `@opennextjs/cloudflare` deploying Next.js App Router to **Cloudflare Workers** with static assets served via Cloudflare Assets CDN.
- **DNS & SSL:** Custom domain (`tehzibfitnesshub.com` or chosen domain) managed on Cloudflare DNS with Full (Strict) TLS, HTTP/3, Brotli compression, and Early Hints enabled.
- **Image Optimization:** Sanity Image CDN (`cdn.sanity.io` with `auto=format`, WebP/AVIF, responsive `srcSet`) + Cloudflare Polish/Cache for local static assets.
- **Security & Spam Protection:**
  - Cloudflare WAF managed rules + rate limiting on `/api/*`.
  - Cloudflare Turnstile on newsletter form.
  - Strict Security Headers (`Content-Security-Policy`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`).
- **Environment Variables (Cloudflare Secrets + `.env.local`):**
  - `NEXT_PUBLIC_SANITY_PROJECT_ID`
  - `NEXT_PUBLIC_SANITY_DATASET`
  - `SANITY_API_READ_TOKEN`
  - `SANITY_REVALIDATE_SECRET`
  - `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
  - `TURNSTILE_SECRET_KEY`
  - `RESEND_API_KEY`
  - `RESEND_AUDIENCE_ID`
  - `NEXT_PUBLIC_GA_MEASUREMENT_ID`
  - `NEXT_PUBLIC_SITE_URL`

---

## 7. Backend Implementation Sequence (After Client Approves Frontend)

1. **Week 1 — Sanity Setup & Content Modeling:** Initialize Sanity project, deploy `/studio`, define all 8 schemas, import the initial Bangla/English copy, 9 reviews, and first batch of articles.
2. **Week 1–2 — Data Layer Integration:** Connect `src/lib/data/*` to Sanity GROQ queries, implement Portable Text renderer (tables, takeaway boxes, ToC extraction), wire `/api/revalidate` and draft preview.
3. **Week 2 — APIs, Tracking & SEO:** Build `/api/newsletter` (Turnstile + Resend), `/api/track` (CTA attribution + GA4), dynamic `sitemap.ts`, JSON-LD schemas, and Facebook OpenGraph card generator.
4. **Week 3 — Cloudflare Production Deployment & QA:** Configure `@opennextjs/cloudflare`, bind secrets & custom domain, verify Core Web Vitals (LCP < 1.8s on 4G Bangladesh mobile), test Messenger prefill behavior on iOS/Android, verify Google Search Console & Facebook Sharing Debugger.
