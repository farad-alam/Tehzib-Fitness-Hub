export interface ClientReview {
  id: string;
  name: string;
  occupation: string;
  location?: string;
  quote: string;
  language: "bn" | "en";
  program: "mentorship" | "consultancy";
  isProofStripLead?: boolean;
  isHomeFeatured?: boolean;
  isSampleSlot?: boolean;
}

export const clientReviews: ClientReview[] = [
  {
    id: "masumul-haque",
    name: "Mohammad Masumul Haque",
    occupation: "Doctor, Researcher",
    quote: "He changed my view about diet and exercises.",
    language: "en",
    program: "mentorship",
    isProofStripLead: true,
  },
  {
    id: "umme-mariam",
    name: "Umme Mariam",
    occupation: "Housewife",
    quote: "আমি কোচ এর কনসালটেন্সি নিয়ে পুরোপুরি সন্তুষ্ট আলহামদুলিল্লাহ।",
    language: "bn",
    program: "consultancy",
    isHomeFeatured: true,
  },
  {
    id: "asiful-mowla",
    name: "Mohammad Asiful Mowla",
    occupation: "Job holder",
    quote:
      "If someone like me, who started with zero knowledge, can come this far, then that shows just how good a coach he is.",
    language: "en",
    program: "mentorship",
    isHomeFeatured: true,
  },
  {
    id: "asifa-haque",
    name: "Asifa Haque",
    occupation: "Housewife",
    quote: "উনার জ্ঞানের পরিধি বিশাল",
    language: "bn",
    program: "mentorship",
    isHomeFeatured: true,
  },
  {
    id: "farhana-rahman",
    name: "Farhana Rahman",
    occupation: "Stay-at-home mother",
    location: "Dhaka",
    quote:
      "বাচ্চা আর সংসারের কাজের ফাঁকে জিমে যাওয়া সম্ভব ছিল না। কোচ বাসায় এক জোড়া ডাম্বেল দিয়ে সপ্তাহে ৩ দিনের যে রুটিন দিয়েছেন, তাতে এখন আর সারাদিন ক্লান্ত লাগে না। ভাত-মাছ খেয়েই প্রথমবার কোনো প্ল্যানে লেগে থাকতে পারছি।",
    language: "bn",
    program: "mentorship",
    isSampleSlot: true,
  },
  {
    id: "tanvir-ahmed",
    name: "Tanvir Ahmed",
    occupation: "Software Engineer",
    location: "London, UK",
    quote:
      "I used to start extreme diets every few months and quit after two weeks. Tehzib built a realistic strength plan around my office hours and normal Bengali food. Having weekly form checks and WhatsApp feedback made all the difference.",
    language: "en",
    program: "mentorship",
    isSampleSlot: true,
  },
  {
    id: "nusrat-jahan",
    name: "Nusrat Jahan",
    occupation: "Banker & mother of two",
    location: "Chattogram",
    quote:
      "সবচেয়ে ভালো লেগেছে প্রাইভেসি আর বোঝানোর ধরন। কোনো ছবি লাগেনি, শুধু মাপ আর দৈনন্দিন রুটিন জেনে এমন সহজ প্ল্যান দিয়েছেন যে এক্সারসাইজের পর অতিরিক্ত ব্যথা হয় না।",
    language: "bn",
    program: "consultancy",
    isSampleSlot: true,
  },
  {
    id: "kamrul-hasan",
    name: "Kamrul Hasan",
    occupation: "Business owner & father",
    location: "Toronto, Canada",
    quote:
      "At 42 I thought back stiffness and low energy were just part of getting older. Three months of proper strength training with clear explanations completely changed how my body feels day to day.",
    language: "en",
    program: "mentorship",
    isSampleSlot: true,
  },
  {
    id: "sabina-yasmin",
    name: "Sabina Yasmin",
    occupation: "Homemaker",
    location: "Sylhet",
    quote:
      "আগে ইউটিউব দেখে ব্যায়াম করতে গিয়ে হাঁটুতে ব্যথা পেয়েছিলাম। কোচ প্রতিটি এক্সারসাইজ কেন করছি আর ফর্ম ঠিক আছে কি না তা ধৈর্য নিয়ে বুঝিয়ে দিয়েছেন। এখন নিজের ওপর আত্মবিশ্বাস ফিরে পেয়েছি।",
    language: "bn",
    program: "mentorship",
    isSampleSlot: true,
  },
];

export const proofStripLeadReview =
  clientReviews.find((r) => r.isProofStripLead) || clientReviews[0];

export const homeFeaturedReviews = clientReviews.filter((r) => r.isHomeFeatured);

export const homeSliderReviews = clientReviews.filter(
  (r) => !r.isHomeFeatured && !r.isProofStripLead
);
