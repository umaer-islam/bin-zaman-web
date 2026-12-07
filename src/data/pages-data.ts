import { QuestionItem, SITE_INFO } from "./site-data";

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  keywords: string;
  schemaType:
    | "Home"
    | "RealEstateListing"
    | "LocalGuide"
    | "About"
    | "Contact"
    | "Article"
    | "FAQPage";
  breadcrumbName: string;
}

export const ROUTE_METAS: Record<string, RouteMeta> = {
  "/": {
    path: "/",
    title: "Bin Zaman Group | Residential Land Shares in Mohammadpur, Dhaka",
    description:
      "Bin Zaman Group offers registered residential land shares in a 5-katha plot at Shuchona Model Town, Mohammadpur, Dhaka-1207. 30 total shares (5 sold, 25 remaining) at ৳3,50,000 per share, with free registration for the first 10 full-payment buyers.",
    keywords:
      "Bin Zaman Group, Land Share Bangladesh, Land Share Mohammadpur Dhaka, Shuchona Model Town Land Share, 5 Katha Plot Dhaka-1207, 3.5 Lakh BDT Land Share, Saf Kabla Registration",
    schemaType: "Home",
    breadcrumbName: "Home",
  },
  "/projects/shuchona-model-town-land-share": {
    path: "/projects/shuchona-model-town-land-share",
    title:
      "Shuchona Model Town 5 Katha Residential Land Share | Bin Zaman Group",
    description:
      "Inspect full specifications for Bin Zaman Group's 5-katha residential land share project at Shuchona Model Town, Mohammadpur, Dhaka-1207: 30 total shares, 5 sold, 25 remaining at ৳3,50,000 per share, and free registration for first 10 full-payment buyers.",
    keywords:
      "Shuchona Model Town Land Share, Mohammadpur 5 Katha Plot Share, 3.5 Lakh Land Share Dhaka, Bin Zaman Group Project, Dhaka-1207 Land Share",
    schemaType: "RealEstateListing",
    breadcrumbName: "Shuchona Model Town Land Share",
  },
  "/land-share-mohammadpur": {
    path: "/land-share-mohammadpur",
    title:
      "Land Share in Mohammadpur, Dhaka | Shuchona Model Town Guide | Bin Zaman Group",
    description:
      "Why families explore residential land shares in Mohammadpur and Shuchona Model Town, Dhaka-1207, how Bin Zaman Group's House 10 Road 04 site office handles open record inspection, and current 5-katha share availability.",
    keywords:
      "Land Share Mohammadpur, Property in Mohammadpur Dhaka, Apartments in Mohammadpur, Shuchona Model Town Residential Plot, Dhaka-1207 Land Share",
    schemaType: "LocalGuide",
    breadcrumbName: "Land Share Mohammadpur",
  },
  "/about": {
    path: "/about",
    title: "About Bin Zaman Group | Mohammadpur, Dhaka Real Estate Firm",
    description:
      "Bin Zaman Group (Where Groundwork Meets Greatness — সঠিক ভিত্তি, বড় ভবিষ্যৎ) is a Dhaka, Bangladesh real estate company anchored at Shuchona Model Town, Mohammadpur, committed to document-first transparency before booking.",
    keywords:
      "Bin Zaman Group Dhaka, Bin Zaman Group Mohammadpur, Where Groundwork Meets Greatness, Bangladesh Real Estate Land Share Firm",
    schemaType: "About",
    breadcrumbName: "About",
  },
  "/contact": {
    path: "/contact",
    title: "Contact & Office Visit | Bin Zaman Group, Mohammadpur, Dhaka",
    description:
      "Visit Bin Zaman Group at House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207. Call or WhatsApp +880 1954-220792 or email binzamangroup@gmail.com to book a site inspection and document review.",
    keywords:
      "Bin Zaman Group Contact, Shuchona Model Town Office, Mohammadpur Land Share Phone Number, Book Site Visit Dhaka",
    schemaType: "Contact",
    breadcrumbName: "Contact",
  },
  "/guides/land-share-buying-guide-dhaka": {
    path: "/guides/land-share-buying-guide-dhaka",
    title:
      "Land Share Buying Guide in Dhaka, Bangladesh (Saf Kabla & Construction) | Bin Zaman Group",
    description:
      "Complete guide to buying a residential land share in Dhaka, Bangladesh: Saf Kabla co-ownership deed mechanics, at-cost construction math concepts, legal checks, and a clear Bangla summary (সংক্ষেপে জেনে নিন).",
    keywords:
      "Land Share Buying Guide Bangladesh, What is Land Share in Bangladesh, Saf Kabla Co-ownership Dhaka, At-Cost Construction Dhaka, জমির শেয়ার কেনার নিয়ম",
    schemaType: "Article",
    breadcrumbName: "Land Share Buying Guide",
  },
  "/guides/land-document-verification-checklist-bangladesh": {
    path: "/guides/land-document-verification-checklist-bangladesh",
    title:
      "Land Document Verification Checklist in Bangladesh (CS, SA, RS, BS & Namjari) | Bin Zaman Group",
    description:
      "Educational checklist for checking land documents in Bangladesh: CS, SA, RS, and BS Khatiyan records, Mutation (Namjari), Bia Deed chain, Mouza Map, and Non-Encumbrance Certificate (NEC).",
    keywords:
      "Land Document Verification Bangladesh, CS SA RS BS Khatiyan Check, Namjari Mutation Guide, Bia Deed Chain Mouza Map NEC Bangladesh",
    schemaType: "Article",
    breadcrumbName: "Document Verification Checklist",
  },
  "/guides/land-share-vs-ready-flat-dhaka": {
    path: "/guides/land-share-vs-ready-flat-dhaka",
    title:
      "Land Share vs. Ready Flat in Dhaka: Full Comparison | Bin Zaman Group",
    description:
      "Compare residential land share co-ownership vs. buying a ready flat in Dhaka across Saf Kabla ownership deed, upfront cost structure, floor design control, build timeline, and key buyer considerations.",
    keywords:
      "Land Share vs Ready Flat Dhaka, Buy Flat vs Land Share Bangladesh, Mohammadpur Apartment Comparison, Dhaka Residential Property Guide",
    schemaType: "Article",
    breadcrumbName: "Land Share vs Ready Flat",
  },
  "/faq": {
    path: "/faq",
    title: "Frequently Asked Questions (English & Bangla) | Bin Zaman Group",
    description:
      "12 clear buyer answers in English and Bangla on residential land shares at Shuchona Model Town, Mohammadpur: ৳3,50,000 share structure, free registration offer, legal checks, and Saf Kabla deed transfer.",
    keywords:
      "Land Share FAQ Bangladesh, Shuchona Model Town Questions, Saf Kabla FAQ Bangla, Bin Zaman Group FAQ, জমির শেয়ার প্রশ্নোত্তর",
    schemaType: "FAQPage",
    breadcrumbName: "FAQ",
  },
};

