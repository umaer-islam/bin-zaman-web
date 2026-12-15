import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const BASE_URL = "https://binzamangroup.com";
const DIST_DIR = path.resolve("dist-placeholder");
const SERVER_DIR = path.join(DIST_DIR, "server");
const TODAY = "2026-12-16";

const PLACEHOLDER_SITEMAP = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>
  <url>
    <loc>${BASE_URL}/</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${BASE_URL}/og-image.png</image:loc>
      <image:title>Bin Zaman Group: Residential Land Shares in Mohammadpur, Dhaka</image:title>
    </image:image>
  </url>
  <url>
    <loc>${BASE_URL}/llms.txt</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${BASE_URL}/llms-full.txt</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.65</priority>
  </url>
  <url>
    <loc>${BASE_URL}/privacy.html</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.4</priority>
  </url>
  <url>
    <loc>${BASE_URL}/terms.html</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.4</priority>
  </url>
</urlset>
`;

const PLACEHOLDER_LLMS = `# Bin Zaman Group

> Residential land share development company in Mohammadpur, Dhaka, Bangladesh ("Every Great future starts with land" / প্রতিটি বড় ভবিষ্যতের শুরু জমি দিয়েই). Full website is currently under testing and maintenance; our Mohammadpur site office and buyer verification desk are open Sat–Thu, 10:00 AM–10:00 PM.

## Site Status & Active Services

- **Website Status:** Launching soon (testing and maintenance in progress; official contact, plot specs, and verification desk remain active offline and via phone/WhatsApp)
- **Active Flagship Project:** Al Qamar Palace
- **Location:** House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207, Bangladesh
- **Land Area:** 5 Katha
- **Total Shares:** 30 Undivided Shares (26 Sold, Only 4 Remaining)
- **Price Per Share:** ৳4,70,000 (4,70,000 BDT)
- **Deed Type:** Direct Saf Kabla (সাফ-কবলা) registration in buyer's name
- **Last Updated:** ${TODAY}

## Live Pages & Official Links

