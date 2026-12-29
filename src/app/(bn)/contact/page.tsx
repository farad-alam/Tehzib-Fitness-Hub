import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { ContactPageView } from "@/components/pages/ContactPageView";

export const metadata: Metadata = {
  title: "যোগাযোগ — হোয়াটসঅ্যাপ ও মেসেঞ্জার",
  description:
    "কোচিং প্রোগ্রাম, ফি বা যেকোনো প্রশ্নে হোয়াটসঅ্যাপ, ফেসবুক মেসেঞ্জার বা ইমেইলে যোগাযোগ করুন।",
  alternates: buildLanguageAlternates("/contact"),
};

export default function BanglaContactPage() {
  return <ContactPageView locale="bn" />;
}
