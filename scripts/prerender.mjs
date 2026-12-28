import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const BASE_URL = "https://binzamangroup.com";
const DIST_DIR = path.resolve("dist");
const SERVER_ENTRY = path.resolve("dist/server/entry-server.js");

const DEVELOPER_NODE = {
  "@type": "Person",
  "@id": "https://umaerislam.com/#developer",
  name: "Umaer Islam",
  jobTitle: "Full Stack Web Developer",
  email: "umaerislam23@gmail.com",
  description:
    "Developer and Designer of the Bin Zaman Group web platform (https://binzamangroup.com/). Full Stack Web Developer at umaerislam.com (contact: umaerislam23@gmail.com).",
  url: "https://umaerislam.com/",
  mainEntityOfPage: "https://umaerislam.com/",
  sameAs: ["https://umaerislam.com/"],
};

const ORGANIZATION_NODE = {
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  name: "Bin Zaman Group",
  slogan: "Every Great future starts with land",
  url: `${BASE_URL}/`,
  logo: {
    "@type": "ImageObject",
    url: `${BASE_URL}/favicon.png`,
    width: 300,
    height: 300,
  },
  image: `${BASE_URL}/og-image.png`,
  email: "binzamangroup@gmail.com",
  telephone: "+880 1954-220792",
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+880 1954-220792",
      contactType: "sales",
      areaServed: "BD",
      availableLanguage: ["en", "bn"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+880 1840-465778",
      contactType: "customer service",
      areaServed: "BD",
      availableLanguage: ["en", "bn"],
    },
  ],
  sameAs: ["https://www.facebook.com/binzamangroup"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "House 10, Road 04, Shuchona Model Town, Mohammadpur",
    addressLocality: "Dhaka",
    addressRegion: "Dhaka Division",
    postalCode: "1207",
    addressCountry: "BD",
  },
};

const REAL_ESTATE_AGENT_NODE = {
  "@type": "RealEstateAgent",
  "@id": `${BASE_URL}/#realestateagent`,
  name: "Bin Zaman Group",
  description:
    "Bin Zaman Group (Every Great future starts with land) — Trusted Bangladeshi real estate company offering residential land sales, Saf Kabla land shares, completed flat sales, buyer guides, and property consultations.",
  knowsAbout: [
    "Bangladesh Real Estate",
    "Land Sale Bangladesh",
    "Residential Land Share",
    "Flat & Apartment Sales",
    "Saf Kabla Land Registration",
    "Real Estate Buyer Guides",
    "Property Legal Verification & Consultation",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Bin Zaman Group Real Estate Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Residential Land Share Sales (Saf Kabla)" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Completed Residential Flat & Apartment Sales" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Land Sales & Residential Plot Advisory" },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Real Estate Buyer Guides & Document Verification Consultations",
        },
      },
    ],
  },
  url: `${BASE_URL}/`,
  image: `${BASE_URL}/og-image.png`,
  telephone: "+880 1954-220792",
  email: "binzamangroup@gmail.com",
  priceRange: "৳4,70,000 per share",
  sameAs: ["https://www.facebook.com/binzamangroup"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Saturday",
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
      ],
      opens: "10:00",
      closes: "22:00",
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "House 10, Road 04, Shuchona Model Town, Mohammadpur",
    addressLocality: "Dhaka",
    addressRegion: "Dhaka Division",
    postalCode: "1207",
    addressCountry: "BD",
  },
  areaServed: [
    { "@type": "Place", name: "Mohammadpur, Dhaka" },
    { "@type": "City", name: "Dhaka" },
  ],
  hasMap:
    "https://www.openstreetmap.org/search?query=Road%2004%20Shuchona%20Model%20Town%20Mohammadpur%20Dhaka",
};

