import { createClient, type QueryParams } from "next-sanity";
import {
  isSanityConfigured,
  sanityApiVersion,
  sanityDataset,
  sanityProjectId,
  sanityReadToken,
} from "@/sanity/env";

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId: sanityProjectId,
      dataset: sanityDataset,
      apiVersion: sanityApiVersion,
      useCdn: true,
      perspective: "published",
    })
  : null;

export const previewSanityClient =
  isSanityConfigured && sanityReadToken
    ? createClient({
        projectId: sanityProjectId,
        dataset: sanityDataset,
        apiVersion: sanityApiVersion,
        useCdn: false,
        token: sanityReadToken,
        perspective: "previewDrafts",
      })
    : sanityClient;

export async function sanityFetch<T>({
  query,
  params = {},
  tags = [],
  preview = false,
}: {
  query: string;
  params?: QueryParams;
  tags?: string[];
  preview?: boolean;
}): Promise<T | null> {
  const activeClient = preview ? previewSanityClient : sanityClient;
  if (!activeClient) {
    return null;
  }

  try {
    return await activeClient.fetch<T>(query, params, {
      next: {
        revalidate: preview ? 0 : 3600,
        tags,
      },
    });
  } catch (error) {
    console.warn("[sanityFetch] Falling back to local data:", error);
    return null;
  }
}
