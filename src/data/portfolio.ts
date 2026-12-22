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
  previewImage: string;
  displayUrl: string;
  embeddable?: boolean;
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
  description: string;
  points: string[];
  featured?: boolean;
  ctaLabel: string;
  defaultTopic: string;
  defaultBudget: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  detail: string;
  deliverable: string;
  accent: AccentTheme;
}

export interface FaqItem {
  question: string;
  answer: string;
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
  availability: "Available for freelance projects & technical retainers",
  responseSla: "Replies within 24 hours via WhatsApp or Email",
};

export const CATEGORY_TABS: { id: ProjectCategory; label: string; accent?: AccentTheme }[] = [
  { id: "all", label: "All Fields" },
  { id: "crm-fintech", label: "CRM & FinTech", accent: "amber" },
  { id: "saas-pos", label: "SaaS & Inventory POS", accent: "emerald" },
  { id: "browser-enterprise", label: "Enterprise Extensions", accent: "indigo" },
  { id: "realtime-web", label: "Real-Time Web", accent: "sky" },
];

export const ACCENT_STYLES: Record<
  AccentTheme,
  {
    pill: string;
    borderHover: string;
    text: string;
    dot: string;
    ring: string;
    softBg: string;
    topBar: string;
    iconBox: string;
    activeTab: string;
    metricBg: string;
  }
> = {
  emerald: {
    pill: "border-emerald-200/90 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300",
    borderHover: "hover:border-emerald-400/75 dark:hover:border-emerald-500/50",
    text: "text-emerald-700 dark:text-emerald-400",
    dot: "bg-emerald-500",
    ring: "ring-emerald-500/20",
    softBg: "bg-emerald-50/80 dark:bg-emerald-500/10",
    topBar: "from-emerald-500 via-teal-500 to-emerald-400",
    iconBox: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/25",
    activeTab: "bg-emerald-700 text-white shadow-xs dark:bg-emerald-500 dark:text-slate-950",
    metricBg: "border-emerald-200/60 bg-emerald-50/45 dark:border-emerald-500/20 dark:bg-emerald-500/[0.06]",
  },
  amber: {
    pill: "border-amber-200/90 bg-amber-50 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300",
    borderHover: "hover:border-amber-400/75 dark:hover:border-amber-500/50",
    text: "text-amber-700 dark:text-amber-400",
    dot: "bg-amber-500",
    ring: "ring-amber-500/20",
    softBg: "bg-amber-50/80 dark:bg-amber-500/10",
    topBar: "from-amber-500 via-orange-500 to-amber-400",
    iconBox: "bg-amber-50 text-amber-700 ring-1 ring-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/25",
    activeTab: "bg-amber-600 text-white shadow-xs dark:bg-amber-400 dark:text-slate-950",
    metricBg: "border-amber-200/60 bg-amber-50/45 dark:border-amber-500/20 dark:bg-amber-500/[0.06]",
  },
  indigo: {
    pill: "border-indigo-200/90 bg-indigo-50 text-indigo-800 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300",
    borderHover: "hover:border-indigo-400/75 dark:hover:border-indigo-500/50",
    text: "text-indigo-700 dark:text-indigo-400",
    dot: "bg-indigo-500",
    ring: "ring-indigo-500/20",
    softBg: "bg-indigo-50/80 dark:bg-indigo-500/10",
    topBar: "from-indigo-600 via-violet-500 to-indigo-400",
    iconBox: "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200/80 dark:bg-indigo-500/15 dark:text-indigo-300 dark:ring-indigo-500/25",
    activeTab: "bg-indigo-700 text-white shadow-xs dark:bg-indigo-400 dark:text-slate-950",
    metricBg: "border-indigo-200/60 bg-indigo-50/45 dark:border-indigo-500/20 dark:bg-indigo-500/[0.06]",
  },
  sky: {
    pill: "border-sky-200/90 bg-sky-50 text-sky-800 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300",
    borderHover: "hover:border-sky-400/75 dark:hover:border-sky-500/50",
    text: "text-sky-700 dark:text-sky-400",
    dot: "bg-sky-500",
    ring: "ring-sky-500/20",
    softBg: "bg-sky-50/80 dark:bg-sky-500/10",
    topBar: "from-sky-500 via-cyan-500 to-blue-500",
    iconBox: "bg-sky-50 text-sky-700 ring-1 ring-sky-200/80 dark:bg-sky-500/15 dark:text-sky-300 dark:ring-sky-500/25",
    activeTab: "bg-sky-700 text-white shadow-xs dark:bg-sky-400 dark:text-slate-950",
    metricBg: "border-sky-200/60 bg-sky-50/45 dark:border-sky-500/20 dark:bg-sky-500/[0.06]",
  },
};

