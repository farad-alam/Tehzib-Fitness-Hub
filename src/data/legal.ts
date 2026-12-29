import type { Locale } from "@/lib/i18n";

export interface LegalDocument {
  title: string;
  updatedAt: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export const legalContent: Record<
  Locale,
  {
    privacy: LegalDocument;
    terms: LegalDocument;
    healthDisclaimer: LegalDocument;
  }
> = {
  bn: {
    privacy: {
      title: "প্রাইভেসি পলিসি",
      updatedAt: "ডিসেম্বর ২০২৬",
      intro:
        "তেহজীব’স ফিটনেস-এ আপনার ব্যক্তিগত তথ্য ও গোপনীয়তা আমাদের কাছে সর্বোচ্চ গুরুত্বপূর্ণ। কোচিং চলাকালে বা ওয়েবসাইট ব্যবহারের সময় আমরা কীভাবে তথ্য সুরক্ষিত রাখি তা নিচে স্পষ্টভাবে তুলে ধরা হলো।",
      sections: [
        {
          heading: "১. ক্লায়েন্টদের ছবি সংক্রান্ত নীতিমালা",
          paragraphs: [
            "নারী ক্লায়েন্টদের কাছ থেকে কখনোই শরীরের ছবি নেওয়া হয় না। এ ছাড়া কোনো ক্লায়েন্টেরই ছবি আমরা ওয়েবসাইট, ফেসবুক বা অন্য কোথাও প্রকাশ করি না। আপনার প্ল্যান তৈরি ও অগ্রগতি যাচাইয়ের জন্য কেবল সাধারণ শরীরের মাপ ও আপনার দেওয়া তথ্য ব্যবহার করা হয়।",
          ],
        },
        {
          heading: "২. আমরা কী ধরনের তথ্য সংগ্রহ করি",
          paragraphs: [
            "কোচিং শুরু করার আগে আপনার বয়স, উচ্চতা, ওজন, দৈনন্দিন রুটিন, খাদ্যাভ্যাস এবং পূর্বের কোনো স্বাস্থ্যগত সমস্যার তথ্য কেবল আপনার ব্যক্তিগত প্ল্যান তৈরি করার উদ্দেশ্যে সংগ্রহ করা হয়।",
            "নিউজলেটারে সাবস্ক্রাইব করলে কেবল আপনার ইমেইল ঠিকানা সংরক্ষণ করা হয়, যা নতুন আর্টিকেল জানানোর বাইরে অন্য কোনো কাজে ব্যবহার বা তৃতীয় পক্ষের কাছে বিক্রি করা হয় না।",
          ],
        },
        {
          heading: "৩. তথ্যের সুরক্ষা ও অপসারণ",
          paragraphs: [
            "আপনার সমস্ত তথ্য কেবল কোচিং টিমের সীমিত তত্ত্বাবধানে সুরক্ষিত থাকে। আপনি যেকোনো সময় ইমেইল বা হোয়াটসঅ্যাপের মাধ্যমে আপনার তথ্য মুছে ফেলার অনুরোধ করতে পারবেন।",
          ],
        },
      ],
    },
    terms: {
      title: "শর্তাবলি ও রিফান্ড নীতিমালা",
      updatedAt: "ডিসেম্বর ২০২৬",
      intro:
        "অনলাইন কোচিং প্রোগ্রামে যুক্ত হওয়ার আগে পেমেন্ট প্রক্রিয়া, সময় বুকিং এবং রিফান্ডের নিয়মগুলো পরিষ্কারভাবে জেনে নিন।",
      sections: [
        {
          heading: "১. পেমেন্ট ও বুকিং নিয়ম",
          paragraphs: [
            "মেন্টরশিপ ও কনসালটেন্সি প্রোগ্রামের ফি দুই ভাগে পরিশোধ করা যায়: প্রথমে অগ্রিম পেমেন্ট করে আপনার কনসাল্টেশন ও অনবোর্ডিং স্লট নিশ্চিত করা হয়, এবং কোচের সাথে আলোচনার পর বাকি অংশ পরিশোধ করে প্ল্যান শুরু হয়।",
          ],
        },
        {
          heading: "২. রিফান্ড নীতিমালা (খসড়া — ক্লায়েন্ট অনুমোদনের অপেক্ষায়)",
          paragraphs: [
            "কনসাল্টেশন সেশন ও ব্যক্তিগত প্ল্যান তৈরির কাজ শুরু হওয়ার পূর্বে যৌক্তিক কারণে স্লট বাতিল করলে অগ্রিম পেমেন্টের রিফান্ড বা সময় পরিবর্তনের বিষয়ে সরাসরি কোচিং টিমের সাথে আলোচনা করা যাবে। ব্যক্তিগত প্ল্যান সরবরাহ করার পর ফি অফেরতযোগ্য। (চূড়ান্ত নীতিমালা লঞ্চের আগে তেহজীব রহমান কর্তৃক অনুমোদিত হবে।)",
          ],
        },
        {
          heading: "৩. মেধাস্বত্ব ও ব্যক্তিগত ব্যবহার",
          paragraphs: [
            "আপনার জন্য তৈরি এক্সারসাইজ ও মিল প্ল্যান কেবল আপনার ব্যক্তিগত ব্যবহারের জন্য। অন্য কারও শরীর বা স্বাস্থ্যের সাথে এটি মানানসই নাও হতে পারে, তাই প্ল্যানটি অন্যের সাথে শেয়ার না করার অনুরোধ থাকল।",
          ],
        },
      ],
    },
    healthDisclaimer: {
      title: "স্বাস্থ্য সতর্কতা (Health Disclaimer)",
      updatedAt: "ডিসেম্বর ২০২৬",
      intro:
        "এই ওয়েবসাইটের সমস্ত আর্টিকেল এবং অনলাইন কোচিং সেবা কেবল সাধারণ ফিটনেস, স্ট্রেংথ ট্রেইনিং ও পুষ্টি সচেতনতার উদ্দেশ্যে প্রদান করা হয়।",
      sections: [
        {
          heading: "১. কোচিং চিকিৎসার বিকল্প নয়",
          paragraphs: [
            "তেহজীব রহমান একজন সার্টিফায়েড ফিটনেস নিউট্রিশন ও স্ট্রেংথ কোচ, নিবন্ধিত চিকিৎসক (ডাক্তার) নন। আমাদের কোচিং বা আর্টিকেলের কোনো তথ্য রোগ নির্ণয়, চিকিৎসা বা ওষুধ পরিবর্তনের বিকল্প হিসেবে গ্রহণ করবেন না।",
          ],
        },
        {
          heading: "২. চিকিৎসকের পরামর্শ নিন",
          paragraphs: [
            "আপনার যদি ডায়াবেটিস, উচ্চ রক্তচাপ, হৃদরোগ, গর্ভাবস্থা, সিজারিয়ান অপারেশন-পরবর্তী অবস্থা, অথবা দীর্ঘমেয়াদি কোমর বা হাঁটুর ব্যথা থাকে, তবে নতুন কোনো এক্সারসাইজ বা ডায়েট শুরু করার আগে অবশ্যই আপনার চিকিৎসকের অনুমোদন নিন এবং কোচিংয়ের শুরুতেই আমাদের জানান।",
          ],
        },
        {
          heading: "৩. ফলাফল ব্যক্তিভেদে ভিন্ন",
          paragraphs: [
            "শারীরিক অগ্রগতি প্রতিটি মানুষের বয়স, ঘুম, স্বাস্থ্যগত অবস্থা ও নিয়মিত অনুশীলনের ওপর নির্ভর করে। তাই আমরা নির্দিষ্ট সময়ে নির্দিষ্ট পরিমাণ ওজন কমানোর কোনো অবাস্তব প্রতিশ্রুতি দিই না।",
          ],
        },
      ],
    },
  },
  en: {
    privacy: {
      title: "Privacy Policy",
      updatedAt: "December 2026",
      intro:
        "Your privacy and personal dignity come first at Tehzib’s Fitness. This page explains clearly what information we collect and what we never collect.",
      sections: [
        {
          heading: "1. Strict No-Photo Policy",
          paragraphs: [
            "We never request body photos from female clients, and we never publish client transformation photos on our website or social media. Body measurements and routine details are all we need to build and adjust your program.",
          ],
        },
        {
          heading: "2. Information Used for Coaching & Updates",
          paragraphs: [
            "During onboarding, we collect age, measurements, daily routine, food preferences, and relevant health notes strictly to create your customized workout and meal plan.",
            "If you join our email list, your email is used only to notify you when new articles are published and is never sold or shared with third parties.",
          ],
        },
        {
          heading: "3. Data Removal Requests",
          paragraphs: [
            "You may request deletion of your coaching records or email subscription at any time by contacting us via email or WhatsApp.",
          ],
        },
      ],
    },
    terms: {
      title: "Terms & Refund Policy",
      updatedAt: "December 2026",
      intro:
        "Clear terms around booking, two-part payment, and program guidelines before you start coaching.",
      sections: [
        {
          heading: "1. Two-Part Payment & Booking",
          paragraphs: [
            "Coaching fees are paid in two stages: an initial advance payment reserves your consultation slot, and the remaining balance is completed after your onboarding conversation before your custom program begins.",
          ],
        },
        {
          heading: "2. Refund Guidelines (Draft — Pending Final Client Approval)",
          paragraphs: [
            "If you need to reschedule or cancel before your consultation and custom program design begin, please reach out directly to arrange a reschedule or review refund eligibility. Once a personalized workout and meal plan has been created and delivered, fees are non-refundable.",
          ],
        },
        {
          heading: "3. Personal Use Only",
          paragraphs: [
            "Every plan is designed specifically for one individual’s health, goals, and equipment and should not be redistributed or followed by others without guidance.",
          ],
        },
      ],
    },
    healthDisclaimer: {
      title: "Health Disclaimer",
      updatedAt: "December 2026",
      intro:
        "All articles and online coaching services on Tehzib’s Fitness are provided for general fitness, strength training, and nutrition education only.",
      sections: [
        {
          heading: "1. Coaching Is Not Medical Treatment",
          paragraphs: [
            "Tehzib Rahman is a certified fitness nutrition and strength coach, not a licensed physician. Nothing on this site or inside coaching programs should be taken as medical diagnosis, treatment, or advice to stop prescribed medication.",
          ],
        },
        {
          heading: "2. Consult Your Physician",
          paragraphs: [
            "If you have diabetes, hypertension, heart conditions, are pregnant or postnatal (including post-C-section), or experience chronic joint or back pain, please consult your doctor before starting any exercise or nutrition program and disclose all conditions upfront.",
          ],
        },
        {
          heading: "3. Individual Results Vary",
          paragraphs: [
            "Progress depends on starting point, health context, consistency, and sleep. We never promise guaranteed kilo loss within fixed timelines.",
          ],
        },
      ],
    },
  },
};
