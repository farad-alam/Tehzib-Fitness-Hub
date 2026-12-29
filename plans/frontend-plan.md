# Frontend Implementation Plan — Tehzib’s Fitness

**Tech Stack:** Next.js (App Router, TypeScript), Tailwind CSS v4, `next/font/google`, Lucide React  
**Design Direction:** Calm, warm, trustworthy editorial coaching & publication aesthetic — directly inspired by the forest green (`#1F4D3A`), warm linen (`#F7F6F2`), and terracotta (`#D9792B`) palette & spacious layout of the approved HTML reference, intentionally contrasting against dark/hyper-masculine gym websites.  
**Goal of Phase 1 (Frontend):** Complete, interactive, client-approval-ready bilingual website (`/` Bangla + `/en` English) using structured typed mock data that mirrors the future Sanity CMS schema 1:1.

---

## 1. Visual Design System & Brand Tokens

### 1.1 Color Palette (Derived from Design Reference)
| Token | Hex | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#F7F6F2` | Page background (warm organic linen) |
| `--bg-surface` | `#FFFFFF` | Cards, header, accordion surfaces, article containers |
| `--brand-forest` | `#1F4D3A` | Primary headings, primary WhatsApp CTAs, hero/dark section surfaces |
| `--brand-forest-dark` | `#163828` | Footer background, primary button hover, deep SVG accents |
| `--brand-forest-mid` | `#2C6650` | Elevated cards inside dark green sections |
| `--brand-sage` | `#E6EEE9` | Credential pills, subtle badges, icon containers |
| `--brand-sage-mid` | `#D6E6DC` | Category tags, soft card art backgrounds |
| `--accent-terracotta` | `#D9792B` | Eyebrow labels, Mentorship highlight border, key callout accents |
| `--accent-terracotta-dark` | `#B85F1B` | Hover state for terracotta interactive elements |
| `--accent-peach` | `#FBE9DA` | Newsletter banner, "Popular" badge background, warm emphasis boxes |
| `--border-stone` | `#E4E2DA` | Subtle 1px card and section dividers |
| `--ink-primary` | `#1B1F1C` | Primary body text & card headings |
| `--ink-secondary` | `#3E4541` | Paragraphs, descriptions, FAQ answers |
| `--ink-muted` | `#5B625D` | Metadata, reading time, breadcrumbs, secondary labels |

### 1.2 Typography Pairing (Bilingual Editorial System)
Selected specifically to optimize Bangla legibility alongside warm, trustworthy English editorial headings:
- **Bangla Display / Headings (`--font-bn-display`):** `Noto Serif Bengali` (Weights `600`, `700`) — calm editorial authority for Bangla headlines and article titles.
- **Bangla Body / UI (`--font-bn-sans`):** `Hind Siliguri` (Weights `400`, `500`, `600`, `700`) — industry-leading Bangla screen readability at `17px–19px` with generous `1.75–1.85` line height.
- **English Display / Headings (`--font-en-display`):** `Fraunces` (Optical size, Weights `600`, `700`) — soft, human editorial serif that pairs naturally with `#1F4D3A` and `#F7F6F2`.
- **English Body / UI (`--font-en-sans`):** `Plus Jakarta Sans` (Weights `400`, `500`, `600`, `700`, `800`) — crisp, modern geometric legibility for English copy, numbers, and navigation.

### 1.3 Layout & Spacing Rules
- **Container Max Width:** `1200px` (`max-w-[1200px]`), horizontal padding `20px` on mobile, `32px` on desktop.
- **Article Reading Column:** Optimal `68ch` (`max-w-[740px]`) paired with a `320px` sticky desktop sidebar.
- **Border Radii:** `16px–20px` for cards, `24px` for hero/CTA panels, `9999px` (pill) for buttons and topic filters.
- **Touch Targets:** Minimum `44px–48px` height on all interactive buttons, links, accordion headers, and filter pills.
- **No Anti-Trust Patterns:** Zero fake countdown timers, zero popups on load, zero before/after client photos, zero exaggerated kilo-loss promises.

---

## 2. Information Architecture & Route Map

Separate URL namespaces for Bangla (default) and English (`/en`) with full `hreflang` alternates and instant toggle switching between matching routes:

