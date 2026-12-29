import createImageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { isSanityConfigured, sanityDataset, sanityProjectId } from "@/sanity/env";

const builder = isSanityConfigured
  ? createImageUrlBuilder({
      projectId: sanityProjectId,
      dataset: sanityDataset,
    })
  : null;

export function urlForImage(source: SanityImageSource | null | undefined): string | null {
  if (!source || !builder) return null;
  try {
    return builder.image(source).auto("format").quality(88).url();
  } catch {
    return null;
  }
}
