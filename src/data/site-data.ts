export interface ProjectRow {
  label: string;
  detail: string;
  value: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  timing: string;
}

export interface DocumentItem {
  name: string;
  purpose: string;
  status: string;
}

export interface QuestionItem {
  question: string;
  answer: string;
  lang?: "en" | "bn";
}

export const SITE_INFO = {
  brandName: "Bin Zaman Group",
  tagline: "Every Great future starts with land",
  taglineBn: "প্রতিটি বড় ভবিষ্যতের শুরু জমি দিয়েই",
  siteUrl: "https://binzamangroup.com",
  editorialTeam: "Bin Zaman Group Editorial & Advisory Team, Dhaka",
  datePublished: "2026-12-06",
  dateModified: "2026-12-28",
  projectName: "Al Qamar Palace",
  projectLocation: "Zam Zam City, Dhaka",
  projectLandmark: "Only 3km away from Bosila Bridge",
  locationShort: "Zam Zam City, Dhaka (3km from Bosila Bridge)",
  unitSize: "1,200 sq ft",
  roadAccess: "25 ft & 30 ft Roads",
  buildingPlan: "10-Storey · 3 Flats/Floor",
  facing: "North / South Facing",
  utilities: "Electricity Available",
  officeAddress:
    "House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207, Bangladesh",
  directionsUrl:
    "https://www.openstreetmap.org/search?query=Road%2004%20Shuchona%20Model%20Town%20Mohammadpur%20Dhaka",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Shuchona%20Model%20Town,Mohammadpur,Dhaka-1207&t=&z=15&ie=UTF8&iwloc=&output=embed",
  phoneDisplay: "+880 1954-220792",
  phoneHref: "tel:+8801954220792",
  altPhoneDisplay: "+880 1840-465778",
  altPhoneHref: "tel:+8801840465778",
  whatsappUrl: "https://wa.me/8801954220792",
  email: "binzamangroup@gmail.com",
  facebookUrl: "https://www.facebook.com/binzamangroup",
  primaryCta: "Book a visit",
  plotArea: "5.5 Katha",
  totalShares: 30,
  soldShares: 26,
  remainingShares: 4,
  sharePriceBdt: 470000,
  sharePriceFormatted: "৳4,70,000",
  freeRegistrationLimit: 10,
} as const;

