export const COMPANY = {
  name: "Bin Zaman Group",
  taglineEn: "Where Groundwork Meets Greatness.",
  taglineBn: "শক্ত ভিত্তি থেকেই বড় অর্জনের শুরু",
  phoneDisplay: "+880 1954-220792",
  phoneHref: "tel:+8801954220792",
  whatsappNumber: "8801954220792",
  email: "binzamangroup@gmail.com",
  emailHref: "mailto:binzamangroup@gmail.com",
  address:
    "House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207, Bangladesh",
  facebookUrl: "https://www.facebook.com/binzamangroup",
  siteUrl: "https://binzamangroup.vercel.app",
  assets: {
    navLogo: "/brand/nav-logo.svg",
    footerLogo: "/brand/footer-logo.svg",
    iconSvg: "/brand/icon.svg",
    faviconPng: "/favicon.png",
  },
} as const;

export const FLAGSHIP_PROJECT = {
  title: "Shuchona Model Town Residential Land Share",
  projectType: "Residential Land Share Project",
  location: "Shuchona Model Town, Mohammadpur, Dhaka-1207",
  landArea: "5 Katha",
  totalShares: 30,
  sharesSold: 5,
  sharesRemaining: 25,
  pricePerShareBdt: 350000,
  priceFormatted: "3,50,000 BDT",
  priceShort: "3.5 Lakh BDT",
  earlyBirdOfferTitle: "FREE Registration Offer",
  earlyBirdOfferDetail:
    "FREE Registration for the first 10 buyers who complete full payment.",
  registrationTermBn: "সাফ-কবলা (Saf Kabla)",
} as const;

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/project/shuchona-model-town", label: "Active Project" },
  { to: "/land-share-guide", label: "Land Share Guide" },
  { to: "/legal-verification", label: "Legal Check" },
  { to: "/mohammadpur-dhaka", label: "Mohammadpur" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export const MARQUEE_ITEMS = [
  "SHUCHONA MODEL TOWN, MOHAMMADPUR, DHAKA-1207",
  "5 KATHA RESIDENTIAL PLOT",
  "30 TOTAL SHARES • 5 SOLD • 25 REMAINING",
  "3,50,000 BDT PER SHARE",
  "FREE REGISTRATION FOR FIRST 10 FULL-PAYMENT BUYERS",
  "DIRECT SAF KABLA (সাফ-কবলা) REGISTRATION",
  "OPEN DOCUMENT VERIFICATION AT OFFICE",
] as const;

export const WHY_LAND_SHARE_PILLARS = [
  {
    code: "01 / DIRECT TITLE",
    title: "Direct Saf Kabla (সাফ-কবলা) Ownership",
    description:
      "Each shareholder receives direct undivided land registration in their own name at the Sub-Registry office before apartment construction begins—anchoring ownership in real land title.",
  },
  {
    code: "02 / COST CLARITY",
    title: "Transparent Construction-at-Cost Model",
    description:
      "By acquiring your proportional share of the 5 Katha plot first at 3,50,000 BDT per share, co-owners later participate in building development at actual engineering cost without retail ready-flat markups.",
  },
  {
    code: "03 / DOCUMENT ACCESS",
    title: "Open Document Verification at Our Office",
    description:
      "Inspect CS, SA, RS, BS Khatians, mutation (Namjari / নামজারি), and chain-of-title deeds at our Shuchona Model Town office with your independent legal advisor before booking.",
  },
  {
    code: "04 / PRIME CORRIDOR",
    title: "Shuchona Model Town, Mohammadpur, Dhaka-1207",
    description:
      "Located in an accessible Dhaka-1207 residential neighborhood with direct road connectivity and proximity to Mohammadpur civic amenities.",
  },
] as const;

export const COMPARISON_ROWS = [
  {
    dimension: "Initial Legal Title",
    landShare:
      "Undivided proportional land registered directly in your name via Saf Kabla deed prior to construction.",
    readyFlat:
      "Title deed is transferred only after full building completion and final handover, often years later.",
  },
  {
    dimension: "Cost & Pricing Structure",
    landShare:
      "Fixed land share entry (3,50,000 BDT/share) plus actual construction-at-cost without developer retail markups.",
    readyFlat:
      "Includes developer financing costs, marketing overhead, and built-in retail profit margins.",
  },
  {
    dimension: "Document Inspection",
    landShare:
      "CS, SA, RS, BS Khatians, Bia deeds, and Namjari reviewed openly at House 10, Road 04 before commitment.",
    readyFlat:
      "Often reviewed only via summary brochures until later booking stages.",
  },
  {
    dimension: "Registration Benefit",
    landShare:
      "First 10 buyers completing full payment receive FREE land registration on the 5 Katha Shuchona plot.",
    readyFlat:
      "Standard buyer-borne flat registration and VAT/stamp charges at handover.",
  },
] as const;

export const LEGAL_CHECKLIST_ITEMS = [
  {
    code: "DOC 01",
    term: "CS, SA, RS & BS / City Khatian",
    termBn: "সিএস, এসএ, আরএস ও বিএস/সিটি খতিয়ান",
    purpose:
      "Verifies the historical survey lineage of the 5 Katha plot across successive government land surveys in Dhaka.",
  },
  {
    code: "DOC 02",
    term: "Chain of Title Deeds (Bia Deed)",
    termBn: "বায়া দলিল ও মূল মালিকানা ধারাবাহিকতা",
    purpose:
      "Confirms uninterrupted, lawful transfer of ownership from earlier recorded owners to the present titleholder.",
  },
  {
    code: "DOC 03",
    term: "Namjari (Mutation) & DCR",
    termBn: "নামজারি ও ডিসিআর",
    purpose:
      "Proves the land record has been officially mutated in the Assistant Commissioner (Land) office with Duplicate Carbon Receipt.",
  },
  {
    code: "DOC 04",
    term: "Updated Land Tax Receipt (Khajna)",
    termBn: "হালনাগাদ ভূমি উন্নয়ন কর (খাজনা)",
    purpose:
      "Confirms all government land development taxes are paid up to date with zero outstanding arrears.",
  },
  {
    code: "DOC 05",
    term: "Non-Encumbrance Verification",
    termBn: "দায়মুক্তি যাচাই",
    purpose:
      "Ensures the land is free from bank mortgages, court injunctions, or third-party claims before Saf Kabla execution.",
  },
  {
    code: "DOC 06",
    term: "Physical Demarcation & Road Access",
    termBn: "সরেজমিন সীমানা ও সড়ক সংযোগ",
    purpose:
      "In-person walkthrough at Shuchona Model Town confirming exact boundaries and neighborhood access.",
  },
] as const;

export const SITE_MEDIA_SLOTS = [
  {
    id: "slot-location",
    code: "SLOT 01 / PLOT ACCESS",
    title: "Shuchona Model Town Plot & Road Frontage",
    caption:
      "5 Katha residential plot located inside Shuchona Model Town, Mohammadpur, Dhaka-1207. Real site photography will be placed here.",
    slotLabel: "[REAL SITE PHOTOGRAPH SLOT]",
  },
  {
    id: "slot-survey",
    code: "SLOT 02 / DEMARCATION",
    title: "Plot Boundary & Survey Verification",
    caption:
      "Physical boundary demarcation and CS/SA/RS/BS Mouza alignment available for direct inspection during your site walkthrough.",
    slotLabel: "[SURVEY & BOUNDARY SLOT]",
  },
  {
    id: "slot-schematic",
    code: "SLOT 03 / FLOOR SCHEMATIC",
    title: "30-Share Residential Development Concept",
    caption:
      "Preliminary residential layout schematics prepared for the 30-share co-owner group are shared directly at our Mohammadpur office.",
    slotLabel: "[ARCHITECTURAL LAYOUT SLOT]",
  },
] as const;

export const OWNERSHIP_STEPS = [
  {
    step: "01",
    title: "Office & Site Visit",
    subtitle: "Shuchona Model Town, Mohammadpur",
    description:
      "Meet our team at House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207 and walk the 5 Katha residential plot in person to review boundaries and road access.",
    badge: "In-Person Site Walkthrough",
  },
  {
    step: "02",
    title: "Document Verification",
    subtitle: "Independent Legal Vetting",
    description:
      "Review original title deeds, CS/SA/RS/BS Khatians, mutation (নামজারি), and tax receipts directly—and have your own lawyer verify the paperwork with full transparency.",
    badge: "Full Title Dossier Review",
  },
  {
    step: "03",
    title: "Share Booking & Payment",
    subtitle: "3,50,000 BDT Per Share (30 Total Shares)",
    description:
      "Select your share allocation from the 25 remaining shares (5 of 30 already sold) and complete either full payment (qualifying for Free Registration if within the first 10 full-payment buyers) or discuss an installment schedule.",
    badge: "25 of 30 Shares Available",
  },
  {
    step: "04",
    title: "Land Registration",
    subtitle: "FREE for First 10 Full-Payment Buyers",
    description:
      "Execute your undivided proportional land share registration directly via Saf Kabla (সাফ-কবলা) deed at the Sub-Registry office. The first 10 buyers completing full payment receive registration at zero fee.",
    badge: "Early-Bird Free Registration",
  },
  {
    step: "05",
    title: "Planned Development & Handover",
    subtitle: "Co-Owner Engineering & Allocation",
    description:
      "Once shares are allocated and design approvals are finalized, construction proceeds under transparent milestone governance through to final apartment finishing and key handover.",
    badge: "Milestone Governance",
  },
] as const;

export type FaqCategory =
  | "All"
  | "Ownership & Law"
  | "Pricing & Shares"
  | "Free Registration"
  | "Verification & Visits";

export const FAQ_LIST = [
  {
    id: "what-is-land-share",
    category: "Ownership & Law" as const,
    question: "What is a Land Share in Bangladesh?",
    answer:
      "A Land Share allows buyers to jointly purchase a residential plot and register undivided proportional shares of the land directly in their own names via Saf Kabla (সাফ-কবলা) deed. Instead of waiting years for a developer to hand over a finished ready-flat deed, you hold legal land ownership from the beginning and later build together at actual construction cost.",
  },
  {
    id: "five-katha-thirty-shares",
    category: "Pricing & Shares" as const,
    question:
      "How does the 5 Katha / 30 Shares structure at Shuchona Model Town work?",
    answer:
      "Our active flagship residential plot in Shuchona Model Town, Mohammadpur, Dhaka-1207 measures 5 Katha and is structured into 30 equal Land Shares at 3,50,000 BDT (3.5 Lakh BDT) per share. Out of 30 total shares, 5 shares have already been sold and 25 shares are currently remaining.",
  },
  {
    id: "free-registration-offer",
    category: "Free Registration" as const,
    question: "Who gets the Free Registration early-bird offer?",
    answer:
      "The first 10 buyers who complete full payment for their Land Share(s) receive FREE land registration under Bin Zaman Group's early-bird offer. If you prefer an installment plan, our team can also explain available payment options during your consultation.",
  },
  {
    id: "verify-documents-mohammadpur",
    category: "Verification & Visits" as const,
    question:
      "How can I verify the land documents at the Mohammadpur office?",
    answer:
      "Visit our corporate office at House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207. You can examine the deed chain, CS/SA/RS/BS Khatians, mutation (নামজারি), and tax receipts in person and take copies for independent verification by your own lawyer. Message us on WhatsApp at +880 1954-220792 to book your visit.",
  },
  {
    id: "installment-vs-full-payment",
    category: "Pricing & Shares" as const,
    question: "Are installment options available alongside full payment?",
    answer:
      "Yes. While the Free Registration early-bird benefit applies exclusively to the first 10 buyers who complete full payment, prospective buyers may also submit an installment inquiry during consultation or via WhatsApp at +880 1954-220792.",
  },
  {
    id: "multiple-shares",
    category: "Pricing & Shares" as const,
    question: "Can one buyer purchase more than one Land Share?",
    answer:
      "Yes. Buyers may inquire for 1 share (3,50,000 BDT) or multiple shares (subject to the 25 remaining shares out of 30 total shares). Select your desired share count in our Share Estimator or Contact form to request a tailored walkthrough.",
  },
  {
    id: "saf-kabla-protection",
    category: "Ownership & Law" as const,
    question: "Why is Saf Kabla (সাফ-কবলা) registration important before building?",
    answer:
      "Saf Kabla is an outright sale deed registered at the Sub-Registry office under Bangladesh law. Receiving Saf Kabla registration before building construction means your legal title to your proportional share of the 5 Katha land is established from the outset.",
  },
] as const;

export function createWhatsAppLink(message?: string): string {
  const defaultText =
    "Assalamu Alaikum Bin Zaman Group, I would like details on the 5 Katha Shuchona Model Town Land Share project (3.5 Lakh BDT/share) and would like to book an office & site visit.";
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    message || defaultText
  )}`;
}
