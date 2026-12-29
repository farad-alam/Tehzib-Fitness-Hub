import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileChatBar } from "@/components/layout/MobileChatBar";

export const metadata: Metadata = {
  title: {
    default: "Tehzib Rahman | Online Fitness & Nutrition Coach",
    template: "%s | Tehzib’s Fitness",
  },
  description:
    "Strength training and nutrition coaching for everyday people — busy professionals, parents, and stay-at-home mothers across Bangladesh, UK, USA, Canada, and Australia.",
};

export default function EnglishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div lang="en" className="locale-en flex min-h-screen flex-col">
      <Header locale="en" />
      <main className="flex-1">{children}</main>
      <Footer locale="en" />
      <MobileChatBar locale="en" />
    </div>
  );
}