export interface ComparisonRow {
  criterion: string;
  landShare: string;
  readyFlat: string;
}

export const COMPARISON_ROWS: readonly ComparisonRow[] = [
  {
    criterion: "Initial Ownership & Deed",
    landShare:
      "Direct undivided land share registered in your name via Saf Kabla deed before building construction starts.",
    readyFlat:
      "Finished apartment handover paired with proportional land share registration only after project completion.",
  },
  {
    criterion: "Upfront Entry Structure",
    landShare:
      "Separates initial land acquisition cost (e.g., ৳3,50,000 per share at Shuchona Model Town) from future building construction expenses.",
    readyFlat:
      "Single combined price covering land cost, completed construction materials, developer margin, and financing overhead upfront.",
  },
  {
    criterion: "Design & Material Control",
    landShare:
      "Co-owners jointly review floor layouts, structural engineering standards, and finishing materials during collective planning.",
    readyFlat:
      "Fixed architectural layout, finishes, and fixtures pre-selected and installed by the developer before sale.",
  },
  {
    criterion: "Build & Move-In Timeline",
    landShare:
      "Requires land share allocation, joint committee planning, RAJUK plan approval, and multi-storey construction period prior to occupancy.",
    readyFlat:
      "Immediate or near-term move-in once inspection, payment, and Sub-Registry transfer finish.",
  },
  {
    criterion: "Key Verification Focus",
    landShare:
      "Auditing land title chain (CS/SA/RS/BS khatiyans, Namjari, Bia deeds), buyer committee governance, and transparent construction milestones.",
    readyFlat:
      "Auditing developer completion deed, RAJUK occupancy approvals, utility connections, and actual built carpet/common area.",
  },
];

export interface DocumentChecklistDetail {
  title: string;
  banglaTerm: string;
  whatItShows: string;
  howBuyersReview: string;
}