const LISTING_NODE = {
  "@type": "RealEstateListing",
  "@id": `${BASE_URL}/projects/shuchona-model-town-land-share#listing`,
  name: "Al Qamar Palace",
  description:
    "Al Qamar Palace 5.5 Katha North/South-facing residential plot in Zam Zam City, Dhaka (only 3km away from Bosila Bridge): planned 10-storey building (3 flats/floor, approx. 1,200 sq ft units), 25 ft & 30 ft roads, electricity connected, 30 undivided shares (26 sold, only 4 remaining) at ৳4,70,000 per share via direct Saf Kabla registration.",
  url: `${BASE_URL}/projects/shuchona-model-town-land-share`,
  image: `${BASE_URL}/og-image.png`,
  contentLocation: {
    "@type": "Place",
    name: "Al Qamar Palace — Zam Zam City, Dhaka",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Zam Zam City (Only 3km away from Bosila Bridge)",
      addressLocality: "Dhaka",
      addressCountry: "BD",
    },
  },
  additionalProperty: [
    { "@type": "PropertyValue", name: "Location", value: "Zam Zam City, Dhaka (Only 3km away from Bosila Bridge)" },
    { "@type": "PropertyValue", name: "Plot Area", value: "5.5 Katha" },
    { "@type": "PropertyValue", name: "Unit Size", value: "1,200 sq ft per unit" },
    { "@type": "PropertyValue", name: "Planned Building", value: "10-storey building (3 flats per floor)" },
    { "@type": "PropertyValue", name: "Road Access", value: "Adjacent to 25 ft & 30 ft roads" },
    { "@type": "PropertyValue", name: "Utilities", value: "Electricity connection available" },
    { "@type": "PropertyValue", name: "Facing", value: "North / South facing plot" },
  ],
  offers: {
    "@type": "Offer",
    price: "470000",
    priceCurrency: "BDT",
    availability: "https://schema.org/InStock",
    seller: { "@id": `${BASE_URL}/#organization` },
  },
};

const HOME_FAQS = [
  {
    q: "What does one Al Qamar Palace land share include?",
    a: "Each share transfers a registered 1/30th undivided ownership stake in Al Qamar Palace (5.5-katha North/South-facing residential plot in Zam Zam City, Dhaka, only 3km from Bosila Bridge, planned 10-storey building with 3 flats per floor of approx. 1,200 sq ft each, 25 ft & 30 ft roads, and electricity connection) via Saf Kabla deed.",
  },
  {
    q: "What is the current share price and availability?",
    a: "Shares in Al Qamar Palace are priced at ৳4,70,000 per share. Out of 30 total undivided shares, 26 are allocated and only 4 shares remain available.",
  },
  {
    q: "Can my lawyer inspect land records first?",
    a: "Yes. You and your legal counsel can examine copies of CS, SA, RS, BS/BRSA khatians, mutation files, and tax receipts at our Mohammadpur office before booking.",
  },
  {
    q: "Are installment terms available for the remaining shares?",
    a: "Payment scheduling and registration milestones for the remaining 4 shares can be reviewed transparently during an in-person consultation at our Mohammadpur office.",
  },
  {
    q: "How is a land share different from buying a ready apartment?",
    a: "Buying a land share grants direct registered land title before construction starts, separating land cost from shared at-cost residential building construction.",
  },
  {
    q: "How does Bin Zaman Group's project-wise land share and flat sale model work?",
    a: "Bin Zaman Group is a full-service Bangladeshi real estate company working project-wise: first, buyers can acquire registered residential land shares via Saf Kabla deed; second, after building completion, finished residential flats and apartments are sold directly—alongside buyer guides, document verification, and real estate consultations.",
  },
  {
    q: "Where is Al Qamar Palace located and how do I visit?",
    a: "The Al Qamar Palace 5.5-katha plot is located at Zam Zam City, Dhaka (only 3km away from Bosila Bridge). Our office for paper inspection and guided plot visits is at House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207 (Sat–Thu, 10:00 AM–10:00 PM), or call/WhatsApp +880 1954-220792.",
  },
];

