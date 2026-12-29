import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="locale-bn flex min-h-screen flex-col">
      <Header locale="bn" />
      <main className="mx-auto flex max-w-[680px] flex-1 flex-col items-center justify-center px-5 py-20 text-center">
        <span className="rounded-full bg-[#FBE9DA] px-4 py-1.5 text-[13px] font-bold text-[#9A4C10]">
          404
        </span>
        <h1 className="font-display mt-4 text-[32px] font-bold text-[#1F4D3A] sm:text-[40px]">
          পেজটি খুঁজে পাওয়া যায়নি
        </h1>
        <p className="mt-3 text-[16px] text-[#5B625D]">
          আপনি যে লিংকটি খুঁজছেন তা হয়তো পরিবর্তন হয়েছে বা আর নেই। নিচে থেকে হোম
          পেজ বা আর্টিকেলে ফিরে যেতে পারেন।
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center rounded-full bg-[#1F4D3A] px-6 text-[15px] font-bold text-white hover:bg-[#163828]"
          >
            হোম পেজে ফিরুন
          </Link>
          <Link
            href="/en"
            className="inline-flex min-h-[46px] items-center rounded-full border-2 border-[#1F4D3A] bg-white px-6 text-[15px] font-bold text-[#1F4D3A] hover:bg-[#E6EEE9]"
          >
            Go to English Home
          </Link>
        </div>
      </main>
      <Footer locale="bn" />
    </div>
  );
}
