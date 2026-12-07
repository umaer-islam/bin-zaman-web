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
}

export const SITE_INFO = {
  brandName: "Bin Zaman Group",
  projectName: "Shuchona Model Town Residential Land Share",
  locationShort: "Shuchona Model Town, Mohammadpur, Dhaka-1207",
  officeAddress: "House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207, Bangladesh",
  directionsUrl: "https://www.openstreetmap.org/search?query=Road%2004%20Shuchona%20Model%20Town%20Mohammadpur%20Dhaka",
  phoneDisplay: "+880 1954-220792",
  phoneHref: "tel:+8801954220792",
  whatsappUrl: "https://wa.me/8801954220792",
  email: "binzamangroup@gmail.com",
  facebookUrl: "https://www.facebook.com/binzamangroup",
  primaryCta: "Book site visit",
  plotArea: "5 Katha",
  totalShares: 30,
  soldShares: 5,
  remainingShares: 25,
  sharePriceBdt: 350000,
  sharePriceFormatted: "3,50,000 BDT",
  freeRegistrationLimit: 10,
} as const;

export const NAV_LINKS = [
  { label: "Shares", href: "#shares" },
  { label: "Documents", href: "#documents" },
  { label: "Process", href: "#process" },
  { label: "Questions", href: "#questions" },
] as const;

export const PROJECT_ROWS: readonly ProjectRow[] = [
  {
    label: "Plot location",
    detail: "Shuchona Model Town, Mohammadpur, Dhaka-1207",
    value: "5 Katha",
  },
  {
    label: "Share allocation",
    detail: "5 shares already booked out of 30 undivided shares",
    value: "25 open",
  },
  {
    label: "Contribution per share",
    detail: "Direct entry price per 1/30th undivided land share",
    value: "3,50,000 BDT",
  },
  {
    label: "Early-buyer term",
    detail: "Free Sub-Registry registration for first 10 full-payment buyers",
    value: "First 10",
  },
];

export const DOCUMENT_ROWS: readonly DocumentItem[] = [
  {
    name: "CS & SA Khatian chain",
    purpose: "Historical colonial and state survey ownership sequence",
    status: "Open copy",
  },
  {
    name: "RS & BRSA Khatian",
    purpose: "Current city survey record verifying plot boundaries",
    status: "Open copy",
  },
  {
    name: "Namjari & DCR receipt",
    purpose: "Mutation extract and duplicate carbon tax settlement",
    status: "Verified",
  },
  {
    name: "Up-to-date Khajna",
    purpose: "Cleared government land development tax receipt",
    status: "Verified",
  },
  {
    name: "Registered Saf Kabla deed",
    purpose: "Individual buyer share transfer deed in your own name",
    status: "Draft ready",
  },
];

export const PROCESS_ROWS: readonly ProcessStep[] = [
  {
    step: "01 Visit the plot",
    title: "Inspect House 10, Road 04 & Shuchona plot",
    summary: "Walk the 5-katha residential land in Mohammadpur and verify road access.",
    timing: "Step 1",
  },
  {
    step: "02 Verify records",
    title: "Audit title chain independently",
    summary: "Review CS, SA, RS, BRSA khatians and mutation files with your advisor.",
    timing: "Step 2",
  },
  {
    step: "03 Register share",
    title: "Complete payment and Saf Kabla deed",
    summary: "Lock 1 to 5 undivided shares; first 10 full-payment buyers pay zero registration fee.",
    timing: "Step 3",
  },
  {
    step: "04 Plan construction",
    title: "Co-owner design and at-cost execution",
    summary: "Shareholders jointly approve layout drawings and build collectively.",
    timing: "Step 4",
  },
];

export const QUESTION_ITEMS: readonly QuestionItem[] = [
  {
    question: "What does one land share include?",
    answer:
      "Each share transfers a registered 1/30th undivided ownership stake in the 5-katha Shuchona Model Town plot directly in your name.",
  },
  {
    question: "Who qualifies for free land registration?",
    answer:
      "The first 10 buyers who complete full payment of 3,50,000 BDT per share receive Sub-Registry registration free of charge.",
  },
  {
    question: "Can my lawyer inspect land records first?",
    answer:
      "Yes. You and your legal counsel can examine copies of all CS, SA, RS, BRSA khatians, mutation files, and tax receipts at our Mohammadpur office first.",
  },
  {
    question: "Are installment terms available for land shares?",
    answer:
      "Full payment qualifies the first 10 buyers for free registration. Installment schedules can be reviewed during an office consultation.",
  },
  {
    question: "How is a land share different from buying a ready apartment?",
    answer:
      "Buying a land share gives you a direct registered land title (Saf Kabla) before construction begins, lowering entry cost on Mohammadpur residential property while co-owners approve the apartment building design together.",
  },
  {
    question: "Where is the Shuchona Model Town plot located and how do I visit?",
    answer:
      "Our office is at House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207 (Sat–Thu, 10:00–18:00). Call +880 1954-220792 or book below to walk the 5-katha site in person.",
  },
];
