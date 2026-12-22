export type ProjectCategory =
  | "all"
  | "saas-pos"
  | "crm-fintech"
  | "browser-enterprise"
  | "realtime-web";

export type PreviewType = "afyastock" | "taifacare" | "crm" | "telemedx";
export type AccentTheme = "emerald" | "amber" | "indigo" | "sky";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, "all">;
  fieldLabel: string;
  domainTag: string;
  status: string;
  accent: AccentTheme;
  previewType: PreviewType;
  summary: string;
  challenge: string;
  solution: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  isPrivateRepo?: boolean;
  inquiryTopic: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  accent: AccentTheme;
  description: string;
  deliverables: string[];
  bestFor: string;
  inquiryTopic: string;
}

export interface EngagementModel {
  title: string;
  cadence: string;
  accent: AccentTheme;
  description: string;
  points: string[];
  featured?: boolean;
}

export interface AccentStyle {
  pill: string;
  text: string;
  dot: string;
  softBg: string;
  border: string;
  gradient: string;
  gradientText: string;
  cardBg: string;
  glow: string;
  spot: string;
  tile: string;
  tileText: string;
  tileMuted: string;
  button: string;
}

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sub: string;
  tile: string;
}

export const PROFILE = {
  name: "Lewis Robert Nakhungu",
  shortName: "Lewis Nakhungu",
  monogram: "LN",
  role: "Full-Stack Software Engineer & Freelance Product Consultant",
  location: "Nairobi, Kenya · Remote Worldwide (EAT / UTC+3)",
  email: "lokiyule@gmail.com",
  whatsappLocal: "0110 369 207",
  whatsappIntl: "+254 110 369 207",
  whatsappRaw: "0110369207",
  whatsappUrl: "https://wa.me/254110369207",
  github: "https://github.com/lewisnakhungu",
  githubHandle: "lewisnakhungu",
  availability: "Taking on freelance projects & retainers",
  responseSla: "Replies within 24 hours via WhatsApp or Email",
};

export const ACCENT_STYLES: Record<AccentTheme, AccentStyle> = {
  emerald: {
    pill: "border-emerald-300 bg-emerald-100 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300",
    text: "text-emerald-600 dark:text-emerald-300",
    dot: "bg-emerald-500",
    softBg: "bg-emerald-100/80 dark:bg-emerald-400/10",
    border: "border-emerald-200 dark:border-emerald-400/20",
    gradient: "from-emerald-400 via-teal-400 to-lime-300",
    gradientText:
      "bg-linear-to-r from-emerald-500 via-teal-500 to-lime-500 bg-clip-text text-transparent dark:from-emerald-300 dark:via-teal-300 dark:to-lime-300",
    cardBg:
      "bg-linear-to-br from-emerald-50 via-white to-lime-50 dark:from-emerald-950/70 dark:via-[#0D0B22] dark:to-teal-950/50",
    glow: "shadow-emerald-500/30",
    spot: "rgba(52, 211, 153, 0.24)",
    tile: "bg-linear-to-br from-lime-300 via-emerald-300 to-teal-400",
    tileText: "text-emerald-950",
    tileMuted: "text-emerald-950/75",
    button: "bg-linear-to-r from-emerald-400 via-teal-400 to-lime-300 text-emerald-950",
  },
  amber: {
    pill: "border-amber-300 bg-amber-100 text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300",
    text: "text-orange-600 dark:text-amber-300",
    dot: "bg-orange-500",
    softBg: "bg-amber-100/80 dark:bg-amber-400/10",
    border: "border-amber-200 dark:border-amber-400/20",
    gradient: "from-amber-300 via-orange-500 to-rose-500",
    gradientText:
      "bg-linear-to-r from-amber-500 via-orange-500 to-rose-500 bg-clip-text text-transparent dark:from-amber-300 dark:via-orange-400 dark:to-rose-400",
    cardBg:
      "bg-linear-to-br from-amber-50 via-white to-rose-50 dark:from-orange-950/60 dark:via-[#0D0B22] dark:to-rose-950/40",
    glow: "shadow-orange-500/30",
    spot: "rgba(251, 146, 60, 0.26)",
    tile: "bg-linear-to-br from-amber-300 via-orange-400 to-rose-400",
    tileText: "text-orange-950",
    tileMuted: "text-orange-950/75",
    button: "bg-linear-to-r from-amber-300 via-orange-400 to-rose-400 text-orange-950",
  },
  indigo: {
    pill: "border-violet-300 bg-violet-100 text-violet-800 dark:border-violet-400/30 dark:bg-violet-400/10 dark:text-violet-300",
    text: "text-violet-600 dark:text-violet-300",
    dot: "bg-violet-500",
    softBg: "bg-violet-100/80 dark:bg-violet-400/10",
    border: "border-violet-200 dark:border-violet-400/20",
    gradient: "from-indigo-500 via-violet-500 to-fuchsia-500",
    gradientText:
      "bg-linear-to-r from-indigo-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent dark:from-indigo-300 dark:via-violet-300 dark:to-fuchsia-400",
    cardBg:
      "bg-linear-to-br from-indigo-50 via-white to-fuchsia-50 dark:from-indigo-950/70 dark:via-[#0D0B22] dark:to-fuchsia-950/40",
    glow: "shadow-violet-500/35",
    spot: "rgba(167, 139, 250, 0.28)",
    tile: "bg-linear-to-br from-indigo-500 via-violet-500 to-fuchsia-500",
    tileText: "text-white",
    tileMuted: "text-white/80",
    button: "bg-linear-to-r from-indigo-500 via-violet-500 to-fuchsia-500 text-white",
  },
  sky: {
    pill: "border-sky-300 bg-sky-100 text-sky-800 dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-300",
    text: "text-sky-600 dark:text-sky-300",
    dot: "bg-sky-500",
    softBg: "bg-sky-100/80 dark:bg-sky-400/10",
    border: "border-sky-200 dark:border-sky-400/20",
    gradient: "from-sky-400 via-cyan-400 to-blue-500",
    gradientText:
      "bg-linear-to-r from-sky-500 via-cyan-500 to-blue-600 bg-clip-text text-transparent dark:from-sky-300 dark:via-cyan-300 dark:to-blue-400",
    cardBg:
      "bg-linear-to-br from-sky-50 via-white to-cyan-50 dark:from-sky-950/70 dark:via-[#0D0B22] dark:to-blue-950/50",
    glow: "shadow-sky-500/30",
    spot: "rgba(56, 189, 248, 0.26)",
    tile: "bg-linear-to-br from-cyan-300 via-sky-400 to-blue-500",
    tileText: "text-blue-950",
    tileMuted: "text-blue-950/75",
    button: "bg-linear-to-r from-sky-400 via-cyan-400 to-blue-500 text-blue-950",
  },
};