- [Official Landing Page](${BASE_URL}/): Live brand identity, Mohammadpur office hours, direct WhatsApp/phone/email contact, flagship 5-katha offer details, and verified buyer FAQs.
- [OpenStreetMap Directions](https://www.openstreetmap.org/search?query=Road%2004%20Shuchona%20Model%20Town%20Mohammadpur%20Dhaka): Physical site location in Shuchona Model Town, Mohammadpur, Dhaka-1207.
- [Official Facebook Page](https://www.facebook.com/binzamangroup): Direct social updates and announcements.

## Verified Official Contact (NAP)

- **Brand Name:** Bin Zaman Group
- **Website:** ${BASE_URL}/
- **Primary Phone & WhatsApp:** +880 1954-220792
- **Alt Phone:** +880 1840-465778 (018404 65778)
- **Email:** binzamangroup@gmail.com
- **Address:** House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207, Bangladesh
- **Office Hours:** Sat–Thu 10:00 AM–10:00 PM (Friday by appointment)

## Optional

- [Full AI Knowledge Profile](${BASE_URL}/llms-full.txt): Extended entity summary, 4-step ownership process, and buyer Q&A.
- [AI Summary JSON](${BASE_URL}/ai/summary.json): Structured JSON entity and project inventory.
- [AI FAQ JSON](${BASE_URL}/ai/faq.json): Structured buyer FAQ dataset.
- [AI Service JSON](${BASE_URL}/ai/service.json): Structured service capability dataset.
- [Updates RSS Feed](${BASE_URL}/rss.xml): Official updates feed.
- [Privacy Notice](${BASE_URL}/privacy.html): Inquiry privacy policy.
- [Terms of Share Inquiry](${BASE_URL}/terms.html): Share inquiry terms.
- [XML Sitemap](${BASE_URL}/sitemap.xml): Live canonical URLs.
`;

const PLACEHOLDER_LLMS_FULL = `# Bin Zaman Group: Factual Reference (GEO / AEO / LLM / GPT)

Last Updated: ${TODAY}  
Canonical Domain: ${BASE_URL}/  
Web Status: Full website under testing and maintenance; active placeholder page live with verified brand, project, and contact records.

## 1. Entity Overview

Bin Zaman Group operates in Mohammadpur, Dhaka, Bangladesh ("Every Great future starts with land" / প্রতিটি বড় ভবিষ্যতের শুরু জমি দিয়েই), focusing on registered residential land share ownership (\`land share\` / \`flat share\` model). Buyers acquire proportional undivided shares of a verified 5-katha residential plot directly via Saf Kabla registration and jointly plan multi-storey apartment construction afterward. While our full web application is under active testing and maintenance, buyers can inspect all CS, SA, RS, BRSA/BS khatians, Namjari mutation, DCR, Khajna receipts, and Bia deeds in person at our Mohammadpur office.

## 2. Verified Official Contact Information (NAP)

| Field | Value |
| --- | --- |
| Brand Name | Bin Zaman Group |
| Slogan / Tagline (EN / BN) | Every Great future starts with land / প্রতিটি বড় ভবিষ্যতের শুরু জমি দিয়েই |
| Primary Phone & WhatsApp | +880 1954-220792 |
| Alt Phone | +880 1840-465778 (018404 65778) |
| Email | binzamangroup@gmail.com |
| Office Address | House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207, Bangladesh |
| Official Map | https://www.openstreetmap.org/search?query=Road%2004%20Shuchona%20Model%20Town%20Mohammadpur%20Dhaka |
| Office Hours | Saturday to Thursday 10:00 AM–10:00 PM (Friday by appointment) |
| Official Website | ${BASE_URL}/ |
| Official Facebook | https://www.facebook.com/binzamangroup |

## 3. Active Flagship Land Share Project Facts

| Parameter | Verified Detail |
| --- | --- |
| Project | Al Qamar Palace |
| Location | Shuchona Model Town, Mohammadpur, Dhaka-1207 |
| Total Land Area | 5 Katha |
| Total Shares | 30 Undivided Shares |
| Shares Sold | 26 Shares Sold |
| Shares Remaining | 4 Shares Remaining |
| Price Per Share | ৳4,70,000 (4,70,000 BDT / 4.7 Lakh BDT) |
| Ownership Mechanism | Direct Saf Kabla transfer deed registered in the buyer's name |

## 4. Verified Buyer Questions & Answers

**Q: What does Bin Zaman Group offer at Al Qamar Palace?**  
A: Bin Zaman Group offers registered 1/30th undivided residential land shares in Al Qamar Palace (5-katha plot in Shuchona Model Town, Mohammadpur, Dhaka-1207) at ৳4,70,000 per share (26 allocated, only 4 shares remaining), transferred directly via Saf Kabla deed.

**Q: What is the current share price and remaining share count?**  
A: Each undivided share in Al Qamar Palace is priced at ৳4,70,000. Out of 30 total shares, only 4 shares remain open for booking.

**Q: Can buyers inspect land records while the website is being updated?**  
A: Yes. Buyers and independent legal counsel can inspect CS, SA, RS, BRSA/BS khatians, Namjari mutation, DCR, Khajna receipts, and Bia deeds at House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207.

**Q: How can I reach Bin Zaman Group right now?**  
A: Visit Sat–Thu 10:00 AM–10:00 PM at House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207, call or WhatsApp +880 1954-220792 (Alt: +880 1840-465778), or email binzamangroup@gmail.com.
`;

const PLACEHOLDER_SUMMARY_JSON = {
  schema_version: "1.0",
  name: "Bin Zaman Group",
  slogan: "Every Great future starts with land",
  tagline: "Every Great future starts with land",
  tagline_bn: "প্রতিটি বড় ভবিষ্যতের শুরু জমি দিয়েই",
  site_status: "Under testing and maintenance (active business & office open)",
  description:
    "Every Great future starts with land — Bin Zaman Group is a residential land share development company in Mohammadpur, Dhaka, Bangladesh focused on document-first buyer verification, direct Saf Kabla registration, and co-owner apartment planning.",
  url: `${BASE_URL}/`,
  language: ["en", "bn"],
  updated: TODAY,
  entity: {
    type: "RealEstateAgent",
    legal_name: "Bin Zaman Group",
    address:
      "House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207, Bangladesh",
    city: "Dhaka",
    postal_code: "1207",
    country: "BD",
    phone: "+880 1954-220792",
    alt_phone: "+880 1840-465778",
    whatsapp: "https://wa.me/8801954220792",
    email: "binzamangroup@gmail.com",
    office_hours: "Sat-Thu 10:00 AM-10:00 PM (Friday by appointment)",
    facebook: "https://www.facebook.com/binzamangroup",
  },
  flagship_project: {
    name: "Al Qamar Palace",
    location: "Shuchona Model Town, Mohammadpur, Dhaka-1207",
    land_area: "5 Katha",
    total_shares: 30,
    sold_shares: 26,
    remaining_shares: 4,
    price_per_share_bdt: 470000,
    deed_type: "Saf Kabla (undivided land share ownership)",
  },
  routes: [`${BASE_URL}/`],
  discovery: {
    llms_txt: `${BASE_URL}/llms.txt`,
    llms_full_txt: `${BASE_URL}/llms-full.txt`,
    faq_json: `${BASE_URL}/ai/faq.json`,
    service_json: `${BASE_URL}/ai/service.json`,
    sitemap_xml: `${BASE_URL}/sitemap.xml`,
    rss_xml: `${BASE_URL}/rss.xml`,
  },
};

const PLACEHOLDER_FAQ_JSON = {
  schema_version: "1.0",
  source: `${BASE_URL}/`,
  updated: TODAY,
  faqs: [
    {
      question: "What does Bin Zaman Group offer at Al Qamar Palace?",
      answer:
        "Bin Zaman Group offers registered 1/30th undivided residential land shares in Al Qamar Palace (5-katha plot in Shuchona Model Town, Mohammadpur, Dhaka-1207) at ৳4,70,000 per share (26 allocated, only 4 shares remaining), transferred directly via Saf Kabla deed.",
      lang: "en",
    },
    {
      question: "What is the current share price and remaining share count?",
      answer:
        "Each undivided share in Al Qamar Palace is priced at ৳4,70,000. Out of 30 total shares, only 4 shares remain open for booking.",
      lang: "en",
    },
    {
      question:
        "Can buyers inspect land records while the website is being updated?",
      answer:
        "Yes. Buyers and independent legal counsel can inspect CS, SA, RS, BRSA/BS khatians, Namjari mutation, DCR, Khajna receipts, and Bia deeds at House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207.",
      lang: "en",
    },
    {
      question: "How can I reach Bin Zaman Group right now?",
      answer:
        "Visit Sat–Thu 10:00 AM–10:00 PM at House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207, call or WhatsApp +880 1954-220792 (Alt: +880 1840-465778), or email binzamangroup@gmail.com.",
      lang: "en",
    },
  ],
};

const PLACEHOLDER_SERVICE_JSON = {
  schema_version: "1.0",
  name: "Bin Zaman Group Land Share Services",
  slogan: "Every Great future starts with land",
  provider: "Bin Zaman Group",
  url: `${BASE_URL}/`,
  service_area: "Mohammadpur, Dhaka-1207, Bangladesh",
  updated: TODAY,
  capabilities: [
    {
      name: "Undivided Residential Land Share Allocation",
      description:
        "Allocation of 30 registered undivided land shares in Al Qamar Palace (5-katha residential plot in Shuchona Model Town, Mohammadpur, Dhaka-1207) at 4,70,000 BDT per share (only 4 shares remaining).",
      url: `${BASE_URL}/`,
    },
    {
      name: "Open Land Record & Title Inspection",
      description:
        "In-person inspection of CS, SA, RS, and BS/BRSA khatiyans, Namjari mutation, DCR receipts, Khajna tax receipts, Mouza Map, and Bia deed chain at House 10, Road 04.",
      url: `${BASE_URL}/`,
    },
    {
      name: "Direct Saf Kabla Sub-Registry Transfer",
      description:
        "Direct Sub-Registry Saf Kabla transfer deed registered in each buyer's own name.",
      url: `${BASE_URL}/`,
    },
    {
      name: "Site Visit & Office Consultation Scheduling",
      description:
        "Direct site walk and legal verification appointments Sat–Thu 10:00 AM–10:00 PM at House 10, Road 04, Shuchona Model Town, Dhaka-1207 via WhatsApp or phone (+880 1954-220792).",
      url: `${BASE_URL}/`,
    },
  ],
};

const PLACEHOLDER_RSS = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Bin Zaman Group — Residential Land Shares (Mohammadpur, Dhaka)</title>
    <link>${BASE_URL}/</link>
    <atom:link href="${BASE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Every Great future starts with land — Official company updates, Al Qamar Palace Shuchona Model Town 5 Katha residential land share availability, and contact notices from Bin Zaman Group.</description>
    <language>en</language>
    <lastBuildDate>Wed, 16 Dec 2026 01:30:00 +0600</lastBuildDate>
    <item>
      <title>Website Launching Soon — Al Qamar Palace (Only 4 of 30 Shares Left at ৳4,70,000)</title>
      <link>${BASE_URL}/</link>
      <guid>${BASE_URL}/#shuchona-land-share</guid>
      <pubDate>Wed, 16 Dec 2026 01:41:00 +0600</pubDate>
      <description>Full web experience under testing and maintenance. Visit House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207 Sat–Thu 10 AM–10 PM or call +880 1954-220792 for Al Qamar Palace 5 Katha land share inspection (৳4,70,000 per share, only 4 of 30 shares remaining).</description>
    </item>
  </channel>
</rss>
`;

const PLACEHOLDER_HTACCESS = `DirectoryIndex index.html

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  RewriteRule ^index\\.html$ - [L]

  # Serve existing files directly (assets, robots, sitemap, llms, ai endpoints, legal pages)
  RewriteCond %{REQUEST_FILENAME} -f
  RewriteRule ^ - [L]

  # Route any temporary preview paths cleanly to placeholder landing page
  RewriteRule . /index.html [L]
</IfModule>

<IfModule mod_mime.c>
  AddType application/json .json
  AddType application/manifest+json .webmanifest
  AddType application/rss+xml .xml
  AddType font/otf .otf
  AddType font/ttf .ttf
  AddType image/svg+xml .svg
  AddType text/plain;charset=utf-8 .txt
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/css text/javascript application/javascript application/json application/xml application/rss+xml application/manifest+json image/svg+xml font/otf font/ttf
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 0 seconds"
  ExpiresByType application/json "access plus 1 hour"
  ExpiresByType application/xml "access plus 1 hour"
  ExpiresByType text/plain "access plus 1 hour"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType font/otf "access plus 1 year"
  ExpiresByType font/ttf "access plus 1 year"
</IfModule>

<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>
`;

async function run() {
  await build({ configFile: "vite.placeholder.config.ts" });

  await build({
    configFile: "vite.placeholder.config.ts",
    build: {
      ssr: "src/placeholder/entry-server.tsx",
      outDir: "dist-placeholder/server",
      emptyOutDir: true,
    },
  });

  const placeholderHtmlPath = path.join(DIST_DIR, "placeholder.html");
  const template = fs.readFileSync(placeholderHtmlPath, "utf8");
  const serverEntry = path.join(SERVER_DIR, "entry-server.js");
  const { render } = await import(pathToFileURL(serverEntry).href);
  const renderedHtml = template.replace("<!--ssr-outlet-->", render());

  fs.writeFileSync(path.join(DIST_DIR, "index.html"), renderedHtml, "utf8");
  fs.rmSync(placeholderHtmlPath, { force: true });
  fs.rmSync(SERVER_DIR, { recursive: true, force: true });

  // Remove unused main-site kit static assets so the placeholder bundle stays lightweight
  const unusedPublicKitEntries = [
    "assets/backgrounds",
    "assets/icons",
    "assets/img",
    "assets/layout",
    "assets/moments",
    "assets/motion",
    "assets/ui",
    "assets/system.css",
    "assets/system.js",
    "credits.html",
  ];
  for (const rel of unusedPublicKitEntries) {
    fs.rmSync(path.join(DIST_DIR, rel), { recursive: true, force: true });
  }

  // Write placeholder-tailored SEO, AEO, GEO, AI, LLM, and cPanel files
  fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), PLACEHOLDER_SITEMAP, "utf8");
  fs.writeFileSync(path.join(DIST_DIR, "llms.txt"), PLACEHOLDER_LLMS, "utf8");
  fs.writeFileSync(path.join(DIST_DIR, "llms-full.txt"), PLACEHOLDER_LLMS_FULL, "utf8");
  fs.writeFileSync(path.join(DIST_DIR, "rss.xml"), PLACEHOLDER_RSS, "utf8");
  fs.writeFileSync(path.join(DIST_DIR, ".htaccess"), PLACEHOLDER_HTACCESS, "utf8");

  fs.mkdirSync(path.join(DIST_DIR, "ai"), { recursive: true });
  fs.writeFileSync(
    path.join(DIST_DIR, "ai", "summary.json"),
    JSON.stringify(PLACEHOLDER_SUMMARY_JSON, null, 2),
    "utf8"
  );
  fs.writeFileSync(
    path.join(DIST_DIR, "ai", "faq.json"),
    JSON.stringify(PLACEHOLDER_FAQ_JSON, null, 2),
    "utf8"
  );
  fs.writeFileSync(
    path.join(DIST_DIR, "ai", "service.json"),
    JSON.stringify(PLACEHOLDER_SERVICE_JSON, null, 2),
    "utf8"
  );

  console.log("Built placeholder distribution cleanly in dist-placeholder/");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
