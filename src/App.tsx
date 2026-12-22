import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Briefcase,
  CheckCircle2,
  Code2,
  Github,
  Globe,
  Layers,
  Lock,
  MessageCircle,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import {
  ACCENT_STYLES,
  CATEGORY_TABS,
  ENGAGEMENT_MODELS,
  PRINCIPLES,
  PROCESS_STEPS,
  PROFILE,
  PROJECTS,
  SERVICES,
  STACK_GROUPS,
  type Project,
  type ProjectCategory,
} from "./data/portfolio";
import { useNairobiTime } from "./hooks/useReveal";
import { Navbar } from "./components/Navbar";
import { Reveal } from "./components/Reveal";
import { ProjectPreview } from "./components/ProjectPreview";
import { CaseStudyModal } from "./components/CaseStudyModal";
import { FaqSection } from "./components/FaqSection";
import { ContactSection } from "./components/ContactSection";

const SERVICE_ICONS: Record<string, LucideIcon> = {
  "crm-commerce": Briefcase,
  "saas-web-apps": Layers,
  "extensions-integrations": Blocks,
  "business-sites": Globe,
};

const FIELD_ICONS: Record<Project["id"], LucideIcon> = {
  "supreme-power-crm": Briefcase,
  afyastock: Layers,
  "taifacare-ext": Blocks,
  telemedx: Globe,
};