| Bangla Route | English Route | Purpose |
| --- | --- | --- |
| `/` | `/en` | 10-section persuasion home page |
| `/coaching` | `/en/coaching` | Deep-dive on Mentorship (priority) & Consultancy, 5-step process, 2-part payment transparency, privacy & FAQ |
| `/reviews` | `/en/reviews` | All 9 client text reviews in full (name + occupation, no photos), CTA banner after every 3 reviews |
| `/about` | `/en/about` | Tehzib's story (athlete coach -> everyday strength coach), NESTA/Stanford/ISSA credentials, university coursework, writing philosophy |
| `/articles` | `/en/articles` | Real-time search + 4 core topic filters + responsive article card grid |
| `/articles/[slug]` | `/en/articles/[slug]` | Editorial reader: 3-line Short Answer box, jumpable Table of Contents, food/exercise tables, Key Takeaway box, citations, doctor-review badge, author card, contextual WhatsApp CTA, Share buttons, sticky sidebar, 3 related articles |
| `/contact` | `/en/contact` | Direct WhatsApp, Messenger, email, expected reply times, quick FAQ |
| `/privacy` | `/en/privacy` | Privacy policy (explicitly detailing female client photo policy & data safety) |
| `/terms` | `/en/terms` | Terms of service & advance payment / refund rules |
| `/health-disclaimer` | `/en/health-disclaimer` | Coaching vs. medical treatment disclaimer |

---

## 3. Navigation & Persistent Conversion Elements

### 3.1 Top Header (Sticky, Clean, Uncluttered)
- **Left:** Custom brand mark (minimalist strength icon inside `#1F4D3A` rounded square) + **Tehzib’s Fitness** wordmark.
- **Center/Right Nav Links (exact per strategy):**
  - Bangla: `কোচিং` · `রিভিউ` · `কোচ সম্পর্কে` · `আর্টিকেল`
  - English: `Coaching` · `Reviews` · `About` · `Articles`
- **Language Toggle:** Crisp pill switcher (`EN` / `বাংলা`) routing directly to the counterpart URL without geo-forcing.
- **Primary Header CTA:** Solid forest green `#1F4D3A` pill button (`হোয়াটসঅ্যাপ` / `WhatsApp`) with WhatsApp icon.
- **Mobile Drawer:** Smooth slide-down mobile menu including Contact & Legal links.

### 3.2 Mobile Sticky Bottom Bar (`md:hidden`)
- Fixed to bottom with safe-area padding (`pb-[env(safe-area-inset-bottom)]`), subtle top border & blur backdrop:
  - Left button (primary `#1F4D3A`): **হোয়াটসঅ্যাপ** / **WhatsApp**
  - Right button (clean bordered white `#FFFFFF` with `#1F4D3A` text): **মেসেঞ্জার** / **Messenger**

---

## 4. Home Page — 10-Section Persuasion Blueprint

Every section mirrors the psychological sequence in `Tehzib's Fitness website plan.md`:

1. **Hero Section (`#top`)**
   - Eyebrow badge, warm serif headline, clear everyday-people value prop, dual chat CTAs (WhatsApp primary + Messenger secondary), micro-reassurance (`আগে কথা বলুন, তারপর সিদ্ধান্ত নিন।`), and bright daylight editorial coach portrait card.
2. **Proof Strip & Lead Doctor Review (First 2 Screens)**
   - 4-column high-trust stat bar (`৮০০+ ক্লায়েন্ট`, `NESTA সার্টিফায়েড`, `১.১৫ লাখ+ ফলোয়ার`, `৫+ দেশে ক্লায়েন্ট`).
   - Immediately paired with Mohammad Masumul Haque's (Doctor, Researcher) quote card so proof + social validation land above/at the first fold.
