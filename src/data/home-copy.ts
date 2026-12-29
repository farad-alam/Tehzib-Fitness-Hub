import type { Locale } from "@/lib/i18n";

export interface ProgramItem {
  key: "mentorship" | "consultancy";
  highlighted: boolean;
  badge?: string;
  title: string;
  subtitle: string;
  forWhomLabel: string;
  forWhom: string;
  durationLabel: string;
  duration: string;
  includedLabel: string;
  included: string[];
  ctaLabel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CredentialItem {
  title: string;
  issuer: string;
  status: string;
  detail: string;
  badgeCode: string;
}

export interface CourseworkItem {
  university: string;
  course: string;
}

export interface LocaleHomeCopy {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    text: string;
    primaryCta: string;
    secondaryCta: string;
    reassurance: string;
    photoCaptionTitle: string;
    photoCaptionSub: string;
    photoBadge: string;
  };
  proof: {
    stats: { value: string; label: string }[];
    reviewLabel: string;
  };
  empathy: {
    eyebrow: string;
    heading: string;
    points: string[];
    closing: string;
    cta: string;
  };
  method: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: {
      icon: "clock" | "battery" | "utensils" | "book";
      title: string;
      copy: string;
    }[];
  };
  reviews: {
    eyebrow: string;
    heading: string;
    subheading: string;
    moreLabel: string;
    allLink: string;
    privacyNote: string;
  };
  programs: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: ProgramItem[];
    capacityNote: string;
    pricingTransparency: string;
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    subheading: string;
    steps: { number: string; title: string; desc: string }[];
  };
  about: {
    eyebrow: string;
    heading: string;
    subheading: string;
    body: string;
    linkLabel: string;
    certificationsHeading: string;
    certifications: CredentialItem[];
    courseworkHeading: string;
    coursework: CourseworkItem[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: FaqItem[];
  };
  articles: {
    eyebrow: string;
    heading: string;
    subheading: string;
    viewAll: string;
  };
  newsletter: {
    heading: string;
    subheading: string;
    placeholder: string;
    button: string;
    success: string;
    privacy: string;
  };
  finalCta: {
    heading: string;
    text: string;
    primaryCta: string;
    secondaryCta: string;
  };
}

