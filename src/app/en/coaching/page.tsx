import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { CoachingPageView } from "@/components/pages/CoachingPageView";

export const metadata: Metadata = {
  title: "Online Personal Trainer & Coaching Programs",
  description:
    "1-on-1 Online Mentorship and Consultancy for everyday people — custom workout & family meal plans across Bangladesh, UK, USA, Canada, and Australia.",
  alternates: buildLanguageAlternates("/coaching"),
};

export default function EnglishCoachingPage() {
  return <CoachingPageView locale="en" />;
}
