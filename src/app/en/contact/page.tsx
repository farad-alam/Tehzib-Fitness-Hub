import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { ContactPageView } from "@/components/pages/ContactPageView";

export const metadata: Metadata = {
  title: "Contact — WhatsApp & Messenger",
  description:
    "Reach Tehzib’s Fitness directly via WhatsApp, Facebook Messenger, or email.",
  alternates: buildLanguageAlternates("/contact"),
};

export default function EnglishContactPage() {
  return <ContactPageView locale="en" />;
}