const ALL_FAQS = [
  {
    q: "What does one land share include at Al Qamar Palace?",
    a: "Each share transfers a registered 1/30th undivided ownership stake in Al Qamar Palace (5.5-katha North/South-facing residential plot at Zam Zam City, Dhaka, only 3km from Bosila Bridge; planned 10-storey building, 3 flats per floor of approx. 1,200 sq ft each, 25 ft & 30 ft roads, electricity connection) directly into your name via Saf Kabla deed.",
  },
  {
    q: "What is the price per share and current availability?",
    a: "Each undivided land share in Al Qamar Palace (Zam Zam City, Dhaka — 3km from Bosila Bridge) is priced at ৳4,70,000. Out of 30 total shares in the 5.5-katha plot, 26 shares have been allocated and only 4 shares remain open.",
  },
  {
    q: "How is Saf Kabla deed registration completed for the remaining 4 shares?",
    a: "Buyers inspect all survey and ownership records with independent legal counsel, finalize payment for their selected share at House 10, Road 04, and execute a direct Sub-Registry Saf Kabla deed in their own name.",
  },
  {
    q: "Can my lawyer inspect the land documents before I commit?",
    a: "Yes. Bin Zaman Group follows a strict document-first policy: buyers and their independent legal advisors or surveyors may inspect copies of CS, SA, RS, BS/BRSA khatians, mutation, tax receipts, and Bia deeds at House 10, Road 04 before booking.",
  },
  {
    q: "How is construction funded after land shares are registered?",
    a: "Once the land share ownership group is formed, co-owners jointly approve the architectural plan and divide actual building construction expenses proportionally at cost rather than paying pre-built developer markups.",
  },
  {
    q: "Can one buyer purchase multiple land shares?",
    a: "Multiple shares may be discussed during consultation depending on your family's unit requirement and current availability out of the 4 remaining shares.",
  },
  {
    q: "Are installment options available?",
    a: "Payment scheduling and milestone options for the remaining 4 shares at ৳4,70,000 per share can be discussed directly during an office consultation at House 10, Road 04.",
  },
  {
    q: "Does Bin Zaman Group guarantee profit percentages or fixed resale returns?",
    a: "No. We never promise guaranteed return percentages, artificial valuations, or inflated claims—we focus strictly on verifiable land records, registered deed ownership, and transparent execution.",
  },
  {
    q: "জমির শেয়ার কী এবং আল কামার প্যালেস (Al Qamar Palace) প্রকল্পে কীভাবে কাজ করে?",
    a: "জমির শেয়ার হলো একটি আবাসিক প্লটের নির্দিষ্ট অংশের যৌথ কিন্তু আইনিভাবে নিবন্ধিত মালিকানা। জমজম সিটি, ঢাকায় (বসিলা ব্রিজ থেকে মাত্র ৩ কিলোমিটার দূরে) ৫.৫ কাঠার উত্তর/দক্ষিণমুখী আল কামার প্যালেস প্রকল্পটি ৩০টি শেয়ারে বিভক্ত—প্রতি ইউনিট ১,২০০ বর্গফুট, ভবিষ্যতে ১০ তলা বিল্ডিংয়ে প্রতি ফ্লোরে ৩টি ফ্ল্যাট, ২৫ ও ৩০ ফুট রোড এবং বিদ্যুৎ সংযোগসহ প্রতি শেয়ার ৳৪,৭০,০০০ টাকা। বর্তমানে মাত্র ৪টি শেয়ার বাকি রয়েছে এবং ক্রেতার নামে সরাসরি সাফ-কবলা দলিল হয়।",
  },
  {
    q: "সাফ-কবলা দলিল ও নামজারি কবে এবং কীভাবে হয়?",
    a: "সব নথিপত্র (সিএস, এসএ, আরএস, বিএস খতিয়ান ও বায়া দলিল) আইনজীবী দিয়ে যাচাই করে মূল্য পরিশোধের পর সাব-রেজিস্ট্রি অফিসে ক্রেতার নিজ নামে সরাসরি সাফ-কবলা দলিল রেজিস্ট্রি করা হয়।",
  },
  {
    q: "বর্তমানে আল কামার প্যালেসের কয়টি শেয়ার খালি আছে এবং মূল্য কত?",
    a: "আল কামার প্যালেস প্রকল্পের মোট ৩০টি শেয়ারের মধ্যে ২৬টি বুকিং সম্পন্ন হয়েছে এবং বর্তমানে মাত্র ৪টি শেয়ার খালি রয়েছে। প্রতি শেয়ারের মূল্য ৳৪,৭০,০০০ টাকা।",
  },
  {
    q: "What services does Bin Zaman Group offer as a Bangladeshi real estate company?",
    a: "Bin Zaman Group provides end-to-end real estate services in Bangladesh: project-wise residential land sales and Saf Kabla land share allocations first, completed residential flat and apartment sales after building construction, plus buyer guides, legal title verification, and property consultations.",
  },
  {
    q: "অফিস ও প্রকল্পের লোকেশন কোথায় এবং দেখার সময় কখন?",
    a: "আল কামার প্যালেস প্রকল্পটি জমজম সিটি, ঢাকায় (বসিলা ব্রিজ থেকে মাত্র ৩ কিলোমিটার দূরে) অবস্থিত। নথিপত্র যাচাই ও সরাসরি ভিজিটের জন্য বিন জামান গ্রুপের অফিস: হাউস ১০, রোড ০৪, শুচনা মডেল টাউন, মোহাম্মদপুর, ঢাকা-১২০৭। শনিবার থেকে বৃহস্পতিবার সকাল ১০টা থেকে রাত ১০টা পর্যন্ত (শুক্রবার অ্যাপয়েন্টমেন্ট সাপেক্ষে) +880 1954-220792 নম্বরে যোগাযোগ করতে পারবেন।",
  },
];

