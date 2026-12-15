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
  dateModified: "2026-12-16",
  projectName: "Al Qamar Palace",
  locationShort: "Shuchona Model Town, Mohammadpur, Dhaka-1207",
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
    label: "Current project",
    detail: "Shuchona Model Town, Mohammadpur, Dhaka-1207",
    value: "Al Qamar Palace",
  },
  {
    label: "Plot area",
    detail: "5.5 Katha residential plot under Al Qamar Palace",
    value: "5.5 Katha",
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
    title: "Inspect House 10, Road 04 & Shuchona plot",
    summary:
      "Walk the 5.5-katha residential land in Mohammadpur and check surrounding road access.",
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
    step: "04 Plan construction",
    title: "Co-owner design and at-cost execution",
    summary:
      "All 30 shareholders review residential building layout and share actual build costs.",
    timing: "Step 4",
  },
];

export const HOME_QUESTIONS: readonly QuestionItem[] = [
  {
    question: "What does one Al Qamar Palace land share include?",
    answer:
      "Each share transfers a registered 1/30th undivided ownership stake in Al Qamar Palace (5.5-katha plot at Shuchona Model Town, Mohammadpur, Dhaka-1207) directly in your name via Saf Kabla deed.",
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
    question: "Where is the Al Qamar Palace office and how do I visit?",
    answer:
      "Visit House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207 (Sat–Thu, 10:00 AM–10:00 PM), or call/WhatsApp +880 1954-220792.",
  },
];

export function buildWhatsAppLink(customMessage?: string): string {
  const msg =
    customMessage ??
    "Assalamu Alaikum, I would like to book a visit and review land records for Al Qamar Palace (5.5 Katha, ৳4,70,000 per share) in Shuchona Model Town.";
  return `${SITE_INFO.whatsappUrl}?text=${encodeURIComponent(msg)}`;
}
