import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const BASE_URL = "https://binzamangroup.vercel.app";
const DIST_DIR = path.resolve("dist");
const SERVER_ENTRY = path.resolve("dist/server/entry-server.js");

const ORGANIZATION_NODE = {
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  name: "Bin Zaman Group",
  slogan: "Where Groundwork Meets Greatness.",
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
    "Residential land share firm in Mohammadpur, Dhaka, offering Saf Kabla undivided land share ownership and document-first verification.",
  url: `${BASE_URL}/`,
  image: `${BASE_URL}/og-image.png`,
  telephone: "+880 1954-220792",
  email: "binzamangroup@gmail.com",
  priceRange: "৳3,50,000 per share",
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
      closes: "18:00",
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
  name: "Residential Land Share at Shuchona Model Town, Mohammadpur",
  description:
    "5 Katha residential plot in Shuchona Model Town, Mohammadpur, Dhaka-1207 divided into 30 undivided shares (5 sold, 25 remaining) at ৳3,50,000 per share with free registration for the first 10 buyers on full payment.",
  url: `${BASE_URL}/projects/shuchona-model-town-land-share`,
  image: `${BASE_URL}/og-image.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "House 10, Road 04, Shuchona Model Town, Mohammadpur",
    addressLocality: "Dhaka",
    postalCode: "1207",
    addressCountry: "BD",
  },
  offers: {
    "@type": "Offer",
    price: "350000",
    priceCurrency: "BDT",
    availability: "https://schema.org/InStock",
    seller: { "@id": `${BASE_URL}/#organization` },
  },
};

const ALL_FAQS = [
  {
    q: "What does one land share include at Shuchona Model Town?",
    a: "Each share transfers a registered 1/30th undivided ownership stake in the 5-katha residential plot at Shuchona Model Town, Mohammadpur, Dhaka-1207 directly into your name via Saf Kabla deed.",
  },
  {
    q: "What is the price per share and current availability?",
    a: "Each undivided land share is priced at ৳3,50,000. Out of 30 total shares in the 5-katha plot, 5 shares have been sold and 25 shares remain open.",
  },
  {
    q: "Who qualifies for the free land registration offer?",
    a: "The first 10 buyers who complete full payment of ৳3,50,000 per share receive free Sub-Registry registration for their undivided land share.",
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
    a: "Multiple shares may be discussed during consultation depending on your family's unit requirement and open share availability out of the 25 remaining shares.",
  },
  {
    q: "Are installment options available?",
    a: "Full payment is required to qualify for the first-10 free registration benefit. Alternative payment scheduling can be discussed directly at the Mohammadpur office.",
  },
  {
    q: "Does Bin Zaman Group guarantee profit percentages or fixed resale returns?",
    a: "No. We never promise guaranteed return percentages, artificial valuations, or inflated claims—we focus strictly on verifiable land records, registered deed ownership, and transparent execution.",
  },
  {
    q: "জমির শেয়ার কী এবং শুচনা মডেল টাউন প্রকল্পে কীভাবে কাজ করে?",
    a: "জমির শেয়ার হলো একটি আবাসিক প্লটের নির্দিষ্ট অংশের যৌথ কিন্তু আইনিভাবে নিবন্ধিত মালিকানা। মোহাম্মদপুরের শুচনা মডেল টাউনে ৫ কাঠার প্লটটি ৩০টি শেয়ারে বিভক্ত, যেখানে প্রতি শেয়ার ৳৩,৫০,০০০ টাকা এবং ক্রেতার নামে সরাসরি সাফ-কবলা দলিল হয়।",
  },
  {
    q: "সাফ-কবলা দলিল ও নামজারি কবে এবং কীভাবে হয়?",
    a: "সব নথিপত্র আইনজীবী দিয়ে যাচাই করে মূল্য পরিশোধের পর সাব-রেজিস্ট্রি অফিসে ক্রেতার নিজ নামে সরাসরি সাফ-কবলা দলিল রেজিস্ট্রি করা হয়।",
  },
  {
    q: "প্রথম ১০ জন ক্রেতার জন্য ফ্রি রেজিস্ট্রেশন কীভাবে পাওয়া যাবে?",
    a: "সম্পূর্ণ মূল্য (প্রতি শেয়ার ৳৩,৫০,০০০ টাকা) এককালীন পরিশোধকারী প্রথম ১০ জন ক্রেতা কোনোরকম অতিরিক্ত রেজিস্ট্রেশন ফি ছাড়াই সরাসরি জমির শেয়ার রেজিস্ট্রি সুবিধা পাবেন।",
  },
  {
    q: "অফিস কোথায় এবং সরাসরি জমি ও কাগজপত্র দেখার সময় কখন?",
    a: "বিন জামান গ্রুপের অফিস হাউস ১০, রোড ০৪, শুচনা মডেল টাউন, মোহাম্মদপুর, ঢাকা-১২০৭। শনিবার থেকে বৃহস্পতিবার সকাল ১০টা থেকে সন্ধ্যা ৬টা পর্যন্ত (শুক্রবার অ্যাপয়েন্টমেন্ট সাপেক্ষে) +880 1954-220792 নম্বরে যোগাযোগ করে সরাসরি প্লট দেখতে পারবেন।",
  },
];

