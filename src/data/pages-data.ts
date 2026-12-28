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
    title: "Bin Zaman Group | Trusted Real Estate, Land Shares & Flats in Bangladesh",
    description:
      "Trusted real estate company in Bangladesh for residential land sales, Saf Kabla land shares, completed flat sales, buyer guides & consultations. Active project Al Qamar Palace in Zam Zam City, Dhaka (3km from Bosila Bridge): 5.5 Katha, 4 of 30 shares left at ৳4,70,000.",
    keywords:
      "Bangladesh Real Estate, Real Estate Company in Bangladesh, Trusted Real Estate Company in Bangladesh, Best Real Estate Developer Bangladesh, Popular Real Estate Company Dhaka, Land Sale Bangladesh, Land Share Bangladesh, Land Share Sell Dhaka, Flat Sale Bangladesh, Flat Sell Dhaka, Ready Flat Dhaka, Share Sell, Apartment Sale Bangladesh, Real Estate Guides Bangladesh, Real Estate Consultation Dhaka, Bin Zaman Group, Every Great future starts with land, Al Qamar Palace, Zam Zam City Dhaka, Bosila Bridge Land Share, Saf Kabla Registration, বাংলাদেশ রিয়েল এস্টেট, জমির শেয়ার বিক্রয়, ফ্ল্যাট বিক্রয় ঢাকা",
    schemaType: "Home",
    breadcrumbName: "Home",
  },
  "/projects/shuchona-model-town-land-share": {
    path: "/projects/shuchona-model-town-land-share",
    title: "Al Qamar Palace — Land Share & Flat Project in Zam Zam City, Dhaka | Bin Zaman Group",
    description:
      "Specs for Al Qamar Palace in Zam Zam City, Dhaka (3km from Bosila Bridge): 5.5 Katha North/South plot, 1,200 sq ft units, planned 10-storey apartment building (3 flats/floor), 25 & 30 ft roads, electricity, 4 of 30 land shares left at ৳4,70,000.",
    keywords:
      "Al Qamar Palace, Zam Zam City Dhaka, Bosila Bridge Land Share, 5.5 Katha Plot Dhaka, 1200 Sq Ft Flat Share, Land Share Sell Bangladesh, Flat Sell Dhaka, 4.7 Lakh Land Share Dhaka, Trusted Land Share Seller Dhaka, Bin Zaman Group Project",
    schemaType: "RealEstateListing",
    breadcrumbName: "Al Qamar Palace",
  },
  "/land-share-mohammadpur": {
    path: "/land-share-mohammadpur",
    title: "Real Estate, Land Share & Flat Consultation in Mohammadpur, Dhaka-1207 | Bin Zaman Group",
    description:
      "Explore residential land sales, Saf Kabla land shares, and flat sales with Bin Zaman Group in Mohammadpur, Dhaka-1207. Visit our House 10, Road 04, Shuchona Model Town office for guides & record checks.",
    keywords:
      "Real Estate Mohammadpur, Land Share Mohammadpur, Flat Sale Mohammadpur Dhaka, Apartments in Mohammadpur, Property Consultation Dhaka-1207, Trusted Real Estate Office Mohammadpur, Shuchona Model Town",
    schemaType: "LocalGuide",
    breadcrumbName: "Land Share Mohammadpur",
  },
  "/about": {
    path: "/about",
    title: "About Bin Zaman Group | Trusted Bangladeshi Real Estate Company",
    description:
      "Bin Zaman Group ('Every Great future starts with land' — প্রতিটি বড় ভবিষ্যতের শুরু জমি দিয়েই) is a trusted real estate company in Bangladesh offering land sales, land shares, completed flat sales, buyer guides, and consultations.",
    keywords:
      "Bin Zaman Group Dhaka, Trusted Real Estate Company in Bangladesh, Best Real Estate Company Bangladesh, Popular Land Share Seller Dhaka, Land Sale & Flat Sale Bangladesh, Every Great future starts with land, বাংলাদেশ বিশ্বস্ত রিয়েল এস্টেট কোম্পানি",
    schemaType: "About",
    breadcrumbName: "About",
  },
  "/contact": {
    path: "/contact",
    title: "Contact & Office Visit | Bin Zaman Group, Mohammadpur, Dhaka",
    description:
      "Visit Bin Zaman Group at House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207. Call or WhatsApp +880 1954-220792 or +880 1840-465778.",
    keywords:
      "Bin Zaman Group Contact, Shuchona Model Town Office, Mohammadpur Land Share Phone Number, Book Site Visit Dhaka",
    schemaType: "Contact",
    breadcrumbName: "Contact",
  },
  "/guides/land-share-buying-guide-dhaka": {
    path: "/guides/land-share-buying-guide-dhaka",
    title: "Land Share Buying Guide in Dhaka, Bangladesh | Bin Zaman Group",
    description:
      "Learn how Saf Kabla residential land shares work in Dhaka: undivided co-ownership, at-cost construction math, due diligence risks, and Bangla summary.",
    keywords:
      "Land Share Buying Guide Bangladesh, What is Land Share in Bangladesh, Saf Kabla Co-ownership Dhaka, At-Cost Construction Dhaka, জমির শেয়ার কেনার নিয়ম",
    schemaType: "Article",
    breadcrumbName: "Land Share Buying Guide",
  },
  "/guides/land-document-verification-checklist-bangladesh": {
    path: "/guides/land-document-verification-checklist-bangladesh",
    title: "Bangladesh Land Document Verification Checklist | Bin Zaman Group",
    description:
      "Educational checklist for checking land documents in Bangladesh: CS, SA, RS, and BS Khatiyan, Namjari Mutation, Bia Deeds, Mouza Map, and NEC review.",
    keywords:
      "Land Document Verification Bangladesh, CS SA RS BS Khatiyan Check, Namjari Mutation Guide, Bia Deed Chain Mouza Map NEC Bangladesh",
    schemaType: "Article",
    breadcrumbName: "Document Verification Checklist",
  },
  "/guides/land-share-vs-ready-flat-dhaka": {
    path: "/guides/land-share-vs-ready-flat-dhaka",
    title: "Land Share vs. Ready Flat in Dhaka | Bin Zaman Group Guide",
    description:
      "Compare residential land shares vs. ready flats in Dhaka across Saf Kabla deed ownership, upfront cost, design control, timeline, and buyer risks.",
    keywords:
      "Land Share vs Ready Flat Dhaka, Buy Flat vs Land Share Bangladesh, Mohammadpur Apartment Comparison, Dhaka Residential Property Guide",
    schemaType: "Article",
    breadcrumbName: "Land Share vs Ready Flat",
  },
  "/faq": {
    path: "/faq",
    title: "Bangladesh Real Estate, Land Share & Flat FAQ | Bin Zaman",
    description:
      "Answers in English & Bangla on Bangladesh real estate, Saf Kabla land shares, flat sales, Al Qamar Palace (৳4,70,000, Zam Zam City, Dhaka), and consultations.",
    keywords:
      "Bangladesh Real Estate FAQ, Land Sale & Land Share FAQ Bangladesh, Flat Sell FAQ Dhaka, Most Trusted Land Share Seller FAQ, Saf Kabla FAQ Bangla, Bin Zaman Group FAQ, জমির শেয়ার ও ফ্ল্যাট প্রশ্নোত্তর",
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
      "Separates initial land acquisition cost (e.g., ৳4,70,000 per share at Al Qamar Palace in Zam Zam City, Dhaka) from future building construction expenses.",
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
      "Walk the physical plot in Zam Zam City, Dhaka (3km from Bosila Bridge) with a licensed Amin or surveyor if desired and match 25 ft & 30 ft road frontage against the Mouza sheet.",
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
    question: "What does one land share include at Al Qamar Palace?",
    answer:
      "Each share transfers a registered 1/30th undivided ownership stake in Al Qamar Palace (5.5-katha North/South-facing residential plot at Zam Zam City, Dhaka, only 3km from Bosila Bridge; planned 10-storey building, 3 flats per floor of approx. 1,200 sq ft each, 25 ft & 30 ft roads, electricity connection) directly into your name via Saf Kabla deed.",
    lang: "en",
  },
  {
    question: "What is the price per share and current availability?",
    answer:
      "Each undivided land share in Al Qamar Palace (Zam Zam City, Dhaka — 3km from Bosila Bridge) is priced at ৳4,70,000. Out of 30 total shares in the 5.5-katha plot, 26 shares have been allocated and only 4 shares remain open.",
    lang: "en",
  },
  {
    question: "How is Saf Kabla deed registration completed for the remaining 4 shares?",
    answer:
      "Buyers inspect all survey and ownership records with independent legal counsel, finalize payment for their selected share at House 10, Road 04, and execute a direct Sub-Registry Saf Kabla deed in their own name.",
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
      "Multiple shares may be discussed during consultation depending on your family's unit requirement and current availability out of the 4 remaining shares.",
    lang: "en",
  },
  {
    question: "Are installment options available?",
    answer:
      "Payment scheduling and milestone options for the remaining 4 shares at ৳4,70,000 per share can be discussed directly during an office consultation at House 10, Road 04.",
    lang: "en",
  },
  {
    question: "Does Bin Zaman Group guarantee profit percentages or fixed resale returns?",
    answer:
      "No. We never promise guaranteed return percentages, artificial valuations, or inflated claims—we focus strictly on verifiable land records, registered deed ownership, and transparent execution.",
    lang: "en",
  },
  {
    question: "জমির শেয়ার কী এবং আল কামার প্যালেস (Al Qamar Palace) প্রকল্পে কীভাবে কাজ করে?",
    answer:
      "জমির শেয়ার হলো একটি আবাসিক প্লটের নির্দিষ্ট অংশের যৌথ কিন্তু আইনিভাবে নিবন্ধিত মালিকানা। জমজম সিটি, ঢাকায় (বসিলা ব্রিজ থেকে মাত্র ৩ কিলোমিটার দূরে) ৫.৫ কাঠার উত্তর/দক্ষিণমুখী আল কামার প্যালেস প্রকল্পটি ৩০টি শেয়ারে বিভক্ত—প্রতি ইউনিট ১,২০০ বর্গফুট, ভবিষ্যতে ১০ তলা বিল্ডিংয়ে প্রতি ফ্লোরে ৩টি ফ্ল্যাট, ২৫ ও ৩০ ফুট রোড এবং বিদ্যুৎ সংযোগসহ প্রতি শেয়ার ৳৪,৭০,০০০ টাকা। বর্তমানে মাত্র ৪টি শেয়ার বাকি রয়েছে এবং ক্রেতার নামে সরাসরি সাফ-কবলা দলিল হয়।",
    lang: "bn",
  },
  {
    question: "সাফ-কবলা দলিল ও নামজারি কবে এবং কীভাবে হয়?",
    answer:
      "সব নথিপত্র (সিএস, এসএ, আরএস, বিএস খতিয়ান ও বায়া দলিল) আইনজীবী দিয়ে যাচাই করে মূল্য পরিশোধের পর সাব-রেজিস্ট্রি অফিসে ক্রেতার নিজ নামে সরাসরি সাফ-কবলা দলিল রেজিস্ট্রি করা হয়।",
    lang: "bn",
  },
  {
    question: "বর্তমানে আল কামার প্যালেসের কয়টি শেয়ার খালি আছে এবং মূল্য কত?",
    answer:
      "আল কামার প্যালেস প্রকল্পের মোট ৩০টি শেয়ারের মধ্যে ২৬টি বুকিং সম্পন্ন হয়েছে এবং বর্তমানে মাত্র ৪টি শেয়ার খালি রয়েছে। প্রতি শেয়ারের মূল্য ৳৪,৭০,০০০ টাকা।",
    lang: "bn",
  },
  {
    question: "What services does Bin Zaman Group offer as a Bangladeshi real estate company?",
    answer:
      "Bin Zaman Group provides end-to-end real estate services in Bangladesh: project-wise residential land sales and Saf Kabla land share allocations first, completed residential flat and apartment sales after building construction, plus buyer guides, legal title verification, and property consultations.",
    lang: "en",
  },
  {
    question: "অফিস ও প্রকল্পের লোকেশন কোথায় এবং দেখার সময় কখন?",
    answer:
      "আল কামার প্যালেস প্রকল্পটি জমজম সিটি, ঢাকায় (বসিলা ব্রিজ থেকে মাত্র ৩ কিলোমিটার দূরে) অবস্থিত। নথিপত্র যাচাই ও সরাসরি ভিজিটের জন্য বিন জামান গ্রুপের অফিস: হাউস ১০, রোড ০৪, শুচনা মডেল টাউন, মোহাম্মদপুর, ঢাকা-১২০৭। শনিবার থেকে বৃহস্পতিবার সকাল ১০টা থেকে রাত ১০টা পর্যন্ত (শুক্রবার অ্যাপয়েন্টমেন্ট সাপেক্ষে) +880 1954-220792 নম্বরে যোগাযোগ করতে পারবেন।",
    lang: "bn",
  },
];

export const SITE_ROUTE_HUB = [
  {
    group: "Project & Local",
    links: [
      { label: "Homepage Overview", to: "/" },
      {
        label: "Al Qamar Palace (5.5 Katha)",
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