export const PROJECTS: Project[] = [
  {
    id: "supreme-power-crm",
    title: "Supreme Power Tech CRM",
    tagline: "Commercial storefront, quoting engine, services CRM & PayHero M-Pesa checkout",
    category: "crm-fintech",
    fieldLabel: "CRM & FinTech Commerce",
    domainTag: "B2B / Service Commerce",
    status: "Live Storefront",
    accent: "amber",
    previewType: "crm",
    previewImage: "/previews/crm.webp",
    displayUrl: "crm-eight-olive-20.vercel.app",
    embeddable: true,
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
    liveUrl: "https://crm-eight-olive-20.vercel.app",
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
    previewImage: "/previews/afyastock.webp",
    displayUrl: "afyastock.com",
    embeddable: false,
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
    liveUrl: "https://www.afyastock.com",
    githubUrl: "https://github.com/lewisnakhungu/cursor",
    inquiryTopic: "Custom Web App / SaaS",
  },
  {
    id: "taifacare-ext",
    title: "TaifaCare Nurse Suite",
    tagline: "Cross-browser Manifest V3 enterprise extension & hospital staff portal",
    category: "browser-enterprise",
    fieldLabel: "Enterprise Extensions",
    domainTag: "Browser Engineering · Hospital EHR",
    status: "Live Portal & MV3",
    accent: "indigo",
    previewType: "taifacare",
    previewImage: "/previews/taifacare.webp",
    displayUrl: "taifacare-accelerator.vercel.app",
    embeddable: true,
    summary:
      "A Manifest V3 browser extension (Chrome, Edge, Brave & Firefox) and hospital staff portal that injects an isolated full-screen React 19 workspace directly onto OpenMRS 3.x / KenyaEMR — surfacing hospital-scoped ward census, NEWS2 alerts, shift eMAR grids, and cloud-synced order sets.",
    challenge:
      "Enterprise hospital portals often bury critical shift data behind slow multi-tab screens, creating friction for clinicians who need instant visibility into ward census, overdue medications, and abnormal labs.",
    solution:
      "Built a zero-conflict Shadow DOM React 19 + TypeScript + Tailwind v4 extension paired with a live staff distribution portal that dynamically discovers facility metadata via OpenMRS REST, enforces mandatory 5-Rights medication verification, flags NEWS2 escalations, and writes to FHIR R4.",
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
    liveUrl: "https://taifacare-accelerator.vercel.app",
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
    previewImage: "/previews/telemedx.webp",
    displayUrl: "telehealth-project.vercel.app",
    embeddable: true,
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
    title: "Multi-Tenant SaaS & Inventory POS Platforms",
    accent: "emerald",
    description:
      "Full-stack web software built to handle complex daily operations — multi-branch accounts, strict stock rules, bulk imports, and offline-capable workflows.",
    deliverables: [
      "Next.js / React + TypeScript end-to-end engineering",
      "PostgreSQL schema design, migrations & RBAC",
      "Offline-ready PWAs & high-speed reporting",
    ],
    bestFor: "SaaS founders, pharmacies, distributors & operations-heavy teams",
    inquiryTopic: "Custom Web App / SaaS",
  },
  {
    id: "extensions-integrations",
    number: "03",
    title: "Browser Extensions, EHR & Legacy System Overlays",
    accent: "indigo",
    description:
      "Modernize slow enterprise or clinical portals without ripping out legacy backends — using cross-browser Manifest V3 extensions and clean API integrations.",
    deliverables: [
      "Chrome, Edge & Firefox MV3 Shadow DOM extensions",
      "OpenMRS / FHIR R4 & third-party REST integrations",
      "High-clarity workflows informed by BSN clinical rigor",
    ],
    bestFor: "Hospitals, enterprise ops teams & platforms needing workflow acceleration",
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
    description: "Clear written scope, milestone schedule, and a production-deployed system you own 100%.",
    points: [
      "Defined deliverables & transparent pricing before code starts",
      "Weekly live staging previews you can test on desktop & phone",
      "Full GitHub handover, docs & Vercel/cloud deployment",
    ],
    featured: true,
    ctaLabel: "Request Fixed-Scope Estimate",
    defaultTopic: "Custom Web App / SaaS",
    defaultBudget: "$1,000 – $3,000",
  },
  {
    title: "Monthly Product Retainer",
    cadence: "Ongoing Partner",
    description: "Dedicated senior engineering capacity for startups and businesses shipping continuously.",
    points: [
      "Consistent weekly feature delivery & UI/UX polish",
      "Payment, database & API maintenance as customer volume grows",
      "Direct WhatsApp & Slack/email access with fast turnaround",
    ],
    ctaLabel: "Discuss a Retainer",
    defaultTopic: "CRM & Business Automation",
    defaultBudget: "Monthly Retainer",
  },
  {
    title: "Technical Audit & Rescue",
    cadence: "1 – 2 Weeks",
    description: "Harden an existing web app, fix broken checkout/auth flows, or modernize cluttered UX.",
    points: [
      "Database transaction, RBAC & payment reliability review",
      "Automated regression tests & critical production fixes",
      "Clear engineering roadmap for your next growth phase",
    ],
    ctaLabel: "Book a Technical Audit",
    defaultTopic: "Technical Audit / Rescue",
    defaultBudget: "Under $1,000",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & Business Scope",
    accent: "amber",
    detail:
      "We clarify your revenue goals, user roles, edge cases, and operational bottlenecks — whether commerce, SaaS, or clinical.",
    deliverable: "Written Scope & Milestones",
  },
  {
    step: "02",
    title: "Architecture & UI Blueprint",
    accent: "indigo",
    detail:
      "I design the data model, security boundaries, and interface flows upfront so every screen serves a concrete purpose.",
    deliverable: "DB Schema & UI Flows",
  },
  {
    step: "03",
    title: "Weekly Live Builds",
    accent: "emerald",
    detail:
      "You review working staging links every week, test real flows early, and steer priorities while iteration is fast.",
    deliverable: "Weekly Staging Preview",
  },
  {
    step: "04",
    title: "Testing, Launch & Support",
    accent: "sky",
    detail:
      "Automated checks, clean production rollout, documentation, and post-launch support so your team runs smoothly.",
    deliverable: "Live Deploy + Full Repo",
  },
];

