export type ProjectId =
  | "toy-tales"
  | "elaf-kuraysh"
  | "water-station"
  | "fantasy-roadblock";

export type ServiceScopeId =
  | "ecommerce"
  | "business-system"
  | "custom-web-app"
  | "other";

export interface ProjectItem {
  id: ProjectId;
  index: string;
  name: string;
  category: string;
  tagline: string;
  status: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  ctaLabel: string;
  scopePreset: ServiceScopeId;
  accentHex: string;
}

export interface ServiceDeliverable {
  id: ServiceScopeId;
  number: string;
  title: string;
  line: string;
  proof: string;
}

/**
 * SINGLE SOURCE OF TRUTH
 * Update your WhatsApp number, live links, or availability right here.
 */
export const PROFILE = {
  name: "Aslan Abou Karroum",
  shortName: "Aslan",
  monogram: "AK",
  role: "Freelance Web & Software Developer",
  location: "Lebanon · Remote Worldwide",
  availability: {
    active: true,
    label: "Available for new projects",
  },
  email: "aslaneak153@gmail.com",
  /**
   * Add your WhatsApp number with country code & no "+" or spaces
   * e.g. "96170123456". Leave empty "" to open WhatsApp share directly.
   */
  whatsappNumber: "96181419768",
  whatsappDisplay: "+961 81 419 768",
  githubUrl: "https://github.com/AslanAbouKarroum",
  githubUsername: "AslanAbouKarroum",
  xUrl: "https://x.com/AslaneAbK",
  xHandle: "@AslaneAbK",
  avatarLocal: "/images/avatar.jpg",
  avatarFallback: "https://avatars.githubusercontent.com/u/107276572?v=4",
  heroHeadline: "I build online stores, web apps & business systems.",
  heroSubline:
    "Direct, end-to-end execution—from idea to shipped production software.",
  stats: [
    { value: "4", label: "Live & Commercial Products" },
    { value: "Web + .exe", label: "Browser & Desktop Delivery" },
    { value: "1-on-1", label: "Direct With The Builder" },
  ],
} as const;

export const DELIVERABLES: ServiceDeliverable[] = [
  {
    id: "ecommerce",
    number: "01",
    title: "Online Stores",
    line: "Fast multi-language storefronts built to convert, not break.",
    proof: "Checkout · Delivery · EN/AR/FR · Admin CMS",
  },
  {
    id: "business-system",
    number: "02",
    title: "Business & Accounting",
    line: "POS, FIFO inventory, multi-currency ledgers & Windows desktop apps.",
    proof: "Offline-First · Exact Math · Licensing · Receipts",
  },
  {
    id: "custom-web-app",
    number: "03",
    title: "Custom Web Apps",
    line: "Tailored dashboards, portals, databases & AI workflows.",
    proof: "Next.js · Auth · Cloud Storage · Automation",
  },
];

/**
 * FEATURED PROJECTS
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "toy-tales",
    index: "01",
    name: "Toy Tales",
    category: "Trilingual E-Commerce",
    tagline:
      "Curated children's books & educational toys store delivering across Lebanon.",
    status: "Live Production",
    highlights: [
      "English, Arabic (RTL) & French",
      "Smart age & category discovery",
      "AI-assisted workflows & PWA",
      "Fast delivery & order alerts",
    ],
    stack: ["Next.js", "TypeScript", "MongoDB", "S3", "Gemini AI"],
    liveUrl: "https://toytaleslb.com",
    ctaLabel: "Visit Live Store",
    scopePreset: "ecommerce",
    accentHex: "#F59E0B",
  },
  {
    id: "elaf-kuraysh",
    index: "02",
    name: "Elaf Kuraysh",
    category: "POS & Store Accounting",
    tagline:
      "Offline-first Windows desktop & web accounting suite for retail operations.",
    status: "Shipped v1.9.3",
    highlights: [
      "Inventory, vendors, sales & returns",
      "Printable receipts with QR codes",
      "Role-based auth & profit reports",
      "Hardware-bound license activation",
    ],
    stack: ["Electron", "React", "Node.js", "SQLite"],
    ctaLabel: "Request Live Demo",
    scopePreset: "business-system",
    accentHex: "#10B981",
  },
  {
    id: "water-station",
    index: "03",
    name: "Water Station System",
    category: "Operations & FIFO Accounting",
    tagline:
      "Dual-currency LBP/USD financial engine with FIFO costing, payroll & backups.",
    status: "Web + Desktop Ready",
    highlights: [
      "Zero-drift decimal.js accounting",
      "Live LBP / USD rate snapshots",
      "Automated FIFO batch & BOM engine",
      "One-click VACUUM backup & restore",
    ],
    stack: ["Next.js", "Prisma", "SQLite", "decimal.js"],
    liveUrl: "https://waterstationsystem.fly.dev/",
    ctaLabel: "Open Preview",
    scopePreset: "business-system",
    accentHex: "#0EA5E9",
  },
  {
    id: "fantasy-roadblock",
    index: "04",
    name: "Fantasy Roadblock",
    category: "Real-Time Web Game & AI Bot",
    tagline:
      "Bilingual EN/AR daily prediction game for Lebanon's road closures—powered by an AI Telegram watcher bot.",
    status: "Live Production",
    highlights: [
      "English & Arabic (RTL) ultra-light PWA",
      "Auto 1×–3× underdog multipliers & scoring",
      "20-player public & private friend leagues",
      "Gemini AI bot auto-parses live road alerts",
    ],
    stack: ["React", "TypeScript", "Supabase", "Gemini AI", "PWA"],
    liveUrl: "https://fantasyroadblock.vercel.app/",
    ctaLabel: "Play Live App",
    scopePreset: "custom-web-app",
    accentHex: "#F43F5E",
  },
];

export const BRIEF_SCOPES: { id: ServiceScopeId; label: string; hint: string }[] = [
  { id: "ecommerce", label: "Online Store", hint: "Catalog, cart, delivery" },
  {
    id: "business-system",
    label: "Business System",
    hint: "POS, inventory, accounting",
  },
  { id: "custom-web-app", label: "Custom Web App", hint: "Dashboard, SaaS, AI" },
  { id: "other", label: "Something Else", hint: "Let's scope it together" },
];

export const BRIEF_TIMELINES = [
  "ASAP (2–4 weeks)",
  "1–2 months",
  "Flexible",
] as const;

export const BRIEF_BUDGETS = [
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000+",
  "Not sure yet",
] as const;
