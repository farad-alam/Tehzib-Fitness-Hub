import type { Metadata } from "next";
import {
  Fraunces,
  Hind_Siliguri,
  Noto_Serif_Bengali,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { AnalyticsProvider } from "@/components/analytics/AnalyticsProvider";
import { getSiteSettings } from "@/lib/data/cms";
import { SITE_URL } from "@/lib/i18n";
import "./globals.css";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["600", "700"],
  variable: "--font-noto-serif-bn",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: "তেহজীব রহমান | অনলাইন ফিটনেস কোচ (Online Fitness Coach)",
      template: "%s | Tehzib Fitness Hub",
    },
    description:
      "Online fitness coach ও personal trainer, Bangladesh। ঘরে বা জিমে, আপনার জীবনের সাথে মানানসই এক্সারসাইজ ও খাবারের প্ল্যান। ৮০০+ মানুষকে অনলাইনে কোচিং। হোয়াটসঅ্যাপে কথা বলুন।",
    verification: settings.googleSiteVerification
      ? { google: settings.googleSiteVerification }
      : undefined,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  return (
    <html
      lang="bn"
      className={`${hindSiliguri.variable} ${notoSerifBengali.variable} ${plusJakartaSans.variable} ${fraunces.variable}`}
    >
      <body className="min-h-screen bg-[#F7F6F2] text-[#1B1F1C] antialiased">
        {children}
        <AnalyticsProvider
          gaMeasurementId={settings.gaMeasurementId}
          metaPixelId={settings.metaPixelId}
        />
      </body>
    </html>
  );
}