export const TOP_NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Project", to: "/projects/shuchona-model-town-land-share" },
  { label: "Guides", to: "/guides/land-share-buying-guide-dhaka" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export const PROJECT_ROWS: readonly ProjectRow[] = [
  {
    label: "Current project & location",
    detail: "Zam Zam City, Dhaka · Only 3km away from Bosila Bridge",
    value: "Al Qamar Palace",
  },
  {
    label: "Plot area & facing",
    detail: "North / South facing residential plot with electricity connection",
    value: "5.5 Katha",
  },
  {
    label: "Planned building & unit size",
    detail: "Planned 10-storey building · 3 flats per floor",
    value: "1,200 sq ft / flat",
  },
  {
    label: "Road access & utilities",
    detail: "Electricity connected · Direct paved frontage",
    value: "25 ft & 30 ft roads",
  },
  {
    label: "Share allocation",
    detail: "26 sold out of 30 total undivided shares",
    value: "4 remaining",
  },
  {
    label: "Contribution per share",
    detail: "Direct price per 1/30th undivided land share",
    value: "৳4,70,000",
  },
];

export const DOCUMENT_ROWS: readonly DocumentItem[] = [
  {
    name: "CS & SA Khatian chain",
    purpose: "Historical cadastral and state survey ownership sequence",
    status: "Open copy",
  },
  {
    name: "RS & BS / BRSA Khatian",
    purpose: "Current revisional and Dhaka city survey boundary record",
    status: "Open copy",
  },
  {
    name: "Mutation (Namjari & DCR)",
    purpose: "Updated land office mutation extract and duplicate carbon receipt",
    status: "Verified",
  },
  {
    name: "Up-to-date Khajna & Bia Deeds",
    purpose: "Cleared land development tax receipt and linked transfer deed chain",
    status: "Open file",
  },
  {
    name: "Saf Kabla transfer deed",
    purpose: "Individual buyer undivided share deed registered in your own name",
    status: "Direct deed",
  },
];

export const PROCESS_ROWS: readonly ProcessStep[] = [
  {
    step: "01 Visit the plot",
    title: "Visit Zam Zam City site & Mohammadpur office",
    summary:
      "Start at House 10, Road 04, Shuchona Model Town, Mohammadpur and inspect the 5.5-katha North/South-facing plot in Zam Zam City, Dhaka (only 3km from Bosila Bridge) with 25 ft & 30 ft roads.",
    timing: "Step 1",
  },
  {
    step: "02 Verify records",
    title: "Audit title chain independently",
    summary:
      "Review CS, SA, RS, BS/BRSA khatians, Namjari, and Bia deeds with your own lawyer.",
    timing: "Step 2",
  },
  {
    step: "03 Register share",
    title: "Complete payment and Saf Kabla deed",
    summary:
      "Reserve from the remaining 4 undivided shares and execute a direct Saf Kabla deed.",
    timing: "Step 3",
  },
  {
    step: "04 Build & handover / flat sales",
    title: "Multi-storey construction & flat sales",
    summary:
      "After full project construction, shareholders take handover and remaining/finished apartments are offered for direct flat sale in Dhaka.",
    timing: "Step 4",
  },
];

export const HOME_QUESTIONS: readonly QuestionItem[] = [
  {
    question: "What does one Al Qamar Palace land share include?",
    answer:
      "Each share transfers a registered 1/30th undivided ownership stake in Al Qamar Palace (5.5-katha North/South-facing residential plot in Zam Zam City, Dhaka, only 3km from Bosila Bridge, planned 10-storey building with 3 flats per floor of approx. 1,200 sq ft each, 25 ft & 30 ft roads, and electricity connection) via Saf Kabla deed.",
  },
  {
    question: "What is the current share price and availability?",
    answer:
      "Shares in Al Qamar Palace are priced at ৳4,70,000 per share. Out of 30 total undivided shares, 26 are allocated and only 4 shares remain available.",
  },
  {
    question: "Can my lawyer inspect land records first?",
    answer:
      "Yes. You and your legal counsel can examine copies of CS, SA, RS, BS/BRSA khatians, mutation files, and tax receipts at our Mohammadpur office before booking.",
  },
  {
    question: "Are installment terms available for the remaining shares?",
    answer:
      "Payment scheduling and registration milestones for the remaining 4 shares can be reviewed transparently during an in-person consultation at our Mohammadpur office.",
  },
  {
    question: "How is a land share different from buying a ready apartment?",
    answer:
      "Buying a land share grants direct registered land title before construction starts, separating land cost from shared at-cost residential building construction.",
  },
  {
    question: "How does Bin Zaman Group's project-wise land share and flat sale model work?",
    answer:
      "Bin Zaman Group is a full-service Bangladeshi real estate company working project-wise: first, buyers can acquire registered residential land shares via Saf Kabla deed; second, after building completion, finished residential flats and apartments are sold directly—alongside buyer guides, document verification, and real estate consultations.",
  },
  {
    question: "Where is Al Qamar Palace located and how do I visit?",
    answer:
      "The Al Qamar Palace 5.5-katha plot is located at Zam Zam City, Dhaka (only 3km away from Bosila Bridge). Our office for paper inspection and guided plot visits is at House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207 (Sat–Thu, 10:00 AM–10:00 PM), or call/WhatsApp +880 1954-220792.",
  },
];

export function buildWhatsAppLink(customMessage?: string): string {
  const msg =
    customMessage ??
    "Assalamu Alaikum, I would like to book a visit and review land records for Al Qamar Palace (5.5 Katha, Zam Zam City, Dhaka — 3km from Bosila Bridge, ৳4,70,000 per share).";
  return `${SITE_INFO.whatsappUrl}?text=${encodeURIComponent(msg)}`;
}
