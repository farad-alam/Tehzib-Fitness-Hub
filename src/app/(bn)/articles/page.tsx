import type { Metadata } from "next";
import { buildLanguageAlternates } from "@/lib/i18n";
import { ArticlesHubView } from "@/components/pages/ArticlesHubView";

export const metadata: Metadata = {
  title: "আর্টিকেল — ওজন, ঘরের ব্যায়াম, খাবার ও স্বাস্থ্য",
  description:
    "পেটের মেদ কমানোর উপায়, বাড়ির খাবারের ডায়েট চার্ট, দেশি খাবারে প্রোটিন ও ঘরে বসে ডাম্বেল ব্যায়ামের গাইড।",
  alternates: buildLanguageAlternates("/articles"),
};

export default function BanglaArticlesPage() {
  return <ArticlesHubView locale="bn" />;
}