3. **“Is This You?” Empathy Section**
   - 5 relatable pain points styled with gentle check/dot indicators (never aggressive red X's), compassionate closing line, and contextual CTA (`আমার সমস্যাটা জানাতে চাই`).
4. **His Method (4 Pillars)**
   - 2x2 / 4-column calm cards with bespoke minimal icons (`Fits real life`, `Less tiring`, `Normal food`, `You learn why`).
5. **Client Reviews (3 Highlighted + Interactive Slider)**
   - Top 3 exact reviews displayed prominently (Umme Mariam, Mohammad Asiful Mowla, Asifa Haque — text only, zero photos), interactive carousel for remaining 6 reviews, plus `সব রিভিউ পড়ুন →` link.
6. **Coaching Programs (2 Clear Choices)**
   - **Mentorship** placed first & highlighted with `2px solid #D9792B` border + `#FBE9DA` badge (`সবচেয়ে জনপ্রিয়` / `Recommended`), 3/6 month scope, full support breakdown, dedicated WhatsApp CTA.
   - **Consultancy** beside it with crisp neutral border, one-time custom plan scope, dedicated WhatsApp CTA.
   - Honest capacity bar underneath: `প্রতি মাসে ৪–৫ জন নতুন মেন্টরশিপ ক্লায়েন্ট নেওয়া হয়।` + transparent note on two-part payment.
7. **How It Works (5 Clear Steps)**
   - Clean horizontal/vertical numbered stepper removing fear of messaging first (`মেসেজ দিন` -> `সময় ঠিক করুন` -> `তথ্য দিন` -> `কোচের সাথে বসুন` -> `বাকি পেমেন্ট দিয়ে শুরু করুন`).
8. **About Tehzib Rahman**
   - Split editorial layout: warm coach portrait + authentic bio + 3 visual credential cards (NESTA, Stanford, ISSA in progress) + `কোচ সম্পর্কে আরও জানুন →`.
9. **FAQ Accordion (6 Pre-Chat Doubts)**
   - Accessible `<button aria-expanded>` accordion answering cost/2-part payment, female privacy/no photos, home vs gym, diabetes/pain medical disclaimer, abroad clients, and realistic results.
10. **Latest 3 Articles + Newsletter + Final CTA Banner**
    - 3 newest articles with warm pastel topic headers (inspired by the HTML reference), email updates card (`#FBE9DA`), and deep forest green (`#1F4D3A`) closing CTA panel (`আজ শুধু একটা মেসেজ দিন`).

---

## 5. Component & Folder Architecture (Frontend)

```text
src/
├── app/
│   ├── layout.tsx                  # Root fonts, metadata, global styles
│   ├── globals.css                 # Design tokens & editorial typography utilities
│   ├── (bn)/                       # Bangla route group (lang="bn")
│   │   ├── layout.tsx              # Header(bn), Footer(bn), MobileChatBar(bn)
│   │   ├── page.tsx                # Home (10 sections)
│   │   ├── coaching/page.tsx
│   │   ├── reviews/page.tsx
│   │   ├── about/page.tsx
│   │   ├── articles/page.tsx
│   │   ├── articles/[slug]/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── privacy/page.tsx
│   │   ├── terms/page.tsx
│   │   └── health-disclaimer/page.tsx
│   └── en/                         # English route group (lang="en")
│       ├── layout.tsx              # Header(en), Footer(en), MobileChatBar(en)
│       ├── page.tsx
│       ├── coaching/page.tsx
│       ├── reviews/page.tsx
│       ├── about/page.tsx
│       ├── articles/page.tsx
│       ├── articles/[slug]/page.tsx
│       ├── contact/page.tsx
│       ├── privacy/page.tsx
│       ├── terms/page.tsx
│       └── health-disclaimer/page.tsx
├── components/
│   ├── layout/                     # Header, Footer, MobileChatBar, LanguageSwitch
│   ├── sections/                   # Hero, ProofStrip, EmpathySection, MethodSection,
│   │                               # ReviewsSection, ProgramsSection, HowItWorks,
│   │                               # AboutPreview, FaqAccordion, LatestArticles,
│   │                               # NewsletterBox, FinalCta
│   ├── articles/                   # ArticleCard, ArticlesBrowser, ArticleReader,
│   │                               # TableOfContents, ShareButtons, RelatedArticles
│   └── ui/                         # ChatButton, Badge, SectionHeading, CredentialCard
├── data/                           # Typed mock datasets mirroring future Sanity schemas
│   ├── site-config.ts              # Contacts, WhatsApp/Messenger builders, navigation
│   ├── home-copy.ts                # Bangla & natural English page copy
│   ├── reviews.ts                  # All 9 client reviews
│   ├── articles.ts                 # Full structured articles across 4 topics
│   └── legal.ts                    # Privacy, Terms/Refund, Health Disclaimer copy
└── lib/
    ├── chat-links.ts               # Prefilled WhatsApp & Messenger URL generator + UTM tags
    └── i18n.ts                     # Route mapping & hreflang metadata helper
```

---

## 6. Client-Approval Polish Checklist (Phase 1 Deliverable)

- [ ] Bespoke warm editorial images generated and integrated (no harsh grey placeholder boxes).
- [ ] All 10 home page sections in exact persuasion order with approved Bangla copy and natural English diaspora copy.
- [ ] Every WhatsApp button opens with the exact context-specific prefilled Bangla/English template.
- [ ] Working interactive elements: FAQ accordion, Reviews slider, Articles live search + 4-topic filter, Article ToC jump links, Copy Link toast, Newsletter feedback state, Language switcher, Mobile drawer, Mobile sticky bottom bar.
- [ ] Full responsive verification across mobile (`375px`), tablet (`768px`), and desktop (`1280px+`).
- [ ] Clean TypeScript + production `next build` with zero errors.
