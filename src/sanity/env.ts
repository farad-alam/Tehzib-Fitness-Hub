export const sanityApiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-05-01";

export const sanityDataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const sanityProjectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

export const sanityReadToken = process.env.SANITY_API_READ_TOKEN || "";

export const isSanityConfigured = Boolean(
  sanityProjectId && /^[a-z0-9-]+$/.test(sanityProjectId)
);