export function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.localStorage.getItem("ln-theme") === "dark";
    } catch {
      return false;
    }
  });

  const [category, setCategory] = useState<ProjectCategory>("all");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [selectedTopic, setSelectedTopic] = useState("CRM & Business Automation");
  const [selectedBudget, setSelectedBudget] = useState("$1,000 – $3,000");
  const [showFloatingWa, setShowFloatingWa] = useState(false);

  const nairobiTime = useNairobiTime();

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      window.localStorage.setItem("ln-theme", darkMode ? "dark" : "light");
    } catch {
      // Storage unavailable
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", darkMode ? "#090B0F" : "#F8F7F4");
    }
  }, [darkMode]);

  useEffect(() => {
    const onScroll = () => setShowFloatingWa(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredProjects =
    category === "all" ? PROJECTS : PROJECTS.filter((project) => project.category === category);

  const handleInquire = (topic: string, budget?: string) => {
    setSelectedTopic(topic);
    if (budget) setSelectedBudget(budget);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8F7F4] text-[#0F172A] transition-colors dark:bg-[#090B0F] dark:text-[#F4F4F6]">
      <Navbar darkMode={darkMode} onToggleTheme={() => setDarkMode((prev) => !prev)} />

      <main>
        {/* Hero Section */}
        <section className="bg-studio-grid relative overflow-hidden border-b border-neutral-200/80 dark:border-neutral-800/80">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-slate-900/12 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-slate-800 shadow-xs backdrop-blur dark:border-white/15 dark:bg-white/[0.05] dark:text-neutral-200">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>{PROFILE.role}</span>
                  <span className="text-neutral-300 dark:text-neutral-600">·</span>
                  <span className="font-mono text-[11px] text-neutral-600 dark:text-neutral-400">
                    Nairobi {nairobiTime} EAT
                  </span>
                </div>

                <h1 className="mt-6 text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.5rem]">
                  Production web platforms, CRMs &amp; custom software{" "}
                  <span className="font-editorial bg-gradient-to-r from-slate-800 via-indigo-700 to-emerald-700 bg-clip-text font-normal italic text-transparent dark:from-neutral-100 dark:via-indigo-300 dark:to-emerald-300">
                    engineered across industries.
                  </span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg">
                  I&apos;m <strong className="font-semibold text-slate-950 dark:text-white">{PROFILE.name}</strong> —
                  a full-stack software engineer helping businesses, startups, and institutions ship dependable software:
                  from M-Pesa-integrated CRMs and multi-tenant POS SaaS to enterprise browser extensions and live video
                  web apps.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-neutral-200"
                  >
                    Start a Project
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-emerald-600/35 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-900 shadow-xs transition hover:bg-emerald-100 dark:border-emerald-500/35 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500/25"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp {PROFILE.whatsappLocal}
                  </a>
                  <a
                    href="#work"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white/85 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white dark:border-neutral-700 dark:bg-white/[0.03] dark:text-white dark:hover:bg-white/[0.07]"
                  >
                    View Case Studies
                  </a>
                </div>

                <div className="mt-10 grid grid-cols-2 gap-4 border-t border-neutral-200/80 pt-7 dark:border-neutral-800 sm:grid-cols-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-xl font-bold tracking-tight">
                      <span className="h-2 w-2 rounded-full bg-amber-500" />
                      4 Verticals
                    </div>
                    <div className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">CRM, SaaS, MV3, Web</div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-xl font-bold tracking-tight">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      Full-Stack
                    </div>
                    <div className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">UI to Postgres &amp; APIs</div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-xl font-bold tracking-tight">
                      <span className="h-2 w-2 rounded-full bg-indigo-500" />
                      M-Pesa / FHIR
                    </div>
                    <div className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">Real-World Integrations</div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-xl font-bold tracking-tight">
                      <span className="h-2 w-2 rounded-full bg-sky-500" />
                      &lt; 24h
                    </div>
                    <div className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">Direct WhatsApp Reply</div>
                  </div>
                </div>
              </div>

              {/* Right Interactive Multi-Domain Practice Card */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-xl shadow-slate-950/[0.05] dark:border-neutral-800 dark:bg-[#101319] dark:shadow-none">
                  <div className="h-1 w-full bg-gradient-to-r from-amber-500 via-emerald-500 to-indigo-600" />

                  <div className="p-6">
                    <div className="flex items-center justify-between border-b border-neutral-200 pb-4 dark:border-neutral-800">
                      <div>
                        <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                          Cross-Industry Engineering
                        </div>
                        <div className="mt-0.5 text-base font-bold">Four Shipped Product Fields</div>
                      </div>
                      <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                        OPEN FOR WORK
                      </span>
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {PROJECTS.map((project) => {
                        const accent = ACCENT_STYLES[project.accent];
                        const Icon = FIELD_ICONS[project.id] ?? Briefcase;
                        return (
                          <button
                            key={project.id}
                            type="button"
                            onClick={() => setActiveProject(project)}
                            className={`group flex w-full items-start gap-3 rounded-xl border border-neutral-200/75 bg-[#F8F7F4]/60 p-3 text-left transition hover:-translate-y-0.5 hover:bg-white hover:shadow-xs dark:border-neutral-800/80 dark:bg-white/[0.02] dark:hover:bg-white/[0.04] ${accent.borderHover}`}
                          >
                            <div
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${accent.iconBox}`}
                            >
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="truncate text-sm font-semibold text-slate-950 dark:text-white">
                                  {project.title}
                                </span>
                                <span className={`shrink-0 font-mono text-[10px] font-medium ${accent.text}`}>
                                  {project.status}
                                </span>
                              </div>
                              <p className="mt-0.5 line-clamp-1 text-xs text-neutral-600 dark:text-neutral-400">
                                {project.tagline}
                              </p>
                            </div>
                            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900 dark:group-hover:text-white" />
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-neutral-200/80 pt-3.5 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
                      <span>Click any build to open full case study</span>
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono font-medium text-slate-800 hover:underline dark:text-neutral-200"
                      >
                        <Github className="h-3.5 w-3.5" />
                        @{PROFILE.githubHandle}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Selected Work / Multi-Field Case Studies */}
        <section id="work" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-700 dark:text-indigo-400">
                  Selected Case Studies
                </span>
                <h2 className="mt-2.5 text-3xl font-bold tracking-tight sm:text-4xl">
                  Four distinct industries,{" "}
                  <span className="font-editorial font-normal italic text-slate-700 dark:text-neutral-300">
                    one engineering standard.
                  </span>
                </h2>
              </div>

              <div
                className="flex flex-wrap gap-1.5 rounded-xl border border-neutral-200 bg-white p-1.5 shadow-2xs dark:border-neutral-800 dark:bg-[#101319]"
                role="group"
                aria-label="Filter projects by field"
              >
                {CATEGORY_TABS.map((tab) => {
                  const active = category === tab.id;
                  const count =
                    tab.id === "all"
                      ? PROJECTS.length
                      : PROJECTS.filter((project) => project.category === tab.id).length;
                  const accent = tab.accent ? ACCENT_STYLES[tab.accent] : null;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCategory(tab.id)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? accent
                            ? accent.activeTab
                            : "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                          : "text-neutral-600 hover:bg-neutral-100 hover:text-slate-950 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
                      }`}
                    >
                      {accent && !active && <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />}
                      <span>{tab.label}</span>
                      <span className={`font-mono text-[10px] ${active ? "opacity-80" : "opacity-55"}`}>{count}</span>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <div className="mt-10 grid gap-7 lg:grid-cols-2">
              {filteredProjects.map((project, idx) => {
                const accent = ACCENT_STYLES[project.accent];
                return (
                  <Reveal key={project.id} delay={idx * 60} className="h-full">
                    <article
                      className={`group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200/90 bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-slate-950/[0.06] dark:border-neutral-800 dark:bg-[#101319] ${accent.borderHover}`}
                    >
                      <div>
                        {/* Subtle Domain Accent Ribbon */}
                        <div className={`h-1 w-full bg-gradient-to-r ${accent.topBar}`} />

                        <div className="p-6 pb-0">
                          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${accent.pill}`}
                            >
                              <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
                              {project.fieldLabel}
                            </span>
                            <span className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 font-mono text-[11px] text-neutral-600 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">
                              {project.status}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setActiveProject(project)}
                            className="relative block w-full overflow-hidden rounded-xl border border-neutral-200/80 bg-slate-950 p-1 text-left transition duration-300 group-hover:scale-[1.01] dark:border-neutral-800"
                            aria-label={`Inspect ${project.title} case study`}
                          >
                            <div className="flex items-center justify-between px-2 py-1">
                              <div className="flex items-center gap-1">
                                <span className="h-1.5 w-1.5 rounded-full bg-rose-400/80" />
                                <span className="h-1.5 w-1.5 rounded-full bg-amber-300/80" />
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
                              </div>
                              <span className="font-mono text-[10px] text-neutral-400">
                                {project.liveUrl ? project.liveUrl.replace("https://", "") : `${project.id}.private`}
                              </span>
                              <span className="font-mono text-[10px] text-neutral-500 opacity-0 transition group-hover:opacity-100">
                                Inspect ↗
                              </span>
                            </div>
                            <ProjectPreview type={project.previewType} compact />
                          </button>

                          <div className="mt-5">
                            <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                              {project.domainTag}
                            </div>
                            <h3 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">{project.title}</h3>
                            <p className="mt-1 text-sm font-medium text-neutral-700 dark:text-neutral-300">
                              {project.tagline}
                            </p>
                            <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                              {project.summary}
                            </p>
                          </div>

                          <div className="mt-5 grid grid-cols-3 gap-2">
                            {project.metrics.map((m) => (
                              <div key={m.label} className={`rounded-lg border px-2.5 py-2 ${accent.metricBg}`}>
                                <div className="font-mono text-[10px] uppercase text-neutral-500 dark:text-neutral-400">
                                  {m.label}
                                </div>
                                <div className={`mt-0.5 truncate text-xs font-semibold ${accent.text}`}>{m.value}</div>
                              </div>
                            ))}
                          </div>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.stack.slice(0, 6).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md bg-neutral-100 px-2 py-0.5 font-mono text-[11px] text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
                              >
                                {tech}
                              </span>
                            ))}
                            {project.stack.length > 6 && (
                              <span className="rounded-md bg-neutral-100 px-2 py-0.5 font-mono text-[11px] text-neutral-500 dark:bg-neutral-900 dark:text-neutral-400">
                                +{project.stack.length - 6} more
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200/80 px-6 py-4 dark:border-neutral-800">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className={`inline-flex items-center gap-1.5 text-sm font-semibold transition hover:opacity-80 ${accent.text}`}
                        >
                          Read Case Study
                          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                        </button>

                        <div className="flex items-center gap-2">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg bg-slate-950 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-neutral-200"
                            >
                              Live Site
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg border border-neutral-300 px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
                            >
                              <Github className="h-3.5 w-3.5" />
                              Code
                            </a>
                          )}
                          {project.isPrivateRepo && (
                            <span className="inline-flex items-center gap-1 rounded-lg border border-amber-300/60 bg-amber-50 px-2.5 py-1.5 text-xs font-medium text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
                              <Lock className="h-3 w-3" />
                              Private Client Repo
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Services & Engagement Models */}
        <section
          id="services"
          className="scroll-mt-20 border-y border-neutral-200/80 bg-white/60 py-20 dark:border-neutral-800/80 dark:bg-white/[0.02] sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-700 dark:text-indigo-400">
                Services &amp; Freelance Consulting
              </span>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight sm:text-4xl">
                Built around business outcomes,{" "}
                <span className="font-editorial font-normal italic text-slate-700 dark:text-neutral-300">
                  not just lines of code.
                </span>
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {SERVICES.map((service, idx) => {
                const accent = ACCENT_STYLES[service.accent];
                const Icon = SERVICE_ICONS[service.id] ?? Code2;
                return (
                  <Reveal key={service.id} delay={idx * 60} className="h-full">
                    <div
                      className={`flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200/90 bg-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-950/[0.04] dark:border-neutral-800 dark:bg-[#101319] ${accent.borderHover}`}
                    >
                      <div>
                        <div className={`h-1 w-full bg-gradient-to-r ${accent.topBar}`} />
                        <div className="p-6 pb-0">
                          <div className="flex items-center justify-between">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${accent.pill}`}
                            >
                              SERVICE {service.number}
                            </span>
                            <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${accent.iconBox}`}>
                              <Icon className="h-4 w-4" />
                            </span>
                          </div>
                          <h3 className="mt-4 text-xl font-bold tracking-tight">{service.title}</h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                            {service.description}
                          </p>
                          <ul className="mt-4 space-y-2">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-sm text-neutral-700 dark:text-neutral-300"
                              >
                                <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${accent.text}`} />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-4 border-t border-neutral-200/80 px-6 py-4 dark:border-neutral-800">
                        <span className="text-xs text-neutral-500 dark:text-neutral-400">
                          <strong className="font-medium text-neutral-700 dark:text-neutral-300">Best for:</strong>{" "}
                          {service.bestFor}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleInquire(service.inquiryTopic)}
                          className={`shrink-0 inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${accent.softBg} ${accent.text} hover:opacity-85`}
                        >
                          Scope this →
                        </button>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            {/* Engagement Models */}
            <div className="mt-16">
              <Reveal className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-bold tracking-tight">Flexible Engagement Models</h3>
                <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                  Clear milestones · Full IP ownership
                </span>
              </Reveal>

              <div className="grid gap-5 lg:grid-cols-3">
                {ENGAGEMENT_MODELS.map((model, idx) => (
                  <Reveal key={model.title} delay={idx * 60} className="h-full">
                    <div
                      className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 transition hover:-translate-y-0.5 ${
                        model.featured
                          ? "border-slate-800 bg-slate-950 text-white shadow-xl shadow-slate-950/15 dark:border-indigo-400/30 dark:bg-[#111624]"
                          : "border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#101319]"
                      }`}
                    >
                      {model.featured && (
                        <div
                          aria-hidden
                          className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-emerald-500/15 blur-2xl"
                        />
                      )}

                      <div className="relative">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-lg font-bold">{model.title}</h4>
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                              model.featured
                                ? "bg-emerald-400/20 text-emerald-300"
                                : "bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300"
                            }`}
                          >
                            {model.cadence}
                          </span>
                        </div>
                        <p
                          className={`mt-2.5 text-sm leading-relaxed ${
                            model.featured ? "text-neutral-300" : "text-neutral-600 dark:text-neutral-400"
                          }`}
                        >
                          {model.description}
                        </p>
                        <ul className="mt-4 space-y-2">
                          {model.points.map((point) => (
                            <li
                              key={point}
                              className={`flex items-start gap-2 text-xs leading-relaxed ${
                                model.featured ? "text-neutral-200" : "text-neutral-700 dark:text-neutral-300"
                              }`}
                            >
                              <CheckCircle2
                                className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                  model.featured ? "text-emerald-400" : "text-indigo-600 dark:text-indigo-400"
                                }`}
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="relative mt-6 pt-4">
                        <button
                          type="button"
                          onClick={() => handleInquire(model.defaultTopic, model.defaultBudget)}
                          className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold transition ${
                            model.featured
                              ? "bg-white text-slate-950 hover:bg-neutral-200"
                              : "border border-neutral-300 text-slate-900 hover:bg-neutral-100 dark:border-neutral-700 dark:text-white dark:hover:bg-neutral-800"
                          }`}
                        >
                          {model.ctaLabel}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-700 dark:text-indigo-400">
                Working Together
              </span>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight sm:text-4xl">
                A transparent, predictable{" "}
                <span className="font-editorial font-normal italic text-slate-700 dark:text-neutral-300">
                  4-step delivery workflow.
                </span>
              </h2>
            </Reveal>

            <div className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {/* Desktop timeline connector */}
              <div
                aria-hidden
                className="pointer-events-none absolute top-9 right-[12%] left-[12%] hidden h-[2px] bg-gradient-to-r from-amber-400/50 via-indigo-500/50 to-sky-400/50 lg:block"
              />

              {PROCESS_STEPS.map((item, idx) => {
                const accent = ACCENT_STYLES[item.accent];
                return (
                  <Reveal key={item.step} delay={idx * 70} className="h-full">
                    <div className="relative flex h-full flex-col justify-between rounded-2xl border border-neutral-200/90 bg-white p-6 dark:border-neutral-800 dark:bg-[#101319]">
                      <div>
                        <div
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-bold ${accent.iconBox}`}
                        >
                          {item.step}
                        </div>
                        <h3 className="mt-4 text-base font-bold">{item.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                          {item.detail}
                        </p>
                      </div>
                      <div className="mt-5 border-t border-neutral-200/80 pt-3.5 dark:border-neutral-800">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                          Deliverable
                        </span>
                        <div className={`mt-0.5 text-xs font-semibold ${accent.text}`}>{item.deliverable}</div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* About & Stack */}
        <section
          id="about"
          className="scroll-mt-20 border-t border-neutral-200/80 bg-white/60 py-20 dark:border-neutral-800/80 dark:bg-white/[0.02] sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12">
              <Reveal className="lg:col-span-6">
                <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-700 dark:text-indigo-400">
                  About Lewis
                </span>
                <h2 className="mt-2.5 text-3xl font-bold tracking-tight sm:text-4xl">
                  Systems thinking built for{" "}
                  <span className="font-editorial font-normal italic text-slate-700 dark:text-neutral-300">
                    high-stakes daily work.
                  </span>
                </h2>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                  <p>
                    I&apos;m a Nairobi-based full-stack engineer who adapts rapidly across domains — shipping commercial
                    CRMs and M-Pesa checkouts, multi-tenant retail POS platforms, cross-browser enterprise extensions,
                    and real-time video web apps.
                  </p>
                  <p>
                    My background in Nursing (BSN) gives me an unusual edge in software consulting: I&apos;ve operated
                    in environments where cluttered tools and data errors have real consequences. I carry that exact
                    discipline into every client engagement — delivering{" "}
                    <strong className="font-semibold text-slate-950 dark:text-white">
                      clean architecture, strict data safety, and interfaces teams genuinely enjoy using.
                    </strong>
                  </p>
                </div>

                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  {PRINCIPLES.map((principle) => {
                    const accent = ACCENT_STYLES[principle.accent];
                    return (
                      <div
                        key={principle.title}
                        className="rounded-xl border border-neutral-200/90 bg-white p-3.5 dark:border-neutral-800 dark:bg-[#101319]"
                      >
                        <div className="flex items-center gap-1.5">
                          <ShieldCheck className={`h-3.5 w-3.5 shrink-0 ${accent.text}`} />
                          <span className="text-xs font-bold text-slate-950 dark:text-white">{principle.title}</span>
                        </div>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                          {principle.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </Reveal>

              <Reveal className="lg:col-span-6" delay={80}>
                <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#101319]">
                  <div className="h-1 w-full bg-gradient-to-r from-indigo-600 via-emerald-500 to-amber-500" />
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      <Code2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                      Core Engineering Stack
                    </div>

                    <div className="mt-5 space-y-5">
                      {STACK_GROUPS.map((group) => {
                        const accent = ACCENT_STYLES[group.accent];
                        return (
                          <div key={group.title}>
                            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                              <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
                              {group.title}
                            </h3>
                            <div className="mt-2.5 flex flex-wrap gap-2">
                              {group.items.map((skill) => (
                                <span
                                  key={skill}
                                  className="rounded-lg border border-neutral-200 bg-[#F8F7F4] px-2.5 py-1 font-mono text-xs text-neutral-700 transition hover:border-neutral-300 dark:border-neutral-800 dark:bg-black/30 dark:text-neutral-300 dark:hover:border-neutral-700"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Client FAQ Accordion */}
        <FaqSection />

        {/* Contact & Project Brief */}
        <ContactSection
          selectedTopic={selectedTopic}
          onTopicChange={setSelectedTopic}
          selectedBudget={selectedBudget}
          onBudgetChange={setSelectedBudget}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-200/80 py-10 dark:border-neutral-800/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-neutral-500 sm:flex-row sm:px-6 lg:px-8 dark:text-neutral-400">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-950 font-editorial text-sm font-semibold text-white dark:bg-white dark:text-slate-950">
              {PROFILE.monogram}
            </span>
            <span>
              © {new Date().getFullYear()} {PROFILE.name}. Nairobi, Kenya.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#work" className="hover:text-slate-950 dark:hover:text-white">
              Work
            </a>
            <a href="#services" className="hover:text-slate-950 dark:hover:text-white">
              Services
            </a>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium hover:text-emerald-700 dark:hover:text-emerald-400"
            >
              WhatsApp ({PROFILE.whatsappLocal})
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-950 dark:hover:text-white"
            >
              GitHub
            </a>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-slate-950 dark:hover:text-white">
              Email
            </a>
          </div>
        </div>
      </footer>

      {/* Subtle Floating WhatsApp Quick-Chat Pill (appears after scrolling past hero) */}
      <a
        href={PROFILE.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Chat on WhatsApp ${PROFILE.whatsappLocal}`}
        className={`fixed right-5 bottom-5 z-30 inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-slate-950/20 transition duration-300 hover:bg-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-600 dark:hover:bg-emerald-500 ${
          showFloatingWa ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-emerald-400 dark:bg-white" />
        <MessageCircle className="h-3.5 w-3.5" />
        <span>WhatsApp</span>
      </a>

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onSelectProject={setActiveProject}
        onInquire={(topic) => handleInquire(topic)}
      />
    </div>
  );
}

export default App;