export const CATEGORY_TABS: { id: ProjectCategory; label: string; accent?: AccentTheme }[] = [
  { id: "all", label: "All Fields" },
  { id: "crm-fintech", label: "CRM & FinTech", accent: "amber" },
  { id: "saas-pos", label: "SaaS & POS", accent: "emerald" },
  { id: "browser-enterprise", label: "Enterprise Extensions", accent: "indigo" },
  { id: "realtime-web", label: "Real-Time Web", accent: "sky" },
];

export const ROTATING_WORDS = [
  { text: "CRMs", gradient: "from-amber-400 via-orange-500 to-rose-500" },
  { text: "POS systems", gradient: "from-emerald-400 via-teal-400 to-lime-400" },
  { text: "extensions", gradient: "from-indigo-400 via-violet-500 to-fuchsia-500" },
  { text: "video apps", gradient: "from-sky-400 via-cyan-400 to-blue-500" },
  { text: "storefronts", gradient: "from-pink-500 via-fuchsia-500 to-amber-400" },
];

export const MARQUEE_PRIMARY = [
  "Business CRMs",
  "M-Pesa Checkouts",
  "Multi-Tenant SaaS",
  "Inventory POS",
  "Browser Extensions",
  "Live Video Apps",
  "Client Portals",
  "Admin Dashboards",
];

export const MARQUEE_SECONDARY = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "PostgreSQL",
  "Drizzle ORM",
  "Prisma",
  "Auth.js",
  "PayHero",
  "FHIR R4",
  "Jitsi Meet",
  "Tailwind v4",
  "Vercel",
];

