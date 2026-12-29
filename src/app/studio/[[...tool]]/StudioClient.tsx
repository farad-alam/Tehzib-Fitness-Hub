"use client";

import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export default function StudioClient() {
  if (!isSanityConfigured) {
    return (
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-16">
        <div className="rounded-3xl border border-[#E4E2DA] bg-white p-8 shadow-sm">
          <span className="inline-block rounded-full bg-[#FBE9DA] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#9A4C10]">
            Sanity Studio Setup Required
          </span>
          <h1 className="mt-4 text-2xl font-bold text-[#1F4D3A]">
            Connect your Sanity project to unlock /studio
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#3E4541]">
            All 14 full-control Sanity schemas (from Navbar to Footer) are ready.
            Add your Sanity keys to <code className="rounded bg-[#F7F6F2] px-1.5 py-0.5 font-mono text-sm">.env.local</code>{" "}
            (or Cloudflare Secrets) and restart the server:
          </p>
          <pre className="mt-4 overflow-x-auto rounded-2xl bg-[#163828] p-4 text-xs text-[#E6EEE9]">
{`NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=your_read_token
SANITY_API_WRITE_TOKEN=your_write_token
SANITY_REVALIDATE_SECRET=any_strong_random_secret`}
          </pre>
          <p className="mt-4 text-sm text-[#5B625D]">
            Then run <code className="rounded bg-[#F7F6F2] px-1.5 py-0.5 font-mono">pnpm run sanity:seed</code> to
            auto-populate all Bangla &amp; English copy, reviews, articles, and credentials into Sanity in one command.
          </p>
        </div>
      </div>
    );
  }

  return <NextStudio config={config} />;
}