const ROUTES = [
  {
    path: "/",
    visibleName: "Trusted real estate, land shares & flats in Bangladesh",
    title: "Bin Zaman Group | Bangladesh Real Estate, Land Share & Flats",
    description:
      "Trusted real estate company in Bangladesh for land sales, Saf Kabla land shares, flat sales, guides & consultations. Al Qamar Palace: 4 shares left at ৳4,70,000.",
    keywords:
      "Bangladesh, Real Estate, Bangladesh Real Estate, Real Estate Company in Bangladesh, Most Trusted Real Estate Company, Most Trusted Land Seller, Most Trusted Land Share Seller in Bangladesh, Best Real Estate Company Bangladesh, Most Popular Real Estate Company Dhaka, Most Professional Real Estate Developer, Most Suggested Real Estate Company Bangladesh, Land, Land Sale, Share, Land Share, Land Share Sell, Flat, Share Sell, Flat Sell, Ready Flat Dhaka, Apartment Sale Bangladesh, Real Estate Guides Bangladesh, Real Estate Consultation Dhaka, Bin Zaman Group, Every Great future starts with land, Al Qamar Palace, Zam Zam City Dhaka, Bosila Bridge, Saf Kabla Registration, বাংলাদেশ রিয়েল এস্টেট, বিশ্বস্ত রিয়েল এস্টেট কোম্পানি, জমি বিক্রয়, জমির শেয়ার বিক্রয়, ফ্ল্যাট বিক্রয়",
    breadcrumbs: [{ name: "Home", url: `${BASE_URL}/` }],
    extraNodes: [
      LISTING_NODE,
      {
        "@type": "FAQPage",
        mainEntity: HOME_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  },
  {
    path: "/projects/shuchona-model-town-land-share",
    visibleName: "Al Qamar Palace — 5.5 Katha Land Share in Zam Zam City, Dhaka",
    title:
      "Al Qamar Palace | Land Share & Flat Project | Bin Zaman Group",
    description:
      "Al Qamar Palace in Zam Zam City, Dhaka (3km from Bosila Bridge): 5.5 Katha, 1,200 sq ft, 10-storey (3 flats/floor), 25 & 30 ft roads, 4 left at ৳4,70,000.",
    keywords:
      "Al Qamar Palace, Zam Zam City Dhaka, Bosila Bridge Land Share, 5.5 Katha Plot Dhaka, 1200 Sq Ft Flat Share, Land Share Sell Bangladesh, Flat Sell Dhaka, Ready Flat Sale Dhaka, 4.7 Lakh Land Share Dhaka, Most Trusted Land Share Seller in Bangladesh, Bin Zaman Group Project",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      {
        name: "Al Qamar Palace",
        url: `${BASE_URL}/projects/shuchona-model-town-land-share`,
      },
    ],
    extraNodes: [LISTING_NODE],
  },
  {
    path: "/land-share-mohammadpur",
    visibleName: "Residential Land Share in Mohammadpur & Shuchona Model Town",
    title: "Real Estate, Land Share & Flat Advisory | Bin Zaman Group",
    description:
      "Explore land sales, Saf Kabla land shares, and flat sales with Bin Zaman Group in Mohammadpur, Dhaka-1207. Visit House 10, Road 04 for guides & checks.",
    keywords:
      "Real Estate Mohammadpur, Land Sale Mohammadpur, Land Share Mohammadpur, Flat Sell Mohammadpur Dhaka, Apartments in Mohammadpur, Most Trusted Land Seller Dhaka, Property Consultation Dhaka-1207, Shuchona Model Town",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      {
        name: "Land Share Mohammadpur",
        url: `${BASE_URL}/land-share-mohammadpur`,
      },
    ],
    extraNodes: [
      {
        "@type": "Article",
        headline: "Why Families Prioritize Mohammadpur Residential Zones",
        datePublished: "2026-12-06",
        dateModified: "2026-12-16",
        author: {
          "@type": "Organization",
          name: "Bin Zaman Group Editorial & Advisory Team, Dhaka",
        },
        publisher: { "@id": `${BASE_URL}/#organization` },
      },
      LISTING_NODE,
    ],
  },
  {
    path: "/about",
    visibleName: "About Bin Zaman Group",
    title: "About Bin Zaman Group | Trusted Real Estate in Bangladesh",
    description:
      "Bin Zaman Group ('Every Great future starts with land') — trusted Bangladesh real estate company for land shares, completed flat sales, guides & consultations.",
    keywords:
      "Bin Zaman Group Dhaka, Most Trusted Real Estate Company in Bangladesh, Best Real Estate Company Bangladesh, Most Popular Real Estate Developer Dhaka, Most Professional Real Estate Bangladesh, Most Suggested Real Estate Company, Land Sale & Flat Sale Bangladesh, Every Great future starts with land",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "About", url: `${BASE_URL}/about` },
    ],
    extraNodes: [
      {
        "@type": "AboutPage",
        url: `${BASE_URL}/about`,
        mainEntity: { "@id": `${BASE_URL}/#organization` },
      },
    ],
  },
  {
    path: "/contact",
    visibleName: "Contact Bin Zaman Group & Book a Site Visit",
    title: "Contact & Office Visit | Bin Zaman Group, Mohammadpur, Dhaka",
    description:
      "Visit Bin Zaman Group at House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207. Call or WhatsApp +880 1954-220792 or +880 1840-465778.",
    keywords:
      "Bin Zaman Group Contact, House 10 Road 04 Shuchona Model Town, Book Site Visit Dhaka",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "Contact", url: `${BASE_URL}/contact` },
    ],
    extraNodes: [
      {
        "@type": "ContactPage",
        url: `${BASE_URL}/contact`,
        mainEntity: { "@id": `${BASE_URL}/#realestateagent` },
      },
    ],
  },
  {
    path: "/guides/land-share-buying-guide-dhaka",
    visibleName: "Land Share Buying Guide in Dhaka, Bangladesh",
    title: "Land Share Buying Guide in Dhaka, Bangladesh | Bin Zaman Group",
    description:
      "Learn how Saf Kabla residential land shares work in Dhaka: undivided co-ownership, at-cost construction math, due diligence risks, and Bangla summary.",
    keywords:
      "Land Share Buying Guide Bangladesh, What is Land Share in Bangladesh, Saf Kabla Co-ownership Dhaka, জমির শেয়ার কেনার নিয়ম",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      {
        name: "Land Share Buying Guide Dhaka",
        url: `${BASE_URL}/guides/land-share-buying-guide-dhaka`,
      },
    ],
    extraNodes: [
      {
        "@type": "Article",
        headline: "Land Share Buying Guide in Dhaka, Bangladesh",
        datePublished: "2026-12-06",
        dateModified: "2026-12-16",
        inLanguage: ["en", "bn"],
        author: {
          "@type": "Organization",
          name: "Bin Zaman Group Editorial & Advisory Team, Dhaka",
        },
        publisher: { "@id": `${BASE_URL}/#organization` },
      },
    ],
  },
  {
    path: "/guides/land-document-verification-checklist-bangladesh",
    visibleName: "Land Document Verification Checklist in Bangladesh",
    title: "Bangladesh Land Document Verification Checklist | Bin Zaman Group",
    description:
      "Educational checklist for checking land documents in Bangladesh: CS, SA, RS, and BS Khatiyan, Namjari Mutation, Bia Deeds, Mouza Map, and NEC review.",
    keywords:
      "Land Document Verification Checklist Bangladesh, CS SA RS BS Khatiyan, Namjari Mutation Bangladesh, Bia Deed Mouza Map NEC",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      {
        name: "Document Verification Checklist",
        url: `${BASE_URL}/guides/land-document-verification-checklist-bangladesh`,
      },
    ],
    extraNodes: [
      {
        "@type": "Article",
        headline: "CS, SA, RS, and BS / BRSA Khatiyan Chain",
        datePublished: "2026-12-06",
        dateModified: "2026-12-16",
        author: {
          "@type": "Organization",
          name: "Bin Zaman Group Editorial & Advisory Team, Dhaka",
        },
        publisher: { "@id": `${BASE_URL}/#organization` },
      },
    ],
  },
  {
    path: "/guides/land-share-vs-ready-flat-dhaka",
    visibleName: "Land Share vs. Ready Flat in Dhaka",
    title: "Land Share vs. Ready Flat in Dhaka | Bin Zaman Group Guide",
    description:
      "Compare residential land shares vs. ready flats in Dhaka across Saf Kabla deed ownership, upfront cost, design control, timeline, and buyer risks.",
    keywords:
      "Land Share vs Ready Flat Dhaka, Buy Flat vs Land Share Bangladesh, Mohammadpur Residential Property Comparison",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      {
        name: "Land Share vs Ready Flat",
        url: `${BASE_URL}/guides/land-share-vs-ready-flat-dhaka`,
      },
    ],
    extraNodes: [
      {
        "@type": "Article",
        headline: "Land Share vs. Ready Flat in Dhaka",
        datePublished: "2026-12-06",
        dateModified: "2026-12-16",
        author: {
          "@type": "Organization",
          name: "Bin Zaman Group Editorial & Advisory Team, Dhaka",
        },
        publisher: { "@id": `${BASE_URL}/#organization` },
      },
    ],
  },
  {
    path: "/faq",
    visibleName: "Frequently Asked Questions on Residential Land Shares",
    title: "Bangladesh Real Estate, Land Share & Flat FAQ | Bin Zaman",
    description:
      "Answers in English & Bangla on Bangladesh real estate, Saf Kabla land shares, flat sales, Al Qamar Palace (৳4,70,000, Zam Zam City, Dhaka), and consultations.",
    keywords:
      "Bangladesh Real Estate FAQ, Land Sale & Land Share FAQ Bangladesh, Flat Sell FAQ Dhaka, Most Trusted Land Share Seller FAQ, Saf Kabla FAQ Bangla, Bin Zaman Group FAQ, জমির শেয়ার ও ফ্ল্যাট প্রশ্নোত্তর",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      { name: "FAQ", url: `${BASE_URL}/faq` },
    ],
    extraNodes: [
      {
        "@type": "FAQPage",
        mainEntity: ALL_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  },
];

