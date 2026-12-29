# Tehzib Fitness Hub

Bilingual (Bangla `/` & English `/en`) online fitness and nutrition coaching website for **Tehzib Rahman** (`tehzibfitnesshub.com`).

## Tech Stack
- **Frontend:** Next.js 15 (App Router, TypeScript), Tailwind CSS v4, `next/font/google`, Lucide React
- **CMS (Phase 2):** Sanity CMS v3
- **Hosting:** Cloudflare Pages / Cloudflare Workers

## Local Development

```bash
pnpm install
pnpm dev
```

## Production Build (Static Export for Cloudflare Pages)

```bash
pnpm run build
```

Outputs static files to `out/`.