export const STATS: Stat[] = [
  {
    value: 4,
    label: "Industries shipped",
    sub: "Commerce · Retail · Hospitals · Consumer",
    tile: "bg-linear-to-br from-fuchsia-500 via-pink-500 to-violet-600 text-white shadow-fuchsia-500/30",
  },
  {
    value: 2,
    label: "Live production apps",
    sub: "afyastock.com & TeleMedX",
    tile: "bg-linear-to-br from-lime-300 via-emerald-300 to-teal-400 text-emerald-950 shadow-emerald-500/30",
  },
  {
    value: 24,
    prefix: "<",
    suffix: "h",
    label: "Reply time",
    sub: "Direct on WhatsApp or Email",
    tile: "bg-linear-to-br from-amber-300 via-orange-400 to-rose-400 text-orange-950 shadow-orange-500/30",
  },
  {
    value: 100,
    suffix: "%",
    label: "Code & IP ownership",
    sub: "Full GitHub handover, always",
    tile: "bg-linear-to-br from-cyan-300 via-sky-400 to-blue-500 text-blue-950 shadow-sky-500/30",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "supreme-power-crm",
    title: "Supreme Power Tech CRM",
    tagline: "Commercial storefront, quoting engine, services CRM & PayHero M-Pesa checkout",
    category: "crm-fintech",
    fieldLabel: "CRM & FinTech Commerce",
    domainTag: "B2B / Service Commerce",
    status: "Private Client Build",
    accent: "amber",
    previewType: "crm",
    summary:
      "A full-stack storefront and operations CRM engineered for client quoting, service bookings, and inventory-backed e-commerce — powered by atomic PostgreSQL stock reservations, strict Auth.js ownership isolation, PayHero M-Pesa payments, PDF quotes, and a PGlite regression suite.",
    challenge:
      "Growing hardware and technical service businesses outgrow spreadsheets quickly — leading to oversold inventory, untracked customer quotes, fragile manual M-Pesa confirmations, and security gaps in admin tooling.",
    solution:
      "Architected a Next.js 16 + Drizzle ORM platform on Neon PostgreSQL with transactional stock locking and automatic rollback, verified ADMIN role boundaries, PayHero M-Pesa payment adapters with strict status verification, Vercel Blob uploads, jsPDF quoting, and automated in-memory PGlite tests.",
    highlights: [
      "Transactional checkout with PostgreSQL stock reservation & automatic rollback safety",
      "Strict Auth.js account ownership isolation and verified ADMIN role enforcement",
      "PayHero M-Pesa checkout adapter with verified callback & staging controls",
      "Draft-to-sent quoting, jsPDF exports, Recharts revenue views & PGlite test suite",
    ],
    metrics: [
      { label: "Checkout", value: "Atomic SQL" },
      { label: "Payments", value: "PayHero M-Pesa" },
      { label: "Verification", value: "PGlite Suite" },
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Drizzle ORM",
      "Neon PostgreSQL",
      "Auth.js",
      "PayHero M-Pesa",
      "Tailwind v4",
      "jsPDF",
      "Recharts",
    ],
    isPrivateRepo: true,
    inquiryTopic: "CRM & Business Automation",
  },
  {
    id: "afyastock",
    title: "AfyaStock",
    tagline: "Multi-tenant retail POS, batch-expiry inventory SaaS & offline-first PWA",
    category: "saas-pos",
    fieldLabel: "SaaS & Inventory POS",
    domainTag: "Retail Supply Chain · Pharmacy",
    status: "Live in Production",
    accent: "emerald",
    previewType: "afyastock",
    summary:
      "A multi-tenant point-of-sale and stock control SaaS built for Kenyan pharmacies and health facilities — uniting KEML/KEMSA + brand-alias search, strict FEFO batch dispensing, role-based tenancy, bulk CSV/Excel/photo-OCR delivery ingestion, and offline PWA reliability.",
    challenge:
      "Multi-branch dispensaries and retail pharmacies lose significant margin to expired inventory, inconsistent product naming across suppliers, and intermittent connectivity during peak counter hours.",
    solution:
      "Engineered a multi-facility Next.js + Prisma + Neon PostgreSQL platform with hybrid catalog search, automated First-Expired, First-Out (FEFO) batch selection, multi-role permissions (platform admin, owner, deputy, dispenser), printable audit reports, and offline-capable PWA workflows.",
    highlights: [
      "Multi-facility tenancy with scoped RBAC across owners, deputies, and dispensers",
      "Hybrid KEML + KEMSA + brand-alias catalog search with strict FEFO dispensing",
      "Bulk supplier delivery ingestion supporting CSV, Excel, and photo OCR",
      "Offline-resilient PWA counter workflows with sales audit trails & printable reports",
    ],
    metrics: [
      { label: "Model", value: "Multi-Tenant" },
      { label: "Stock Rule", value: "Strict FEFO" },
      { label: "Uptime Mode", value: "Offline PWA" },
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL (Neon)", "PWA", "Sentry", "Vercel"],
    liveUrl: "https://afyastock.com",
    githubUrl: "https://github.com/lewisnakhungu/cursor",
    inquiryTopic: "Custom Web App / SaaS",
  },
  {
    id: "taifacare-ext",
    title: "TaifaCare Nurse Suite",
    tagline: "Cross-browser Manifest V3 enterprise extension with Shadow DOM & FHIR R4",
    category: "browser-enterprise",
    fieldLabel: "Enterprise Extensions",
    domainTag: "Browser Engineering · Hospital EHR",
    status: "Cross-Browser MV3",
    accent: "indigo",
    previewType: "taifacare",
    summary:
      "A Manifest V3 browser extension (Chrome, Edge, Brave & Firefox) that injects an isolated full-screen React 19 workspace directly onto OpenMRS 3.x / KenyaEMR portals — surfacing hospital-scoped ward census, NEWS2 alerts, shift eMAR grids, and zero-hardcoded-UUID ordering.",
    challenge:
      "Enterprise hospital portals often bury critical shift data behind slow multi-tab screens, creating friction for clinicians who need instant visibility into ward census, overdue medications, and abnormal labs.",
    solution:
      "Built a zero-conflict Shadow DOM React 19 + TypeScript + Tailwind v4 extension that dynamically discovers facility metadata via OpenMRS REST, enforces mandatory 5-Rights medication verification, flags NEWS2 escalations, and persists administrations to FHIR R4.",
    highlights: [
      "Shadow DOM isolation cleanly overlays live OpenMRS 3.x portals without CSS collisions",
      "Hospital-scoped ward census with NEWS2 escalation scoring & overdue alerts",
      "06:00–22:00 & STAT Shift eMAR grid with mandatory 5-Rights verification workflow",
      "Zero hardcoded facility UUIDs — dynamic REST metadata discovery & FHIR R4 writes",
    ],
    metrics: [
      { label: "Runtime", value: "Shadow DOM MV3" },
      { label: "Protocol", value: "OpenMRS / FHIR" },
      { label: "Safety Gate", value: "NEWS2 + 5-Rights" },
    ],
    stack: ["React 19", "TypeScript", "Tailwind v4", "Vite", "Manifest V3", "OpenMRS REST", "FHIR R4"],
    githubUrl: "https://github.com/lewisnakhungu/taifacare-ext",
    inquiryTopic: "Browser Extension / Integration",
  },
  {
    id: "telemedx",
    title: "TeleMedX",
    tagline: "Zero-install consumer web portal for guided triage, booking & live video",
    category: "realtime-web",
    fieldLabel: "Real-Time Web & Video",
    domainTag: "Consumer Portal · Telehealth",
    status: "Live Web App",
    accent: "sky",
    previewType: "telemedx",
    summary:
      "A fast, accessible consumer web application connecting remote patients directly to specialists — combining an interactive symptom triage engine, online appointment booking, browser-native Jitsi Meet video rooms, and post-consultation feedback.",
    challenge:
      "Many patients on entry-level devices avoid remote consultations when forced to download heavy native apps or navigate complex booking portals.",
    solution:
      "Built a lightweight, zero-install web consultation experience that guides users from symptom input to recommended actions, schedules specialist slots via REST persistence, launches secure Jitsi Meet video sessions in-browser, and captures care feedback.",
    highlights: [
      "Interactive symptom checker returning potential conditions & recommended next steps",
      "Frictionless specialist booking flow with persistent appointment tracking",
      "Embedded Jitsi Meet video consultations running natively in desktop & mobile browsers",
      "Integrated post-consultation feedback collection to measure service quality",
    ],
    metrics: [
      { label: "Live Video", value: "Jitsi Meet API" },
      { label: "Experience", value: "Zero-Install Web" },
      { label: "User Flow", value: "Triage → Video" },
    ],
    stack: ["JavaScript", "HTML5", "CSS3", "Jitsi Meet API", "REST Persistence", "Vercel"],
    liveUrl: "https://telehealth-project.vercel.app",
    githubUrl: "https://github.com/lewisnakhungu/telehealth-project",
    inquiryTopic: "Business Website / MVP",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "crm-commerce",
    number: "01",
    title: "Business CRMs, Storefronts & M-Pesa Payments",
    accent: "amber",
    description:
      "Revenue-critical storefronts, quoting engines, service booking portals, and inventory-safe checkouts wired cleanly to local and international payment rails.",
    deliverables: [
      "Custom CRMs, client portals & admin dashboards",
      "PayHero / M-Pesa & card payment integrations",
      "Automated PDF quotes, invoices & analytics",
    ],
    bestFor: "SMEs, hardware/service companies, agencies & growing retail brands",
    inquiryTopic: "CRM & Business Automation",
  },
  {
    id: "saas-web-apps",
    number: "02",
    title: "Multi-Tenant SaaS & Inventory POS",
    accent: "emerald",
    description:
      "Full-stack web software built to handle complex daily operations — multi-branch accounts, strict stock rules, bulk imports, and offline-capable workflows.",
    deliverables: [
      "Next.js / React + TypeScript end-to-end",
      "PostgreSQL schema design, migrations & RBAC",
      "Offline-ready PWAs & high-speed reporting",
    ],
    bestFor: "SaaS founders, pharmacies, distributors & ops-heavy teams",
    inquiryTopic: "Custom Web App / SaaS",
  },
  {
    id: "extensions-integrations",
    number: "03",
    title: "Browser Extensions & Legacy Overlays",
    accent: "indigo",
    description:
      "Modernize slow enterprise or clinical portals without ripping out legacy backends — using cross-browser Manifest V3 extensions and clean API integrations.",
    deliverables: [
      "Chrome, Edge & Firefox MV3 Shadow DOM extensions",
      "OpenMRS / FHIR R4 & third-party REST integrations",
      "High-clarity workflows informed by BSN clinical rigor",
    ],
    bestFor: "Hospitals, enterprise ops teams & platforms needing speed",
    inquiryTopic: "Browser Extension / Integration",
  },
  {
    id: "business-sites",
    number: "04",
    title: "Real-Time Web Apps, Portals & High-Converting MVPs",
    accent: "sky",
    description:
      "Fast, mobile-first booking portals, video-enabled web apps, and credible business websites engineered to launch quickly and convert real leads.",
    deliverables: [
      "Executive business sites & conversion landing pages",
      "Booking flows, live video rooms & rapid 2–4 week MVPs",
      "SEO fundamentals, analytics & clean Vercel deployment",
    ],
    bestFor: "Founders, clinics, consultants & B2B teams launching new offers",
    inquiryTopic: "Business Website / MVP",
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    title: "Fixed-Scope Project",
    cadence: "2 – 8 Weeks",
    accent: "indigo",
    description: "Clear written scope, milestone schedule, and a production-deployed system you own 100%.",
    points: [
      "Defined deliverables & transparent pricing before code starts",
      "Weekly live staging previews you can test on desktop & phone",
      "Full GitHub handover, docs & Vercel/cloud deployment",
    ],
    featured: true,
  },
  {
    title: "Monthly Product Retainer",
    cadence: "Ongoing Partner",
    accent: "amber",
    description: "Dedicated senior engineering capacity for startups and businesses shipping continuously.",
    points: [
      "Consistent weekly feature delivery & UI/UX polish",
      "Payment, database & API maintenance as customer volume grows",
      "Direct WhatsApp & Slack/email access with fast turnaround",
    ],
  },
  {
    title: "Technical Audit & Rescue",
    cadence: "1 – 2 Weeks",
    accent: "sky",
    description: "Harden an existing web app, fix broken checkout/auth flows, or modernize cluttered UX.",
    points: [
      "Database transaction, RBAC & payment reliability review",
      "Automated regression tests & critical production fixes",
      "Clear engineering roadmap for your next growth phase",
    ],
  },
];

export const PROCESS_STEPS: { step: string; title: string; detail: string; accent: AccentTheme }[] = [
  {
    step: "01",
    title: "Discovery & Business Scope",
    accent: "indigo",
    detail:
      "We clarify your revenue goals, user roles, edge cases, and operational bottlenecks — whether commerce, SaaS, or clinical.",
  },
  {
    step: "02",
    title: "Architecture & UI Blueprint",
    accent: "amber",
    detail:
      "I design the data model, security boundaries, and interface flows upfront so every screen serves a concrete purpose.",
  },
  {
    step: "03",
    title: "Weekly Live Builds",
    accent: "emerald",
    detail:
      "You review working staging links every week, test real flows early, and steer priorities while iteration is fast.",
  },
  {
    step: "04",
    title: "Testing, Launch & Support",
    accent: "sky",
    detail:
      "Automated checks, clean production rollout, documentation, and post-launch support so your team runs smoothly.",
  },
];

export const STACK_GROUPS: { title: string; accent: AccentTheme; items: string[] }[] = [
  {
    title: "Frontend & Extensions",
    accent: "indigo",
    items: ["React 19", "Next.js 16", "TypeScript", "Tailwind CSS v4", "Vite", "Offline PWA", "Chrome/Firefox MV3"],
  },
  {
    title: "Backend, Data & Testing",
    accent: "emerald",
    items: ["PostgreSQL (Neon)", "Drizzle ORM", "Prisma", "Auth.js / RBAC", "SQL Transactions", "PGlite / Vitest"],
  },
  {
    title: "Payments, Real-Time & Cloud",
    accent: "amber",
    items: ["PayHero M-Pesa", "OpenMRS / FHIR R4", "Jitsi Meet Video", "Vercel & Blob Storage", "jsPDF & Recharts", "Sentry"],
  },
];