const ROUTES = [
  {
    path: "/",
    title: "Bin Zaman Group | Residential Land Shares in Mohammadpur, Dhaka",
    description:
      "Bin Zaman Group offers registered residential land shares in a 5-katha plot at Shuchona Model Town, Mohammadpur, Dhaka-1207. 30 total shares (5 sold, 25 remaining) at ৳3,50,000 per share, with free registration for first 10 buyers.",
    keywords:
      "Bin Zaman Group, Land Share Bangladesh, Land Share Mohammadpur Dhaka, Shuchona Model Town Land Share, 5 Katha Plot Dhaka-1207, Saf Kabla Registration",
    breadcrumbs: [{ name: "Home", url: `${BASE_URL}/` }],
    extraNodes: [
      LISTING_NODE,
      {
        "@type": "FAQPage",
        mainEntity: ALL_FAQS.slice(0, 6).map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  },
  {
    path: "/projects/shuchona-model-town-land-share",
    title:
      "Shuchona Model Town 5 Katha Residential Land Share | Bin Zaman Group",
    description:
      "Full specs for Bin Zaman Group's 5-katha residential land share project at Shuchona Model Town, Mohammadpur, Dhaka-1207: 30 total shares, 5 sold, 25 remaining at ৳3,50,000, free registration for first 10 buyers.",
    keywords:
      "Shuchona Model Town Land Share, Mohammadpur 5 Katha Plot Share, 3.5 Lakh Land Share Dhaka, Bin Zaman Group Project",
    breadcrumbs: [
      { name: "Home", url: `${BASE_URL}/` },
      {
        name: "Shuchona Model Town Land Share",
        url: `${BASE_URL}/projects/shuchona-model-town-land-share`,
      },
    ],
    extraNodes: [
      LISTING_NODE,
      {
        "@type": "HowTo",
        name: "How to Inspect and Register a Shuchona Model Town Land Share",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Visit the plot",
            text: "Inspect House 10, Road 04 & the 5-katha residential land in Shuchona Model Town, Mohammadpur.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Verify records",
            text: "Audit CS, SA, RS, BS/BRSA khatians, Namjari, and Bia deeds with your own lawyer.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Register share",
            text: "Complete share payment; first 10 full-payment buyers receive free Sub-Registry registration.",
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: "Plan construction",
            text: "Co-owners approve architectural drawings and execute residential construction jointly.",
          },
        ],
      },
    ],
  },
  {
    path: "/land-share-mohammadpur",
    title:
      "Land Share in Mohammadpur, Dhaka | Shuchona Model Town Guide | Bin Zaman Group",
    description:
      "Local authority guide for residential land shares in Mohammadpur & Shuchona Model Town, Dhaka-1207: why Dhaka families evaluate Mohammadpur plots and how our on-site office works.",
    keywords:
      "Land Share Mohammadpur, Property in Mohammadpur Dhaka, Apartments in Mohammadpur, Shuchona Model Town Residential Plot",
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
        headline: "Residential Land Share in Mohammadpur & Shuchona Model Town",
        datePublished: "2026-12-06",
        dateModified: "2026-12-07",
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
    title: "About Bin Zaman Group | Mohammadpur, Dhaka Real Estate Firm",
    description:
      "Bin Zaman Group (Where Groundwork Meets Greatness — সঠিক ভিত্তি, বড় ভবিষ্যৎ) is a Dhaka, Bangladesh residential land share firm anchored in Shuchona Model Town, Mohammadpur.",
    keywords:
      "Bin Zaman Group Dhaka, Bin Zaman Group Mohammadpur, About Bin Zaman Group, Real Estate Bangladesh",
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
    title: "Contact & Office Visit | Bin Zaman Group, Mohammadpur, Dhaka",
    description:
      "Visit Bin Zaman Group at House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207. Call or WhatsApp +880 1954-220792 to book a plot walk and document inspection.",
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
    title:
      "Land Share Buying Guide in Dhaka, Bangladesh (Saf Kabla & Construction) | Bin Zaman Group",
    description:
      "Pillar guide to buying a residential land share in Dhaka, Bangladesh: Saf Kabla co-ownership deed mechanics, at-cost construction math concepts, risks to verify, and Bangla summary.",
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
        dateModified: "2026-12-07",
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
    title:
      "Land Document Verification Checklist in Bangladesh (CS, SA, RS, BS & Namjari) | Bin Zaman Group",
    description:
      "Educational checklist covering CS, SA, RS, and BS Khatiyan survey records, Mutation (Namjari), Bia Deed chains, Mouza Maps, and Sub-Registry Non-Encumbrance Certificates (NEC).",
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
        headline: "Land Document Verification Checklist in Bangladesh",
        datePublished: "2026-12-06",
        dateModified: "2026-12-07",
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
    title:
      "Land Share vs. Ready Flat in Dhaka: Structural Comparison | Bin Zaman Group",
    description:
      "Compare residential land share ownership vs. buying a ready developer flat in Dhaka across Saf Kabla ownership, upfront cost, build control, timeline, and verification considerations.",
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
        dateModified: "2026-12-07",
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
    title: "Frequently Asked Questions (English & Bangla) | Bin Zaman Group",
    description:
      "12 standalone answers in English and Bangla on Bin Zaman Group's 5-katha residential land share project at Shuchona Model Town, Mohammadpur, Dhaka-1207.",
    keywords:
      "Land Share FAQ Bangladesh, Shuchona Model Town Questions, Saf Kabla FAQ Bangla, Bin Zaman Group FAQ",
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
          inLanguage: "en",
          publisher: { "@id": `${BASE_URL}/#organization` },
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
          dateModified: "2026-12-07",
          isPartOf: { "@id": `${BASE_URL}/#website` },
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