export const CHECKLIST_DETAILS: readonly DocumentChecklistDetail[] = [
  {
    title: "CS, SA, RS, and BS / BRSA Khatiyan Chain",
    banglaTerm: "সিএস, এসএ, আরএস ও বিএস/সিটি জরিপ খতিয়ান",
    whatItShows:
      "Sequential government land survey records establishing historical ownership continuity, Dag numbers, Mouza boundaries, and classification from the Cadastral Survey through the current Dhaka city survey.",
    howBuyersReview:
      "Ask to inspect copies across each survey generation side by side so owner names, Dag numbers, and total plot quantum stay continuous without unexplained gaps.",
  },
  {
    title: "Mutation (Namjari) & DCR Receipt",
    banglaTerm: "নামজারি ও ডিসিআর রশিদ",
    whatItShows:
      "Official AC Land Office order updating the current owner's name in government revenue records along with the Duplicate Carbon Receipt confirming government fee settlement.",
    howBuyersReview:
      "Verify that the seller holding the active transfer authority matches the latest Namjari Khatian prior to signing any Saf Kabla share deed.",
  },
  {
    title: "Bia Deed (Linked Transfer Chain)",
    banglaTerm: "বায়া দলিল / মালিকানা ধারাবাহিকতা",
    whatItShows:
      "Previous registered purchase or transfer deeds linking earlier recorded owners down to the present landowner, proving lawful chain of custody.",
    howBuyersReview:
      "Have an independent property lawyer trace deed numbers, execution dates, and Sub-Registry volume entries backward at least through the active survey transitions.",
  },
  {
    title: "Mouza Map & Physical Demarcation",
    banglaTerm: "মৌজা ম্যাপ ও সরেজমিন মাপজোক",
    whatItShows:
      "Official survey map scaled to show plot geometry, abutting road access, and neighboring Dag boundaries inside the Mouza.",
    howBuyersReview:
      "Walk the physical plot in Mohammadpur with a licensed Amin or surveyor if desired and match road frontage against the Mouza sheet.",
  },
  {
    title: "Khajna Receipt & Non-Encumbrance Check (NEC)",
    banglaTerm: "হালনাগাদ খাজনা ও দায়মুক্তি সনদ",
    whatItShows:
      "Cleared annual government land development tax (Bhūmi Unnayan Kar) and Sub-Registry search confirming no active mortgage, court attachment, or conflicting charge.",
    howBuyersReview:
      "Confirm up-to-date Khajna receipts at the office desk and run a fresh Sub-Registry search through your legal advisor before registration.",
  },
];