export const PRINCIPLES = [
  {
    title: "Transactional Safety",
    detail: "Atomic SQL locks, verified payment callbacks, and strict RBAC so revenue and inventory stay accurate.",
    accent: "amber" as AccentTheme,
  },
  {
    title: "Workflow-First UX",
    detail: "Interfaces designed for busy staff on real screens — fast keyboard paths, clear hierarchy, zero clutter.",
    accent: "emerald" as AccentTheme,
  },
  {
    title: "Full Client Ownership",
    detail: "Clean TypeScript codebases pushed directly to your GitHub and deployed to your own cloud accounts.",
    accent: "indigo" as AccentTheme,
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

export const FAQS: FaqItem[] = [
  {
    question: "How are projects priced and paid?",
    answer:
      "Fixed-scope projects are broken into clear milestones (typically 40% kickoff, 30% staging preview, 30% production handover). Monthly retainers are billed upfront each month. Both Kenyan (M-Pesa / bank transfer) and international payment options are supported.",
  },
  {
    question: "Do I own 100% of the code, database, and hosting accounts?",
    answer:
      "Yes — always. Everything is deployed under your Vercel, Neon/PostgreSQL, domain, and GitHub accounts with clean documentation so your business is never locked into a vendor.",
  },
  {
    question: "Can you integrate M-Pesa (PayHero / Daraja) or fix an existing codebase?",
    answer:
      "Yes. I regularly integrate verified M-Pesa payment flows, audit auth/RBAC boundaries, resolve inventory race conditions, and modernize slow UIs inside existing Next.js, React, or PostgreSQL apps.",
  },
  {
    question: "Do you work with international clients outside Kenya?",
    answer:
      "Yes. I'm based in Nairobi (EAT / UTC+3), which overlaps cleanly with European business hours and East Coast US mornings. Async updates, Loom/staging previews, and WhatsApp/Slack check-ins keep communication effortless.",
  },
  {
    question: "What happens after we launch?",
    answer:
      "Every launch includes a post-launch stabilization window to fix any edge cases quickly, plus optional monthly retainer support if you want ongoing feature development, monitoring, and upgrades.",
  },
];
