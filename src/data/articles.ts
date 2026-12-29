import type { Locale } from "@/lib/i18n";

export type TopicSlug =
  | "weight-belly-fat"
  | "home-strength"
  | "food-diet"
  | "pain-energy-health";

export interface ArticleTopic {
  slug: TopicSlug;
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  descriptionEn: string;
  tintBg: string;
  accentColor: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ArticleTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleSource {
  title: string;
  publisher: string;
  url: string;
}

export interface ArticleItem {
  slug: string;
  language: Locale;
  topic: TopicSlug;
  title: string;
  excerpt: string;
  shortAnswer: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  coverImage?: string;
  keywords: string[];
  featured?: boolean;
  medicalReviewNote?: string;
  sections: ArticleSection[];
  table?: ArticleTable;
  keyTakeaway: string;
  sources: ArticleSource[];
}

export const articleTopics: ArticleTopic[] = [
  {
    slug: "weight-belly-fat",
    titleBn: "ওজন ও পেটের মেদ",
    titleEn: "Weight & Belly Fat",
    descriptionBn: "বাস্তবসম্মতভাবে ওজন ও পেটের মেদ কমানোর বিজ্ঞানসম্মত উপায়।",
    descriptionEn: "Sustainable fat loss and belly fat guidance without crash diets.",
    tintBg: "#F3D9C4",
    accentColor: "#9A4C10",
  },
  {
    slug: "home-strength",
    titleBn: "ঘরে এক্সারসাইজ ও স্ট্রেংথ ট্রেইনিং",
    titleEn: "Home Workouts & Strength",
    descriptionBn: "জিমে না গিয়েই ডাম্বেল ও সাধারণ ব্যায়ামে শক্তি বাড়ানোর রুটিন।",
    descriptionEn: "Practical dumbbell and bodyweight strength training from home.",
    tintBg: "#D6E6DC",
    accentColor: "#1F4D3A",
  },
  {
    slug: "food-diet",
    titleBn: "খাবার ও ডায়েট",
    titleEn: "Food & Diet",
    descriptionBn: "ভাত, মাছ, ডাল আর বাড়ির রান্নায় সঠিক পুষ্টি ও প্রোটিনের হিসাব।",
    descriptionEn: "Everyday Bangladeshi home food, protein guides, and balanced plates.",
    tintBg: "#E9E4CF",
    accentColor: "#5C4B1B",
  },
  {
    slug: "pain-energy-health",
    titleBn: "ব্যথা, শক্তি ও স্বাস্থ্য",
    titleEn: "Pain, Energy & Health",
    descriptionBn: "দুর্বলতা, কোমর-হাঁটুর যত্ন, সিজারের পর ফিটনেস ও ইনসুলিন রেজিস্ট্যান্স।",
    descriptionEn: "Energy, joint-friendly movement, postnatal recovery, and metabolic health.",
    tintBg: "#DCE5E9",
    accentColor: "#244757",
  },
];

export function getTopicBySlug(slug: TopicSlug): ArticleTopic {
  return articleTopics.find((t) => t.slug === slug) || articleTopics[0];
}

export const articles: ArticleItem[] = [
  {
    slug: "mohilader-peter-med-komanor-upay",
    language: "bn",
    topic: "weight-belly-fat",
    title: "মহিলাদের পেটের মেদ কমানোর উপায়: ব্যায়াম, খাবার ও বাস্তব কথা",
    excerpt:
      "শুধু পেটের ব্যায়াম বা না খেয়ে থাকলে পেটের মেদ কমে না। বাড়ির খাবার আর সপ্তাহে ৩–৪ দিন স্ট্রেংথ ট্রেইনিংয়ে কীভাবে নিরাপদে পরিবর্তন আনবেন।",
    shortAnswer:
      "শুধু ক্রাঞ্চ বা পেটের ব্যায়াম করে আলাদাভাবে পেটের মেদ কমানো যায় না। হালকা ক্যালরি ঘাটতি, প্রতিবেলায় পর্যাপ্ত প্রোটিন, সপ্তাহে ৩ দিন পুরো শরীরের স্ট্রেংথ ট্রেইনিং এবং ৭ ঘণ্টা ঘুম — এই চারটি অভ্যাস একসাথে মেনে চললেই ধীরে ধীরে পেটের মেদ কমতে শুরু করে।",
    publishedAt: "২৮ ডিসেম্বর ২০২৬",
    updatedAt: "২৯ ডিসেম্বর ২০২৬",
    readingTime: "৭ মিনিট পড়া",
    keywords: [
      "মহিলাদের পেটের মেদ কমানোর উপায়",
      "পেটের মেদ",
      "ojon komanor upay",
      "belly fat",
    ],
    featured: true,
    sections: [
      {
        id: "keno-peter-med-kome-na",
        heading: "১. শুধু পেটের ব্যায়াম করে মেদ কমে না কেন?",
        paragraphs: [
          "অনেক নারীই প্রতিদিন ইউটিউব দেখে ১০–১৫ মিনিট পেটের ব্যায়াম করেন, কিন্তু কয়েক সপ্তাহ পর হতাশ হয়ে পড়েন। বিজ্ঞান অনুযায়ী শরীর কখনো একটি নির্দিষ্ট জায়গা থেকে চর্বি ঝরায় না (spot reduction সম্ভব নয়)।",
          "তবে স্ট্রেংথ ট্রেইনিং যখন পুরো শরীরের বড় পেশিগুলোকে (পা, পিঠ, কোমর) কাজে লাগায়, তখন শরীরের শক্তি খরচ বাড়ে এবং ইনসুলিন সংবেদনশীলতা উন্নত হয় — যা পেটের জমে থাকা চর্বি কমাতে সরাসরি সাহায্য করে।",
        ],
      },
      {
        id: "khabarer-shohoj-niyom",
        heading: "২. বাড়ির খাবারে যেভাবে পরিবর্তন আনবেন",
        paragraphs: [
          "অনেকেই পেট কমাতে গিয়ে ভাত একেবারে বন্ধ করে দেন। কয়েকদিন পর দুর্বল লাগে এবং আবার আগের চেয়ে বেশি খাওয়া হয়ে যায়। বরং প্লেটের ভারসাম্য ঠিক করাই সবচেয়ে টেকসই উপায় (ojon komanor upay হিসেবে এটিই সবচেয়ে বাস্তবসম্মত)।",
        ],
        bullets: [
          "প্লেটের অর্ধেক রাখুন শাকসবজি ও সালাদ।",
          "এক-চতুর্থাংশে রাখুন প্রোটিন — মাছ, ডিম, মুরগি বা ডাল।",
          "বাকি এক-চতুর্থাংশে ভাত বা ১–২টি আটার রুটি।",
          "রান্নার বাড়তি তেল, চায়ের চিনি ও বিকেলের ভাজাপোড়া ধীরে ধীরে কমান।",
        ],
      },
      {
        id: "soptaher-routine",
        heading: "৩. ঘরে বসে সপ্তাহের সহজ রুটিন",
        paragraphs: [
          "সংসার আর বাচ্চা সামলে প্রতিদিন এক ঘণ্টা ব্যায়াম করা জরুরি নয়। সপ্তাহে মাত্র ৩ দিন ৩০–৪০ মিনিট ডাম্বেল বা নিজের শরীরের ওজনে ব্যায়াম, আর বাকি দিনগুলোতে ২০–৩০ মিনিট হাঁটাই যথেষ্ট ভালো ফল দেয়।",
        ],
      },
      {
        id: "ghum-o-stress",
        heading: "৪. ঘুম আর মানসিক চাপকে অবহেলা করবেন না",
        paragraphs: [
          "রাত জেগে থাকা এবং দীর্ঘদিনের মানসিক চাপ শরীরে কর্টিসল হরমোন বাড়িয়ে দেয়, যা পেটের চারপাশে চর্বি জমতে উৎসাহিত করে। খাবারের পাশাপাশি ঘুমের সময়টা নিয়মিত করার চেষ্টা করুন।",
        ],
      },
    ],
    table: {
      caption: "ঘরে বসে সপ্তাহে ৩ দিনের প্রাথমিক স্ট্রেংথ রুটিন (এক জোড়া ডাম্বেল দিয়ে)",
      headers: ["দিন", "মূল ব্যায়াম", "সেট × রেপস", "সময়"],
      rows: [
        ["শনিবার", "গবলেট স্কোয়াট, ওয়াল বা ইনক্লাইন পুশ-আপ, ডাম্বেল রো", "৩ × ১০–১২", "৩৫ মিনিট"],
        ["সোমবার", "গ্লুট ব্রিজ, ডাম্বেল শোল্ডার প্রেস, ডেড বাগ (কোর)", "৩ × ১০–১২", "৩৫ মিনিট"],
        ["বুধবার", "স্টেপ-ব্যাক লাঞ্জ, রোমানিয়ান ডেডলিফট, প্ল্যাঙ্ক", "৩ × ১০–১২", "৩৫ মিনিট"],
      ],
    },
    keyTakeaway:
      "পেটের মেদ কমানো কোনো ৭ দিনের ম্যাজিক নয়। ভাত না ছেড়ে পরিমাণ ঠিক করা, প্রতিবেলায় প্রোটিন রাখা এবং সপ্তাহে ৩ দিন স্ট্রেংথ ট্রেইনিং — এই সহজ ধারাবাহিকতাই আসল পরিবর্তন আনে।",
    sources: [
      {
        title: "Visceral fat and exercise guidelines",
        publisher: "Harvard Health Publishing",
        url: "https://www.health.harvard.edu/staying-healthy/taking-aim-at-belly-fat",
      },
      {
        title: "Physical activity guidelines for adults",
        publisher: "World Health Organization (WHO)",
        url: "https://www.who.int/news-room/fact-sheets/detail/physical-activity",
      },
    ],
  },
  {
    slug: "meyeder-ojon-komanor-diet-chart",
    language: "bn",
    topic: "food-diet",
    title: "মেয়েদের ওজন কমানোর ডায়েট চার্ট: ভাত বাদ না দিয়েই",
    excerpt:
      "ওটস বা দামি সালাদ নয় — পরিবারের জন্য প্রতিদিন যে ভাত, মাছ, ডাল আর সবজি রান্না হয়, তা দিয়েই কীভাবে ওজন কমানোর বাস্তবসম্মত ডায়েট সাজাবেন।",
    shortAnswer:
      "ভাত খেয়েও নিরাপদে ওজন কমানো সম্ভব — শর্ত হলো ভাতের পরিমাণ নিয়ন্ত্রণ করা, প্রতিবেলায় পর্যাপ্ত প্রোটিন যোগ করা এবং রান্নার তেল-চিনি কমানো। নিচের নমুনা চার্টটি একজন সাধারণ প্রাপ্তবয়স্ক নারীর বাড়ির খাবারের কাঠামো বোঝার জন্য।",
    publishedAt: "২২ ডিসেম্বর ২০২৬",
    updatedAt: "২৭ ডিসেম্বর ২০২৬",
    readingTime: "৬ মিনিট পড়া",
    keywords: [
      "মেয়েদের ওজন কমানোর ডায়েট চার্ট",
      "diet chart for weight loss",
      "ভাত খেয়ে ওজন কমানো",
      "বাড়ির খাবার",
    ],
    featured: true,
    sections: [
      {
        id: "bhat-keno-shotru-noy",
        heading: "১. ভাত আপনার শত্রু নয়, অতিরিক্ত পরিমাণই সমস্যা",
        paragraphs: [
          "বাংলাদেশের ঘরে ঘরে ভাত আমাদের মূল খাবার। হঠাৎ ভাত ছেড়ে দিয়ে শুধু ওটস বা স্যুপ খেলে কয়েক দিন পরই খাবারের প্রতি বিরক্তি চলে আসে। এক কাপ রান্না করা ভাতে প্রায় ২০০ ক্যালরি থাকে — সমস্যা হয় তখনই, যখন প্লেটের বেশিরভাগ অংশ জুড়ে থাকে ভাত আর প্রোটিন থাকে খুব কম।",
        ],
      },
      {
        id: "deshi-diet-structure",
        heading: "২. প্রতিদিনের খাবারের সহজ কাঠামো",
        paragraphs: [
          "সকালের নাস্তা থেকে রাতের খাবার পর্যন্ত প্রতিটি বেলায় যদি একটি প্রোটিন ও একটি ফাইবারযুক্ত সবজি থাকে, তাহলে ক্ষুধা কম লাগে এবং অকারণে বিস্কুট বা ভাজাপোড়া খাওয়ার প্রবণতা অনেক কমে যায়।",
        ],
      },
      {
        id: "tel-chini-hishab",
        heading: "৩. লুকানো ক্যালরি চিনুন",
        paragraphs: [
          "এক টেবিল চামচ সয়াবিন বা সরিষার তেলে প্রায় ১২০ ক্যালরি থাকে। দিনে দুই কাপ দুধ-চিনি চা আর অতিরিক্ত তেলের তরকারি সহজেই ৪০০–৫০০ ক্যালরি বাড়িয়ে দিতে পারে। আলাদা খাবার রান্না না করেও শুধু তেল আর চিনি মেপে ব্যবহার করলেই বড় পার্থক্য আসে।",
        ],
      },
    ],
    table: {
      caption: "বাড়ির খাবারে একটি ভারসাম্যপূর্ণ নমুনা ডায়েট কাঠামো (ব্যক্তিভেদে পরিমাণ বদলাবে)",
      headers: ["বেলা", "খাবারের উদাহরণ", "মূল লক্ষ্য"],
      rows: [
        ["সকাল (৮–৯টা)", "২টি সেদ্ধ বা কম তেলে ডিম + ১–২টি আটার রুটি + সবজি", "দিনের শুরুতে প্রোটিন ও শক্তি"],
        ["বেলা ১১টা", "১টি মৌসুমি ফল (পেয়ারা/আপেল/আমলকি) বা এক মুঠো ছোলা", "দুপুরের আগে ক্ষুধা নিয়ন্ত্রণ"],
        ["দুপুর (১:৩০–২টা)", "১–১.৫ কাপ ভাত + বড় ১ টুকরো মাছ/মুরগি + ঘন ডাল + শাকসবজি", "সম্পূর্ণ ও তৃপ্তিদায়ক খাবার"],
        ["বিকেল (৫টা)", "চিনি ছাড়া চা/কফি + অল্প বাদাম বা শসা-গাজর", "ভাজাপোড়া এড়ানো"],
        ["রাত (৮–৯টা)", "১ কাপ ভাত বা ২টি রুটি + মাছ/ডিম/মুরগি + সবজি", "হালকা ও প্রোটিনসমৃদ্ধ রাতের খাবার"],
      ],
    },
    keyTakeaway:
      "ভালো ডায়েট মানে পরিবারের সবার চেয়ে আলাদা খাবার রান্না করা নয় — একই খাবার, শুধু প্রোটিন একটু বাড়ানো আর ভাত-তেলের পরিমাণটা গুছিয়ে নেওয়া।",
    sources: [
      {
        title: "Healthy Eating Plate Guide",
        publisher: "Harvard T.H. Chan School of Public Health",
        url: "https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/",
      },
      {
        title: "Healthy diet recommendations",
        publisher: "World Health Organization (WHO)",
        url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet",
      },
    ],
  },
  {
    slug: "protein-jatiyo-khabarer-talika",
    language: "bn",
    topic: "food-diet",
    title: "প্রোটিন জাতীয় খাবারের তালিকা: দেশি খাবারে কতটুকু প্রোটিন",
    excerpt:
      "দামি প্রোটিন পাউডার নয় — আমাদের প্রতিদিনের ডিম, মুরগি, মাছ, ডাল আর ছোলায় আসলে কত গ্রাম প্রোটিন থাকে তার সহজ ও নির্ভুল তালিকা।",
    shortAnswer:
      "একজন সাধারণ প্রাপ্তবয়স্ক মানুষের প্রতিদিন শরীরের প্রতি কেজি ওজনের বিপরীতে অন্তত ০.৮ থেকে ১.৪ গ্রাম প্রোটিন প্রয়োজন (যাঁরা স্ট্রেংথ ট্রেইনিং করেন তাঁদের জন্য ১.২–১.৬ গ্রাম)। ডিম, মুরগির বুকের মাংস, রুই-পাঙ্গাস-তেলাপিয়া মাছ, মসুর ডাল ও টক দই — এসব দেশি খাবার থেকেই সহজে প্রোটিন পূরণ করা যায়।",
    publishedAt: "১৫ ডিসেম্বর ২০২৬",
    updatedAt: "২০ ডিসেম্বর ২০২৬",
    readingTime: "৬ মিনিট পড়া",
    keywords: [
      "প্রোটিন জাতীয় খাবারের তালিকা",
      "দেশি খাবারে প্রোটিন",
      "protein food list bangla",
    ],
    featured: true,
    sections: [
      {
        id: "protein-keno-joruri",
        heading: "১. ওজন কমানো ও শক্তির জন্য প্রোটিন কেন এত জরুরি?",
        paragraphs: [
          "আমাদের দেশি খাদ্যতালিকায় সাধারণত শর্করা (ভাত, রুটি, আলু, মুড়ি) বেশি থাকে আর প্রোটিন থাকে তুলনামূলক কম। পর্যাপ্ত প্রোটিন না থাকলে ডায়েট করার সময় চর্বির পাশাপাশি পেশিও কমে যায়, ফলে শরীর দুর্বল লাগে এবং চুল পড়ার মতো সমস্যা দেখা দেয়।",
        ],
      },
      {
        id: "protibela-protein",
        heading: "২. প্রতিবেলায় প্রোটিন ভাগ করে খান",
        paragraphs: [
          "একবেলায় অনেকখানি মাংস খেয়ে বাকি দুই বেলা শুধু রুটি-ভাজি বা মুড়ি খাওয়ার চেয়ে তিন বেলায় ২০–২৫ গ্রাম করে প্রোটিন ভাগ করে নেওয়া শরীরের জন্য অনেক বেশি কার্যকর।",
        ],
      },
    ],
    table: {
      caption: "সহজলভ্য দেশি খাবারে আনুমানিক প্রোটিনের পরিমাণ",
      headers: ["খাবার", "পরিমাণ", "আনুমানিক প্রোটিন"],
      rows: [
        ["সেদ্ধ ডিম (কুসুমসহ)", "১টি মাঝারি ডিম", "৬ গ্রাম"],
        ["মুরগির বুকের মাংস (রান্না)", "১০০ গ্রাম", "২৮–৩০ গ্রাম"],
        ["রুই / তেলাপিয়া মাছ (মাঝারি টুকরো)", "১০০ গ্রাম", "২০–২২ গ্রাম"],
        ["মসুর ডাল (কাঁচা ওজনে)", "৫০ গ্রাম (~১ বাটি ঘন ডাল)", "১২ গ্রাম"],
        ["সেদ্ধ ছোলা", "১ কাপ (১৬০ গ্রাম)", "১৪ গ্রাম"],
        ["চিনাবাদাম (ভাজা)", "৩০ গ্রাম (এক মুঠো)", "৭–৮ গ্রাম"],
        ["টক দই (চিনি ছাড়া)", "১৫০ গ্রাম", "৫–৬ গ্রাম"],
      ],
    },
    keyTakeaway:
      "প্রোটিন পূরণের জন্য সাপ্লিমেন্ট বাধ্যতামূলক নয়। সকালের নাস্তায় ২টি ডিম, দুপুরে মাছ বা মুরগি আর রাতে ডাল-মাছ রাখলেই দৈনন্দিন চাহিদার বড় অংশ মিটে যায়।",
    sources: [
      {
        title: "FoodData Central Nutritional Database",
        publisher: "U.S. Department of Agriculture (USDA)",
        url: "https://fdc.nal.usda.gov/",
      },
    ],
  },
  {
    slug: "ghore-bose-beyam-dumbbell-plan",
    language: "bn",
    topic: "home-strength",
    title: "ঘরে বসে ব্যায়াম: ডাম্বেল দিয়ে শুরু করার প্ল্যান",
    excerpt:
      "জিমে যাওয়ার সময় নেই বা পরিবেশ নিয়ে অস্বস্তি? শুধু এক জোড়া ডাম্বেল দিয়ে ঘরে বসে কীভাবে নিরাপদে স্ট্রেংথ ট্রেইনিং শুরু করবেন।",
    shortAnswer:
      "ঘরে বসে স্ট্রেংথ ট্রেইনিং শুরু করতে দামি মেশিন লাগে না। নতুনদের জন্য শুরুতে ২–৪ কেজি (নারী) বা ৫–৭.৫ কেজি (পুরুষ) এক জোড়া ডাম্বেল, একটি ম্যাট এবং সপ্তাহে ৩ দিন ৩৫ মিনিটের পুরো শরীরের রুটিনই যথেষ্ট।",
    publishedAt: "১০ ডিসেম্বর ২০২৬",
    updatedAt: "১৮ ডিসেম্বর ২০২৬",
    readingTime: "৫ মিনিট পড়া",
    keywords: [
      "ঘরে বসে ব্যায়াম",
      "ডাম্বেল ব্যায়াম",
      "স্ট্রেংথ ট্রেনিং",
      "home workout bangla",
    ],
    sections: [
      {
        id: "kon-ojoner-dumbbell",
        heading: "১. প্রথমবার কোন ওজনের ডাম্বেল কিনবেন?",
        paragraphs: [
          "খুব হালকা ১ কেজি ডাম্বেল কয়েক সপ্তাহ পরই আর চ্যালেঞ্জ তৈরি করে না, আবার শুরুতে খুব ভারী ডাম্বেল নিলে ফর্ম নষ্ট হতে পারে। এমন ওজন বেছে নিন যেটা দিয়ে ১০–১২ বার করলে শেষের ২–৩ বারে ভালো চাপ অনুভব হয় কিন্তু ফর্ম নষ্ট হয় না।",
        ],
      },
      {
        id: "shuru-korar-niyom",
        heading: "২. প্রথম দুই সপ্তাহের নিয়ম",
        paragraphs: [
          "প্রথম দিনেই শরীর ভেঙে ফেলার মতো ব্যায়াম করবেন না। প্রতিটি ব্যায়ামের আগে ৫ মিনিট হালকা ওয়ার্ম-আপ করুন, ধীরে ধীরে মুভমেন্ট শিখুন এবং দুই সেশনের মাঝে অন্তত এক দিন বিশ্রাম রাখুন।",
        ],
      },
    ],
    table: {
      caption: "নতুনদের জন্য ৬টি মূল ডাম্বেল ব্যায়াম",
      headers: ["ব্যায়াম", "কোন অংশে কাজ করে", "শুরুর সেট × রেপস"],
      rows: [
        ["গবলেট স্কোয়াট", "পা ও কোমরের শক্তি", "৩ × ১০"],
        ["ডাম্বেল রো", "পিঠ ও ভঙ্গি (পোশ্চার)", "৩ × ১০–১২"],
        ["ফ্লোর প্রেস", "বুক ও হাতের পেছনের অংশ", "৩ × ১০"],
        ["রোমানিয়ান ডেডলিফট", "হ্যামস্ট্রিং ও লোয়ার ব্যাক", "৩ × ১০"],
        ["ওভারহেড প্রেস", "কাঁধ ও কোর", "২–৩ × ১০"],
        ["ডেড বাগ / বার্ড-ডগ", "কোর ও কোমরের স্থায়িত্ব", "২ × ৮ (প্রতি পাশে)"],
      ],
    },
    keyTakeaway:
      "ঘরে বসে নিয়মিত ৩৫ মিনিটের সঠিক স্ট্রেংথ ট্রেইনিং অনিয়মিত জিম মেম্বারশিপের চেয়ে অনেক বেশি কার্যকর।",
    sources: [
      {
        title: "Strength and flexibility exercises at home",
        publisher: "NHS UK",
        url: "https://www.nhs.uk/live-well/exercise/strength-exercises/",
      },
    ],
  },
  {
    slug: "shorir-durbol-lagar-karon-o-koroniyo",
    language: "bn",
    topic: "pain-energy-health",
    title: "সারাদিন শরীর দুর্বল লাগার কারণ ও করণীয়",
    excerpt:
      "ঘুম থেকে উঠেও ক্লান্ত লাগে, অল্প কাজেই হাঁপিয়ে যান? শুধু ভিটামিন ট্যাবলেট নয় — জীবনযাত্রা ও কোন কোন স্বাস্থ্য পরীক্ষা আগে দেখা জরুরি।",
    shortAnswer:
      "সারাদিন দুর্বল লাগার পেছনে সাধারণত কম প্রোটিন ও অনিয়মিত খাওয়া, ঘুমের ঘাটতি, দীর্ঘক্ষণ বসে থাকা কিংবা রক্তশূন্যতা, ভিটামিন ডি, বি১২ বা থাইরয়েডের ঘাটতি দায়ী হতে পারে। দীর্ঘদিন দুর্বলতা থাকলে আগে চিকিৎসকের পরামর্শ নিয়ে রক্ত পরীক্ষা করানো জরুরি।",
    publishedAt: "৪ ডিসেম্বর ২০২৬",
    updatedAt: "১৪ ডিসেম্বর ২০২৬",
    readingTime: "৬ মিনিট পড়া",
    keywords: [
      "শরীর দুর্বল লাগার কারণ",
      "ক্লান্তি দূর করার উপায়",
      "weakness fatigue bangla",
    ],
    medicalReviewNote: "স্বাস্থ্য-সংক্রান্ত তথ্য — প্রয়োজনে চিকিৎসকের পরামর্শ নেওয়ার নির্দেশনাসহ",
    sections: [
      {
        id: "kakhon-daktar-dekhaben",
        heading: "১. আগে নিশ্চিত হোন কোনো মেডিকেল কারণ আছে কি না",
        paragraphs: [
          "দুই সপ্তাহের বেশি সময় ধরে অস্বাভাবিক ক্লান্তি, মাথা ঘোরা বা শ্বাসকষ্ট থাকলে নিজে নিজে ডায়েট বা সাপ্লিমেন্ট শুরু করবেন না। চিকিৎসকের পরামর্শে সিবিসি (রক্তশূন্যতা), ভিটামিন ডি, ভিটামিন বি১২, থাইরয়েড (TSH) ও রক্তের শর্করা (HbA1c) পরীক্ষা করিয়ে নেওয়া সবচেয়ে নিরাপদ।",
        ],
      },
      {
        id: "jibonjatrar-bhul",
        heading: "২. রিপোর্ট স্বাভাবিক হলে যে অভ্যাসগুলো বদলাবেন",
        paragraphs: [
          "অনেক সময় রিপোর্ট স্বাভাবিক থাকে, কিন্তু সকালের নাস্তা বাদ দেওয়া, সারাদিন পর্যাপ্ত পানি না খাওয়া এবং পেশির দুর্বলতার কারণে অল্প কাজেই শরীর ভেঙে আসে।",
        ],
        bullets: [
          "সকালে শুধু চা-বিস্কুট না খেয়ে প্রোটিনযুক্ত নাস্তা করুন।",
          "দিনে অন্তত ২–২.৫ লিটার পানি পান করুন।",
          "হালকা স্ট্রেংথ ট্রেইনিং শুরু করুন — পেশি শক্ত হলে দৈনন্দিন কাজে ক্লান্তি কমে।",
        ],
      },
    ],
    keyTakeaway:
      "দুর্বলতা মানেই শুধু বিশ্রাম নয় — প্রথমে মেডিকেল কারণ যাচাই করুন, তারপর সঠিক খাবার, পানি, ঘুম আর হালকা স্ট্রেংথ ট্রেইনিংয়ে ফিরুন।",
    sources: [
      {
        title: "Self-help tips to fight tiredness",
        publisher: "NHS UK",
        url: "https://www.nhs.uk/live-well/sleep-and-tiredness/self-help-tips-to-fight-tiredness/",
      },
    ],
  },
  {
    slug: "strength-training-for-everyday-people",
    language: "en",
    topic: "home-strength",
    title: "Why Strength Training Matters for Everyday People (Especially After 30)",
    excerpt:
      "You don’t need to become a gym rat or lift massive weights. Here’s how 3 short sessions a week protect your joints, energy, and metabolism.",
    shortAnswer:
      "Starting around age 30, adults naturally lose muscle mass every decade if they don’t challenge their muscles. Just 2–3 structured strength sessions per week — even at home with dumbbells — improve energy, blood sugar control, joint stability, and long-term fat loss.",
    publishedAt: "December 20, 2026",
    updatedAt: "December 26, 2026",
    readingTime: "5 min read",
    keywords: [
      "strength training for beginners",
      "home dumbbell workout",
      "online fitness coach",
    ],
    featured: true,
    sections: [
      {
        id: "not-just-for-athletes",
        heading: "1. Strength training isn’t about looking like a bodybuilder",
        paragraphs: [
          "Most busy parents and professionals avoid weights because fitness media makes strength training look extreme. In reality, lifting moderate weights safely is one of the gentlest, most joint-protective habits you can build.",
          "Carrying groceries, lifting your child without back pain, climbing stairs effortlessly, and keeping energy steady through a 9-to-5 job — that is what real-world strength looks like.",
        ],
      },
      {
        id: "start-small-stay-consistent",
        heading: "2. Three focused days beat seven exhausted days",
        paragraphs: [
          "When you’re juggling work and family, the best program isn’t the hardest one — it’s the one you can repeat every week without dreading it. Start with 3 full-body sessions of 35 minutes, prioritize form over heavy weight, and let consistency compound.",
        ],
      },
    ],
    table: {
      caption: "Simple 3-Day Weekly Rhythm for Busy Schedules",
      headers: ["Day", "Focus", "Duration"],
      rows: [
        ["Monday", "Full-body strength (Squat, Push, Row)", "35 min"],
        ["Wednesday", "Full-body strength (Hinge, Overhead Press, Core)", "35 min"],
        ["Friday", "Full-body strength (Lunge, Glute Bridge, Carry)", "35 min"],
        ["Other days", "20–30 min relaxed walking + normal rest", "Flexible"],
      ],
    },
    keyTakeaway:
      "You don’t need hours in a gym. Three calm, well-structured strength sessions a week protect your body for decades.",
    sources: [
      {
        title: "Strength training: Get stronger, leaner, healthier",
        publisher: "Mayo Clinic",
        url: "https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/strength-training/art-20046670",
      },
    ],
  },
  {
    slug: "balanced-south-asian-home-meals-for-fat-loss",
    language: "en",
    topic: "food-diet",
    title: "Fat Loss With Everyday South Asian Home Food (Without Quitting Rice)",
    excerpt:
      "Living in the UK, US, Canada, or Bangladesh and tired of Western meal plans? Here’s how to adjust rice, dal, fish, and curry for steady fat loss.",
    shortAnswer:
      "You do not need separate salads or bland chicken breast to lose fat. Keep your family’s home-cooked meals — simply fill half your plate with vegetables, boost your protein portion (fish, eggs, chicken, lentils), measure cooking oil, and keep rice to a consistent palm-sized or 1-cup portion.",
    publishedAt: "December 14, 2026",
    updatedAt: "December 22, 2026",
    readingTime: "6 min read",
    keywords: [
      "south asian fat loss diet",
      "bengali food weight loss",
      "diet chart for weight loss",
    ],
    sections: [
      {
        id: "why-western-plans-fail",
        heading: "1. Why generic diet charts rarely last",
        paragraphs: [
          "Cooking two completely separate meals every evening — one for your family and a bland ‘diet meal’ for yourself — is exhausting. Most clients I coach abroad and in Bangladesh succeed the moment we stop fighting their normal kitchen.",
        ],
      },
      {
        id: "three-simple-adjustments",
        heading: "2. Three small shifts that change everything",
        paragraphs: [
          "Focus on portion balance rather than cutting entire food groups. Once protein goes up and excess oil and sugary tea come down, hunger drops naturally.",
        ],
        bullets: [
          "Anchor every meal with 20–30g of protein (eggs, fish, chicken, Greek yogurt, or thick dal + paneer/tofu).",
          "Keep rice at 1 to 1.5 cooked cups alongside plenty of vegetables.",
          "Measure cooking oil with a spoon instead of free-pouring.",
        ],
      },
    ],
    keyTakeaway:
      "Sustainable fat loss fits inside your family kitchen — portion balance and protein beat strict restriction every time.",
    sources: [
      {
        title: "Healthy Eating Plate",
        publisher: "Harvard T.H. Chan School of Public Health",
        url: "https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/",
      },
    ],
  },
];

export function getArticlesForLocale(locale: Locale): ArticleItem[] {
  // Bangla is primary; on English pages show English articles first plus popular Bangla articles if needed, or clean filtered view
  if (locale === "bn") {
    return articles.filter((a) => a.language === "bn");
  }
  const enArticles = articles.filter((a) => a.language === "en");
  const bnArticles = articles.filter((a) => a.language === "bn");
  return [...enArticles, ...bnArticles];
}

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getRelatedArticles(current: ArticleItem, count = 3): ArticleItem[] {
  const sameLang = articles.filter(
    (a) => a.slug !== current.slug && a.language === current.language
  );
  const sameTopic = sameLang.filter((a) => a.topic === current.topic);
  const others = sameLang.filter((a) => a.topic !== current.topic);
  const combined = [...sameTopic, ...others];
  if (combined.length >= count) {
    return combined.slice(0, count);
  }
  const fallback = articles.filter(
    (a) => a.slug !== current.slug && !combined.includes(a)
  );
  return [...combined, ...fallback].slice(0, count);
}
