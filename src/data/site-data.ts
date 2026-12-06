export const COMPANY = {
  name: "Bin Zaman Group",
  tagline: "Where Groundwork Meets Greatness.",
  phoneDisplay: "+880 1954-220792",
  phoneHref: "tel:+8801954220792",
  whatsappNumber: "8801954220792",
  email: "binzamangroup@gmail.com",
  emailHref: "mailto:binzamangroup@gmail.com",
  address:
    "House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207, Bangladesh",
  shortAddress: "House 10, Road 04, Shuchona Model Town",
  facebookDisplay: "facebook.com/binzamangroup",
  facebookUrl: "https://www.facebook.com/binzamangroup",
  siteUrl: "https://binzamangroup.vercel.app",
  logoPath: "/brand/nav-footer-logo.svg",
} as const;

export const PROJECT = {
  name: "Shuchona Model Town Land Share Project",
  location: "Shuchona Model Town, Mohammadpur, Dhaka-1207",
  landArea: "5 Katha",
  totalShares: 30,
  sharesSold: 5,
  sharesRemaining: 25,
  priceDisplay: "৳3,50,000",
  priceLong: "৳3,50,000 (3.5 Lakh BDT)",
  earlyBird:
    "Free Registration for the first 10 buyers who complete full payment.",
  coordinates: "23.7460° N, 90.3500° E",
} as const;

export const NAV_LINKS = [
  { href: "#project", label: "The Project" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
] as const;

export const VERIFICATION_ROWS = [
  {
    code: "01 / Direct Land Registration",
    title: "Co-ownership registered legally in your name via Saf Kabla",
    detail:
      "Your proportional undivided land share is executed directly at the Sub-Registry office, not held as an unverified developer allotment.",
  },
  {
    code: "02 / Transparent Construction at Cost",
    title: "Pay for your land share now, build together at actual cost",
    detail:
      "Acquire your land share at ৳3,50,000 first and participate in planned construction collectively without heavy retail developer markups.",
  },
  {
    code: "03 / Open Document Inspection",
    title: "Review CS/SA/RS/BS records, mutation, and deed chain before booking",
    detail:
      "Every original paper, Khatian, Namjari, and tax receipt is open for you and your legal advisor to inspect at our Mohammadpur office.",
  },
  {
    code: "04 / Office Next to the Land",
    title: "Visit our Shuchona Model Town office and walk to the 5 Katha plot",
    detail:
      "Our office sits at House 10, Road 04 inside Shuchona Model Town—allowing you to verify documents and inspect the physical plot in one trip.",
  },
] as const;

export const OWNERSHIP_STEPS = [
  {
    number: "01",
    title: "Visit & Verify",
    description:
      "Inspect the 5 Katha land & original papers at our Shuchona Model Town office.",
  },
  {
    number: "02",
    title: "Book Your Share",
    description:
      "Lock your share at ৳3,50,000; full-payment buyers among the first 10 receive Free Registration.",
  },
  {
    number: "03",
    title: "Land Registration",
    description: "Complete legal Saf Kabla registration into your name.",
  },
  {
    number: "04",
    title: "Planned Construction",
    description:
      "Collective design, approval, and transparent cost-based construction.",
  },
] as const;

export const ESSENTIAL_FAQS = [
  {
    id: "free-registration",
    question: "Who gets the Free Registration offer?",
    answer:
      "The first 10 buyers who complete full payment for their Land Share(s) receive Free Registration. Prospective buyers interested in installments can also discuss payment options during consultation.",
  },
  {
    id: "five-katha-structure",
    question: "How does the 5 Katha / 30 Shares structure work?",
    answer:
      "The residential plot in Shuchona Model Town, Mohammadpur, Dhaka-1207 measures 5 Katha and is divided into 30 equal Land Shares at ৳3,50,000 (3.5 Lakh BDT) per share. Out of 30 total shares, 5 are sold and 25 remain available.",
  },
  {
    id: "verify-documents",
    question: "Can I verify the land documents before paying?",
    answer:
      "Yes. You are invited to inspect the original deeds, CS/SA/RS/BS Khatians, mutation (Namjari), and tax receipts in person at our office—and bring your own lawyer—before paying a single taka.",
  },
  {
    id: "office-location",
    question: "Where is the Bin Zaman Group office located?",
    answer:
      "Our office is located at House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207, right in the same neighborhood as the 5 Katha plot so you can inspect both in a single visit.",
  },
  {
    id: "book-site-visit",
    question: "How do I book a site visit?",
    answer:
      "Call or message us on WhatsApp at +880 1954-220792, email binzamangroup@gmail.com, or submit the 3-field consultation form below to schedule your office document review and site walk.",
  },
] as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Assalamu Alaikum Bin Zaman Group, I would like to book an office document review & site visit for the 5 Katha Shuchona Model Town Land Share project (৳3,50,000/share).";
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    customMessage || defaultMsg
  )}`;
}
