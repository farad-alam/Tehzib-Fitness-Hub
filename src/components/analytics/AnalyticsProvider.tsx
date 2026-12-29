import { GoogleAnalytics } from "@next/third-parties/google";
import { MetaPixel } from "./MetaPixel";

interface AnalyticsProviderProps {
  gaMeasurementId?: string;
  metaPixelId?: string;
}

export function AnalyticsProvider({
  gaMeasurementId,
  metaPixelId,
}: AnalyticsProviderProps) {
  const gaId = gaMeasurementId || process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
  const pixelId = metaPixelId || process.env.NEXT_PUBLIC_META_PIXEL_ID || "";

  return (
    <>
      {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      {pixelId ? <MetaPixel pixelId={pixelId} /> : null}
    </>
  );
}
