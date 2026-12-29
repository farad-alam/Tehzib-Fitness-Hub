import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileChatBar } from "@/components/layout/MobileChatBar";

export default function BanglaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div lang="bn" className="locale-bn flex min-h-screen flex-col">
      <Header locale="bn" />
      <main className="flex-1">{children}</main>
      <Footer locale="bn" />
      <MobileChatBar locale="bn" />
    </div>
  );
}