export const homeCopy: Record<Locale, LocaleHomeCopy> = {
  bn: {
    meta: {
      title: "তেহজীব রহমান | অনলাইন ফিটনেস কোচ (Online Fitness Coach)",
      description:
        "Online fitness coach ও personal trainer, Bangladesh। ঘরে বা জিমে, আপনার জীবনের সাথে মানানসই এক্সারসাইজ ও খাবারের প্ল্যান। ৮০০+ মানুষকে অনলাইনে কোচিং। হোয়াটসঅ্যাপে কথা বলুন।",
    },
    hero: {
      eyebrow: "তেহজীব রহমান · হেলথ ও স্ট্রেংথ ট্রেইনিং কোচ",
      headline: "স্ট্রেংথ ট্রেইনিং, সাধারণ মানুষের জন্য",
      text: "অ্যাথলেট বা বডিবিল্ডার হতে হবে না। আপনার শরীর, সময় আর দৈনন্দিন জীবন বুঝে তৈরি হবে আপনার এক্সারসাইজ ও খাবারের প্ল্যান। ঘরে, হোম জিমে বা জিমে, যেখানে আপনার সুবিধা।",
      primaryCta: "হোয়াটসঅ্যাপে কথা বলুন",
      secondaryCta: "মেসেঞ্জারে লিখুন",
      reassurance: "আগে কথা বলুন, তারপর সিদ্ধান্ত নিন।",
      photoBadge: "ISSA ও NESTA সার্টিফায়েড",
      photoCaptionTitle: "তেহজীব রহমান",
      photoCaptionSub: "হেলথ কোচ · বিশেষ ফোকাস: স্ট্রেংথ ট্রেইনিং",
    },
    proof: {
      stats: [
        { value: "৮০০+", label: "মানুষকে অনলাইনে কোচিং" },
        { value: "ISSA ও NESTA", label: "সার্টিফায়েড হেলথ ও নিউট্রিশন কোচ" },
        { value: "১ লাখ ১৫ হাজার+", label: "ফেসবুকে ফলোয়ার" },
        { value: "৫+ দেশ", label: "দেশে ও বিদেশে ক্লায়েন্ট" },
      ],
      reviewLabel: "ক্লায়েন্টের কথা",
    },
    empathy: {
      eyebrow: "আপনি একা নন",
      heading: "এই কথাগুলো কি আপনার?",
      points: [
        "বারবার শুরু করেন, কিন্তু লেগে থাকতে পারেন না।",
        "এক্সারসাইজের পর এত ব্যথা হয় যে পরদিন নড়তে কষ্ট হয়।",
        "সারাদিন দুর্বল লাগে। কাজ বা বাচ্চাদের জন্য শক্তি থাকে না।",
        "ডায়েট করে ওজন কমে, কিছুদিন পর আবার ফিরে আসে।",
        "সবাই বলে “ওজন কমান”। কিন্তু কীভাবে, সেটা কেউ বুঝিয়ে বলে না।",
      ],
      closing:
        "এটা আপনার ইচ্ছাশক্তির অভাব নয়। অনেক সময় সমস্যাটা থাকে প্ল্যানে।",
      cta: "আমার সমস্যাটা জানাতে চাই",
    },
    method: {
      eyebrow: "কোচিং পদ্ধতি",
      heading: "এমন প্ল্যান, যেটায় লেগে থাকা যায়",
      subheading:
        "কোনো কপি-পেস্ট শিট নয় — আপনার জীবনযাত্রা ও সামর্থ্য বুঝে শুরু থেকে তৈরি।",
      items: [
        {
          icon: "clock",
          title: "বাস্তব জীবনের সাথে মানানসই",
          copy: "সপ্তাহে ৩–৪ দিন এক্সারসাইজ। চাকরি, সংসার আর বাচ্চা সামলেও করা যায়।",
        },
        {
          icon: "battery",
          title: "ক্লান্তিহীন ও নিরাপদ রুটিন",
          copy: "পর্যাপ্ত বিশ্রাম রেখে সাজানো রুটিন, যাতে ব্যথা আর ক্লান্তিতে মাঝপথে থামতে না হয়।",
        },
        {
          icon: "utensils",
          title: "ঘরের সাধারণ খাবার",
          copy: "ভাত একেবারে বাদ নয়। কতটুকু আর কীভাবে খাবেন, সেটা ঠিক করা হয়।",
        },
        {
          icon: "book",
          title: "কারণটাও বুঝে শেখা",
          copy: "কোন এক্সারসাইজ কেন করছেন, সেটাও বুঝিয়ে দেওয়া হয়।",
        },
      ],
    },
    reviews: {
      eyebrow: "ক্লায়েন্ট অভিজ্ঞতা",
      heading: "যাঁরা কোচের সাথে কাজ করেছেন",
      subheading:
        "প্রকৃত ক্লায়েন্টদের নিজস্ব ভাষায় অভিজ্ঞতা — প্রাইভেসির স্বার্থে কোনো ছবি প্রকাশ করা হয় না।",
      moreLabel: "আরও ক্লায়েন্টের অভিজ্ঞতা",
      allLink: "সব রিভিউ পড়ুন",
      privacyNote: "ক্লায়েন্টদের প্রাইভেসি রক্ষায় আমরা কোনো ছবি ব্যবহার করি না।",
    },
    programs: {
      eyebrow: "অনলাইন প্রোগ্রাম",
      heading: "আপনার জন্য কোনটা?",
      subheading:
        "দুটি পরিষ্কার বিকল্প — আপনার প্রয়োজন অনুযায়ী যেকোনো একটি বেছে নিতে পারেন।",
      items: [
        {
          key: "mentorship",
          highlighted: true,
          badge: "সবচেয়ে জনপ্রিয়",
          title: "মেন্টরশিপ",
          subtitle: "স্ট্যান্ডার্ড / প্রিমিয়াম",
          forWhomLabel: "কার জন্য",
          forWhom: "যাঁরা পুরো পথে একজন কোচকে পাশে চান",
          durationLabel: "সময়কাল",
          duration: "৩ বা ৬ মাস",
          includedLabel: "যা যা থাকছে",
          included: [
            "কাস্টমাইজড এক্সারসাইজ ও মিল প্ল্যান",
            "নিয়মিত চেক-ইন ও অগ্রগতি পর্যবেক্ষণ",
            "ভিডিও দেখে এক্সারসাইজের ফর্ম চেক",
            "সরাসরি হোয়াটসঅ্যাপ সাপোর্ট",
          ],
          ctaLabel: "মেন্টরশিপ নিয়ে জানতে চাই",
        },
        {
          key: "consultancy",
          highlighted: false,
          title: "কনসালটেন্সি",
          subtitle: "এককালীন কাস্টম প্ল্যান",
          forWhomLabel: "কার জন্য",
          forWhom: "যাঁরা প্ল্যান পেলে নিজেই চালিয়ে যেতে পারবেন",
          durationLabel: "সময়কাল",
          duration: "একবার",
          includedLabel: "যা যা থাকছে",
          included: [
            "আপনার শরীর ও রুটিন অনুযায়ী কাস্টমাইজড এক্সারসাইজ প্রোগ্রাম",
            "ঘরের খাবারে সাজানো মিল প্ল্যান",
            "প্রয়োজনীয় সাপ্লিমেন্ট গাইড",
          ],
          ctaLabel: "কনসালটেন্সি নিয়ে জানতে চাই",
        },
      ],
      capacityNote: "প্রতি মাসে ৪–৫ জন নতুন মেন্টরশিপ ক্লায়েন্ট নেওয়া হয়।",
      pricingTransparency:
        "খরচ প্রোগ্রাম আর সময়ের ওপর নির্ভর করে। মেসেজ দিলেই আপনার জন্য কোনটা মানানসই ও খরচের ধারণা স্পষ্টভাবে জানিয়ে দেওয়া হবে। পেমেন্ট দুই ভাগে দেওয়া যায়।",
    },
    howItWorks: {
      eyebrow: "সহজ প্রক্রিয়া",
      heading: "শুরু করা সহজ",
      subheading:
        "মেসেজ দিলে ঠিক কী হবে — শুরু থেকে শেষ পর্যন্ত পরিষ্কার ৫টি ধাপ।",
      steps: [
        {
          number: "০১",
          title: "মেসেজ দিন।",
          desc: "আপনার সমস্যা আর লক্ষ্যটা বলুন।",
        },
        {
          number: "০২",
          title: "সময় ঠিক করুন।",
          desc: "অগ্রিম পেমেন্ট করে আপনার সময় বুক করুন।",
        },
        {
          number: "০৩",
          title: "তথ্য দিন।",
          desc: "আপনার স্বাস্থ্য, খাবার আর রুটিনের কথা জানান।",
        },
        {
          number: "০৪",
          title: "কোচের সাথে বসুন।",
          desc: "আপনার কথা শুনে কোচ নিজে প্ল্যান তৈরি করবেন।",
        },
        {
          number: "০৫",
          title: "বাকি পেমেন্ট দিয়ে শুরু করুন।",
          desc: "মেন্টরশিপ হলে নিয়মিত চেক-ইন চলবে।",
        },
      ],
    },
    about: {
      eyebrow: "কোচ পরিচিতি",
      heading: "আমি তেহজীব রহমান",
      subheading: "আমি একজন হেলথ কোচ — স্ট্রেংথ ট্রেইনিং আমার বিশেষ ফোকাস।",
      body: "আমি সাধারণ মানুষের জন্য স্ট্রেংথ ট্রেইনিং নিয়ে কাজ করি — অ্যাথলেট বা বডিবিল্ডারদের জন্য নয়। আমার ক্লায়েন্টরা ঘরে, হোম জিমে এবং সাধারণ জিমে এক্সারসাইজ করেন — অনেকেই মা, ঘরে ডাম্বেল দিয়ে ট্রেনিং করেন। প্রতিটি প্রোগ্রাম আমি একজন মানুষের জন্য শুরু থেকে তৈরি করি। স্বাস্থ্য ও ফিটনেস নিয়ে লিখতেও আমি ভালোবাসি। আল্লাহর রহমতে এ পর্যন্ত ৮০০+ মানুষকে সরাসরি অনলাইনে কোচিং করিয়েছি এবং লেখার মাধ্যমে হাজারো মানুষকে সাহায্য করেছি।",
      linkLabel: "কোচ সম্পর্কে আরও জানুন",
      certificationsHeading: "প্রফেশনাল সার্টিফিকেশন",
      certifications: [
        {
          title: "Health Coach (ISSA)",
          issuer: "International Sports Sciences Association",
          status: "সার্টিফায়েড",
          detail: "হেলথ কোচিং, জীবনযাত্রা পরিবর্তন ও টেকসই ফিটনেস গাইডেন্স",
          badgeCode: "ISSA",
        },
        {
          title: "Fitness Nutrition Coach (NESTA)",
          issuer: "National Exercise & Sports Trainers Association",
          status: "সার্টিফায়েড",
          detail: "বিজ্ঞানসম্মত নিউট্রিশন ও দৈনন্দিন খাদ্যাভ্যাস কোচিং",
          badgeCode: "NESTA",
        },
      ],
      courseworkHeading: "বিশ্ববিদ্যালয় কোর্সওয়ার্ক (অনলাইন)",
      coursework: [
        {
          university: "University of Colorado Boulder",
          course: "Science of Exercise",
        },
        {
          university: "The Chinese University of Hong Kong",
          course: "Sports Related Musculo-Skeletal Anatomy",
        },
        {
          university: "Stanford University",
          course: "Stanford Introduction to Food & Health",
        },
      ],
    },
    faq: {
      eyebrow: "সাধারণ প্রশ্ন",
      heading: "মেসেজ করার আগে যা জানতে চাইতে পারেন",
      subheading:
        "খরচ, প্রাইভেসি, ঘরের ব্যায়াম আর স্বাস্থ্য সংক্রান্ত সব প্রশ্নের সোজাসাপ্টা উত্তর।",
      items: [
        {
          question: "খরচ কত?",
          answer:
            "প্রোগ্রাম আর সময়ের ওপর নির্ভর করে। মেসেজ দিলে আপনার জন্য কোনটা ঠিক আর কত খরচ, সব জানিয়ে দেওয়া হবে। পেমেন্ট দুই ভাগে দেওয়া যায়।",
        },
        {
          question: "আমার ছবি দিতে হবে?",
          answer:
            "নারী ক্লায়েন্টদের কাছ থেকে ছবি নেওয়া হয় না। আমরা কোনো ক্লায়েন্টের ছবি প্রকাশ করি না। প্ল্যানের জন্য শরীরের মাপ নেওয়া হয়।",
        },
        {
          question: "জিমে যেতে হবে?",
          answer:
            "না। ঘরেও করা যায়। আপনার কাছে কী আছে, সেটা দেখেই প্ল্যান হয়।",
        },
        {
          question: "আমার ডায়াবেটিস বা ব্যথা আছে। পারব?",
          answer:
            "শুরুতেই জানান। আগে আপনার ডাক্তারের পরামর্শ নিন। কোচিং চিকিৎসার বিকল্প নয়।",
        },
        {
          question: "আমি দেশের বাইরে থাকি।",
          answer: "সমস্যা নেই। পুরো কোচিং অনলাইনে, বাংলা বা ইংরেজিতে।",
        },
        {
          question: "কত দিনে ফল পাব?",
          answer:
            "একেকজনের একেক রকম। শুরু, নিয়মিত থাকা আর স্বাস্থ্যের ওপর নির্ভর করে। তাই নির্দিষ্ট কেজির প্রতিশ্রুতি দেওয়া হয় না।",
        },
      ],
    },
    articles: {
      eyebrow: "সাম্প্রতিক লেখা",
      heading: "পড়ে জানুন, তারপর সিদ্ধান্ত নিন",
      subheading:
        "ওজন, ঘরের ব্যায়াম, দেশি খাবার আর দৈনন্দিন স্বাস্থ্য নিয়ে বাস্তব গাইড।",
      viewAll: "সব আর্টিকেল পড়ুন",
    },
    newsletter: {
      heading: "নতুন আর্টিকেল সরাসরি ইমেইলে পান",
      subheading: "নতুন লেখা প্রকাশ হলেই একটি ইমেইল পাবেন। কোনো স্প্যাম নয়।",
      placeholder: "আপনার ইমেইল ঠিকানা",
      button: "সাবস্ক্রাইব করুন",
      success: "ধন্যবাদ! নতুন আর্টিকেল প্রকাশ হলে আপনাকে ইমেইলে জানানো হবে।",
      privacy: "যেকোনো সময় আনসাবস্ক্রাইব করতে পারবেন।",
    },
    finalCta: {
      heading: "আজ শুধু একটা মেসেজ দিন",
      text: "কোথা থেকে শুরু করবেন বুঝতে না পারলে, সেটাই লিখুন।",
      primaryCta: "হোয়াটসঅ্যাপে কথা বলুন",
      secondaryCta: "মেসেঞ্জারে লিখুন",
    },
  },
  en: {
    meta: {
      title: "Tehzib Rahman | Online Health & Strength Training Coach",
      description:
        "Health Coach with special focus in strength training for everyday people — busy professionals, parents, and stay-at-home mothers across BD, UK, USA, Canada, and Australia.",
    },
    hero: {
      eyebrow: "Tehzib Rahman · Health Coach & Strength Specialist",
      headline:
        "Strength training for everyday people, not athletes or bodybuilders.",
      text: "A customized exercise and meal plan built around your body, schedule, and family meals — whether you train at home with a pair of dumbbells, in a home gym, or in a regular gym.",
      primaryCta: "Chat on WhatsApp",
      secondaryCta: "Message on Messenger",
      reassurance: "Have a conversation first — decide only when it feels right.",
      photoBadge: "ISSA & NESTA Certified",
      photoCaptionTitle: "Tehzib Rahman",
      photoCaptionSub: "Health Coach · Special focus in strength training",
    },
    proof: {
      stats: [
        { value: "800+", label: "Clients coached online" },
        { value: "ISSA & NESTA", label: "Certified Health & Nutrition Coach" },
        { value: "115,000+", label: "Facebook readers" },
        { value: "5+ Countries", label: "BD · UK · USA · CA · AU" },
      ],
      reviewLabel: "Client note",
    },
    empathy: {
      eyebrow: "Does this sound familiar?",
      heading: "Why most plans fall apart in week two",
      points: [
        "You keep starting over, but life gets busy and it’s impossible to stay consistent.",
        "Workouts leave you so sore the next day that everyday tasks feel exhausting.",
        "Your energy dips all day — leaving little left for work, kids, or family.",
        "Strict diets drop weight briefly, only for it to come right back once you eat normally.",
        "Everyone tells you to “lose weight”, yet nobody explains how to actually do it sustainably.",
      ],
      closing:
        "It isn’t a lack of willpower. Most of the time, the plan wasn’t built for real life.",
      cta: "Tell me what you’re facing",
    },
    method: {
      eyebrow: "The Coaching Method",
      heading: "A plan you can actually stick with",
      subheading:
        "Zero copy-paste PDFs — every program is written from scratch for your real week.",
      items: [
        {
          icon: "clock",
          title: "Fits real life",
          copy: "3–4 focused sessions a week designed around office hours, parenting, and household routines.",
        },
        {
          icon: "battery",
          title: "Less tiring, more sustainable",
          copy: "Smart progression and real recovery so soreness and burnout never force you to quit.",
        },
        {
          icon: "utensils",
          title: "Normal family food",
          copy: "No banning rice or cooking separate diet meals — we adjust portions and protein using food you already eat.",
        },
        {
          icon: "book",
          title: "You learn the “why”",
          copy: "Every movement and meal adjustment is explained clearly so you build lifelong confidence.",
        },
      ],
    },
    reviews: {
      eyebrow: "Client Stories",
      heading: "People who have trained with Tehzib",
      subheading:
        "Unedited words from real clients — kept text-only to respect everyone’s privacy.",
      moreLabel: "More client experiences",
      allLink: "Read all reviews",
      privacyNote: "We never publish client photos to protect privacy.",
    },
    programs: {
      eyebrow: "Online Coaching",
      heading: "Two clear ways to work together",
      subheading:
        "No confusing tiers — pick ongoing guidance or a standalone custom roadmap.",
      items: [
        {
          key: "mentorship",
          highlighted: true,
          badge: "Most Popular",
          title: "1-on-1 Mentorship",
          subtitle: "Standard / Premium",
          forWhomLabel: "Best for",
          forWhom:
            "People who want a coach guiding and adjusting every step of the way",
          durationLabel: "Duration",
          duration: "3 or 6 months",
          includedLabel: "What’s included",
          included: [
            "Fully customized workout & family-friendly meal plan",
            "Regular check-ins and ongoing plan adjustments",
            "Exercise form review so you train safely",
            "Direct WhatsApp support with your coach",
          ],
          ctaLabel: "Ask about Mentorship",
        },
        {
          key: "consultancy",
          highlighted: false,
          title: "Consultancy",
          subtitle: "One-time custom blueprint",
          forWhomLabel: "Best for",
          forWhom:
            "Self-starters who can execute independently once given the right plan",
          durationLabel: "Duration",
          duration: "One-time",
          includedLabel: "What’s included",
          included: [
            "Custom workout program built for your body and equipment",
            "Personalized meal plan using everyday home food",
            "Practical supplement guide (only what’s needed)",
          ],
          ctaLabel: "Ask about Consultancy",
        },
      ],
      capacityNote: "Only 4–5 new Mentorship clients are accepted each month.",
      pricingTransparency:
        "Fees depend on the program and duration. Send a message and you’ll receive clear program details and pricing upfront — payment can be split into two parts.",
    },
    howItWorks: {
      eyebrow: "Simple Onboarding",
      heading: "What happens when you message",
      subheading:
        "Five clear steps so there are zero surprises before you begin.",
      steps: [
        {
          number: "01",
          title: "Send a message.",
          desc: "Share your goal, age, and where you plan to train.",
        },
        {
          number: "02",
          title: "Book your slot.",
          desc: "Confirm your onboarding slot with the initial advance payment.",
        },
        {
          number: "03",
          title: "Share your details.",
          desc: "Tell us about your health history, daily meals, and schedule.",
        },
        {
          number: "04",
          title: "Meet your coach.",
          desc: "Tehzib reviews everything with you and builds your plan from scratch.",
        },
        {
          number: "05",
          title: "Complete payment & start.",
          desc: "Begin training — with regular check-ins and form feedback for Mentorship.",
        },
      ],
    },
    about: {
      eyebrow: "Meet Your Coach",
      heading: "Hi, I’m Tehzib Rahman",
      subheading:
        "I am a Health Coach with special focus in strength training.",
      body: "I specialize in strength training for everyday people — not athletes or bodybuilders. My clients train at home, in home gyms and in regular gyms — many are stay-at-home mothers training with dumbbells. Every program I write is built from scratch for one person. I also love to write about health and fitness. I’ve personally coached over 800+ people online and helped thousands through my writing by the grace of Allah.",
      linkLabel: "Read Tehzib’s full story",
      certificationsHeading: "Professional Certifications",
      certifications: [
        {
          title: "Health Coach (ISSA)",
          issuer: "International Sports Sciences Association",
          status: "Certified",
          detail:
            "Holistic health coaching, behavior change, and sustainable strength habits",
          badgeCode: "ISSA",
        },
        {
          title: "Fitness Nutrition Coach (NESTA)",
          issuer: "National Exercise & Sports Trainers Association",
          status: "Certified",
          detail:
            "Evidence-based nutrition planning for sustainable everyday eating",
          badgeCode: "NESTA",
        },
      ],
      courseworkHeading: "University Coursework (Online)",
      coursework: [
        {
          university: "University of Colorado Boulder",
          course: "Science of Exercise",
        },
        {
          university: "The Chinese University of Hong Kong",
          course: "Sports Related Musculo-Skeletal Anatomy",
        },
        {
          university: "Stanford University",
          course: "Stanford Introduction to Food & Health",
        },
      ],
    },
    faq: {
      eyebrow: "Common Questions",
      heading: "Everything you might wonder before messaging",
      subheading:
        "Straight answers on pricing, privacy, home equipment, and health conditions.",
      items: [
        {
          question: "How much does coaching cost?",
          answer:
            "It depends on the program and duration. Send a quick message and we’ll share which option fits you best along with the exact fee. Payment is accepted in two parts.",
        },
        {
          question: "Do I have to send body photos?",
          answer:
            "No photos are ever requested from female clients, and we never publish any client photos anywhere. We rely on simple body measurements to build and adjust your plan.",
        },
        {
          question: "Do I need a gym membership?",
          answer:
            "Not at all. Many clients train right at home with just a pair of dumbbells or minimal gear. Your plan is built around whatever you have.",
        },
        {
          question: "I have diabetes, PCOS, or joint pain. Can I still join?",
          answer:
            "Please share any medical conditions upfront and check with your doctor first. Coaching supports your lifestyle and strength, and is never a replacement for medical care.",
        },
        {
          question: "I live outside Bangladesh — can I work with you?",
          answer:
            "Yes. Coaching is 100% online in Bangla or English, with clients across the UK, USA, Canada, Australia, and the Middle East.",
        },
        {
          question: "How fast will I see results?",
          answer:
            "Everyone’s starting point, consistency, and health context are different — so we never promise a specific number of kilos in a fixed number of days.",
        },
      ],
    },
    articles: {
      eyebrow: "Latest Guides",
      heading: "Practical reading on strength & everyday food",
      subheading:
        "Written in plain language — mostly in Bangla with growing English guides.",
      viewAll: "Browse all articles",
    },
    newsletter: {
      heading: "Get new articles in your inbox",
      subheading: "One calm email when a new guide goes live. Never spam.",
      placeholder: "Your email address",
      button: "Subscribe",
      success:
        "You’re subscribed! We’ll email you whenever a new guide is published.",
      privacy: "Unsubscribe anytime with one click.",
    },
    finalCta: {
      heading: "Start with one simple message today",
      text: "Not sure where to begin? Just tell us that — we’ll guide you from there.",
      primaryCta: "Chat on WhatsApp",
      secondaryCta: "Message on Messenger",
    },
  },
};