export const ALL_FAQ_QUESTIONS: readonly QuestionItem[] = [
  {
    question: "What does one land share include at Shuchona Model Town?",
    answer:
      "Each share transfers a registered 1/30th undivided ownership stake in the 5-katha residential plot at Shuchona Model Town, Mohammadpur, Dhaka-1207 directly into your name via Saf Kabla deed.",
    lang: "en",
  },
  {
    question: "What is the price per share and current availability?",
    answer:
      "Each undivided land share is priced at ৳3,50,000. Out of 30 total shares in the 5-katha plot, 5 shares have been sold and 25 shares remain open.",
    lang: "en",
  },
  {
    question: "Who qualifies for the free land registration offer?",
    answer:
      "The first 10 buyers who complete full payment of ৳3,50,000 per share receive free Sub-Registry registration for their undivided land share.",
    lang: "en",
  },
  {
    question: "Can my lawyer inspect the land documents before I commit?",
    answer:
      "Yes. Bin Zaman Group follows a strict document-first policy: buyers and their independent legal advisors or surveyors may inspect copies of the CS, SA, RS, BS/BRSA khatians, mutation, tax receipts, and Bia deed chain at House 10, Road 04 before making any booking.",
    lang: "en",
  },
  {
    question: "How is construction funded after land shares are registered?",
    answer:
      "Once the land share ownership group is formed, co-owners jointly approve the architectural plan and divide actual building construction expenses proportionally at cost rather than paying pre-built developer markups.",
    lang: "en",
  },
  {
    question: "Can one buyer purchase multiple land shares?",
    answer:
      "Multiple shares may be discussed during consultation depending on your family's unit requirement and open share availability out of the 25 remaining shares.",
    lang: "en",
  },
  {
    question: "Are installment options available?",
    answer:
      "Full payment is required to qualify for the first-10 free registration benefit. Alternative payment scheduling can be discussed directly at the Mohammadpur office.",
    lang: "en",
  },
  {
    question: "Does Bin Zaman Group guarantee profit percentages or fixed resale returns?",
    answer:
      "No. We never promise guaranteed return percentages, artificial valuations, or inflated claims—we focus strictly on verifiable land records, registered deed ownership, and transparent execution.",
    lang: "en",
  },
  {
    question: "জমির শেয়ার কী এবং শুচনা মডেল টাউন প্রকল্পে কীভাবে কাজ করে?",
    answer:
      "জমির শেয়ার হলো একটি আবাসিক প্লটের নির্দিষ্ট অংশের যৌথ কিন্তু আইনিভাবে নিবন্ধিত মালিকানা। মোহাম্মদপুরের শুচনা মডেল টাউনে ৫ কাঠার প্লটটি ৩০টি শেয়ারে বিভক্ত, যেখানে প্রতি শেয়ার ৳৩,৫০,০০০ টাকা এবং ক্রেতার নামে সরাসরি সাফ-কবলা দলিল হয়।",
    lang: "bn",
  },
  {
    question: "সাফ-কবলা দলিল ও নামজারি কবে এবং কীভাবে হয়?",
    answer:
      "সব নথিপত্র (সিএস, এসএ, আরএস, বিএস খতিয়ান ও বায়া দলিল) আইনজীবী দিয়ে যাচাই করে মূল্য পরিশোধের পর সাব-রেজিস্ট্রি অফিসে ক্রেতার নিজ নামে সরাসরি সাফ-কবলা দলিল রেজিস্ট্রি করা হয়।",
    lang: "bn",
  },
  {
    question: "প্রথম ১০ জন ক্রেতার জন্য ফ্রি রেজিস্ট্রেশন কীভাবে পাওয়া যাবে?",
    answer:
      "সম্পূর্ণ মূল্য (প্রতি শেয়ার ৳৩,৫০,০০০ টাকা) এককালীন পরিশোধকারী প্রথম ১০ জন ক্রেতা কোনোরকম অতিরিক্ত রেজিস্ট্রেশন ফি ছাড়াই সরাসরি জমির শেয়ার রেজিস্ট্রি সুবিধা পাবেন।",
    lang: "bn",
  },
  {
    question: "অফিস কোথায় এবং সরাসরি জমি ও কাগজপত্র দেখার সময় কখন?",
    answer:
      "বিন জামান গ্রুপের অফিস হাউস ১০, রোড ০৪, শুচনা মডেল টাউন, মোহাম্মদপুর, ঢাকা-১২০৭। শনিবার থেকে বৃহস্পতিবার সকাল ১০টা থেকে সন্ধ্যা ৬টা পর্যন্ত (শুক্রবার অ্যাপয়েন্টমেন্ট সাপেক্ষে) +880 1954-220792 নম্বরে যোগাযোগ করে সরাসরি প্লট ও ফাইল দেখতে পারবেন।",
    lang: "bn",
  },
];

export const SITE_ROUTE_HUB = [
  {
    group: "Project & Local",
    links: [
      { label: "Homepage Overview", to: "/" },
      {
        label: "Shuchona Model Town 5 Katha",
        to: "/projects/shuchona-model-town-land-share",
      },
      { label: "Land Share Mohammadpur", to: "/land-share-mohammadpur" },
      { label: "Buyer Questions (EN & BN)", to: "/faq" },
    ],
  },
  {
    group: "Guides & Checklists",
    links: [
      {
        label: "Land Share Buying Guide (Dhaka)",
        to: "/guides/land-share-buying-guide-dhaka",
      },
      {
        label: "Document Verification Checklist",
        to: "/guides/land-document-verification-checklist-bangladesh",
      },
      {
        label: "Land Share vs. Ready Flat",
        to: "/guides/land-share-vs-ready-flat-dhaka",
      },
    ],
  },
  {
    group: "Company & Office",
    links: [
      { label: "About Bin Zaman Group", to: "/about" },
      { label: "Office & Site Visit", to: "/contact" },
    ],
  },
] as const;

export const ATTRIBUTION_META = {
  author: SITE_INFO.editorialTeam,
  datePublished: SITE_INFO.datePublished,
  dateModified: SITE_INFO.dateModified,
} as const;