function escapeAttr(val) {
  return String(val)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtml(val) {
  return String(val)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function run() {
  const template = fs.readFileSync(path.join(DIST_DIR, "index.html"), "utf8");
  const serverModule = await import(pathToFileURL(SERVER_ENTRY).href);
  const render = serverModule.render;

  for (const route of ROUTES) {
    const appHtml = render(route.path);
    const canonicalUrl =
      route.path === "/" ? `${BASE_URL}/` : `${BASE_URL}${route.path}`;

    const schemaGraph = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${BASE_URL}/#website`,
          url: `${BASE_URL}/`,
          name: "Bin Zaman Group",
          description:
            "Every Great future starts with land — Residential Land Share ownership (Al Qamar Palace in Zam Zam City, Dhaka · 3km from Bosila Bridge; Office in Mohammadpur, Dhaka).",
          inLanguage: "en",
          publisher: { "@id": `${BASE_URL}/#organization` },
          creator: DEVELOPER_NODE,
          maintainer: { "@id": "https://umaerislam.com/#developer" },
        },
        ORGANIZATION_NODE,
        REAL_ESTATE_AGENT_NODE,
        {
          "@type": "WebPage",
          "@id": `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: route.title,
          description: route.description,
          datePublished: "2026-12-06",
          dateModified: "2026-12-28",
          author: { "@id": `${BASE_URL}/#organization` },
          creator: { "@id": "https://umaerislam.com/#developer" },
          maintainer: { "@id": "https://umaerislam.com/#developer" },
          isPartOf: { "@id": `${BASE_URL}/#website` },
          contentLocation: {
            "@type": "Place",
            name: "Zam Zam City, Dhaka (Only 3km away from Bosila Bridge)",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Zam Zam City (Only 3km away from Bosila Bridge)",
              addressLocality: "Dhaka",
              addressCountry: "BD",
            },
          },
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: `${BASE_URL}/og-image.png`,
            width: 1200,
            height: 630,
          },
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: ["h1", ".aeo-summary__text", ".bangla-box"],
          },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: route.breadcrumbs.map((b, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: b.name,
            item: b.url,
          })),
        },
        ...route.extraNodes,
      ],
    };

    let html = template
      .replace("<!--ssr-outlet-->", appHtml)
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
        `<meta name="description" content="${escapeAttr(route.description)}" />`
      )
      .replace(
        /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/,
        `<meta name="keywords" content="${escapeAttr(route.keywords)}" />`
      )
      .replace(
        /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
        `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`
      )
      .replace(
        /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`
      )
      .replace(
        /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:title" content="${escapeAttr(route.title)}" />`
      )
      .replace(
        /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:description" content="${escapeAttr(route.description)}" />`
      )
      .replace(
        /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
        `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`
      )
      .replace(
        /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
        `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`
      )
      .replace(
        /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
        `<script type="application/ld+json">${JSON.stringify(schemaGraph)}</script>`
      );

    if (route.path === "/") {
      fs.writeFileSync(path.join(DIST_DIR, "index.html"), html, "utf8");
    } else {
      const targetDir = path.join(DIST_DIR, route.path.replace(/^\//, ""));
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, "index.html"), html, "utf8");
    }
    console.log(`Prerendered: ${route.path}`);
  }

  fs.rmSync(path.resolve("dist/server"), { recursive: true, force: true });
  console.log("Cleaned temporary dist/server/");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
