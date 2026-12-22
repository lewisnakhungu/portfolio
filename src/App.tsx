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
  Sparkles,
} from "lucide-react";
import {
  ACCENT_STYLES,
  CATEGORY_TABS,
  ENGAGEMENT_MODELS,
  PROCESS_STEPS,
  PROFILE,
  PROJECTS,
  SERVICES,
  STACK_GROUPS,
  type Project,
  type ProjectCategory,
} from "./data/portfolio";
import { Navbar } from "./components/Navbar";
import { ProjectPreview } from "./components/ProjectPreview";
import { CaseStudyModal } from "./components/CaseStudyModal";
import { ContactSection } from "./components/ContactSection";

export function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    const saved = window.localStorage.getItem("ln-theme");
    if (saved) return saved === "dark";
    return false;
  });

  const [category, setCategory] = useState<ProjectCategory>("all");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [selectedTopic, setSelectedTopic] = useState("CRM & Business Automation");

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      window.localStorage.setItem("ln-theme", "dark");
    } else {
      root.classList.remove("dark");
      window.localStorage.setItem("ln-theme", "light");
    }
  }, [darkMode]);

  const filteredProjects =
    category === "all" ? PROJECTS : PROJECTS.filter((project) => project.category === category);

  const handleInquire = (topic: string) => {
    setSelectedTopic(topic);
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
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-900/15 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-slate-800 shadow-xs backdrop-blur dark:border-white/15 dark:bg-white/[0.05] dark:text-neutral-200">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>{PROFILE.role} · Nairobi, KE</span>
                </div>

                <h1 className="mt-6 text-4xl font-bold leading-[1.07] tracking-tight sm:text-5xl lg:text-[3.45rem]">
                  Production web platforms, CRMs &amp; custom software{" "}
                  <span className="font-editorial font-normal italic text-slate-700 dark:text-neutral-300">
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
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-neutral-200"
                  >
                    Start a Project
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-emerald-600/35 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-100 dark:border-emerald-500/35 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500/25"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp {PROFILE.whatsappLocal}
                  </a>
                  <a
                    href="#work"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white dark:border-neutral-700 dark:bg-white/[0.03] dark:text-white dark:hover:bg-white/[0.07]"
                  >
                    View Work
                  </a>
                </div>

                <div className="mt-10 grid grid-cols-2 gap-4 border-t border-neutral-200/80 pt-7 dark:border-neutral-800 sm:grid-cols-4">
                  <div>
                    <div className="text-xl font-bold tracking-tight">4 Verticals</div>
                    <div className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">CRM, SaaS, MV3, Web</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold tracking-tight">Full-Stack</div>
                    <div className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">UI to Postgres &amp; APIs</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold tracking-tight">M-Pesa / FHIR</div>
                    <div className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">Complex Integrations</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold tracking-tight">&lt; 24h</div>
                    <div className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">Direct WhatsApp Reply</div>
                  </div>
                </div>
              </div>

              {/* Right Multi-Domain Practice Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-xl shadow-slate-950/[0.04] dark:border-neutral-800 dark:bg-[#101319] dark:shadow-none">
                  <div className="flex items-center justify-between border-b border-neutral-200 pb-4 dark:border-neutral-800">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                        Cross-Industry Engineering
                      </div>
                      <div className="mt-0.5 text-base font-bold">Four Distinct Product Fields</div>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
                      OPEN FOR WORK
                    </span>
                  </div>

                  <div className="mt-5 space-y-3.5">
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                        <Briefcase className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">CRM, Storefronts &amp; M-Pesa FinTech</div>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400">
                          Atomic stock checkout, quoting workflows &amp; PayHero payments.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                        <Layers className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">Multi-Tenant SaaS &amp; Inventory POS</div>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400">
                          FEFO batch control, offline PWA counter mode &amp; OCR ingestion.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                        <Blocks className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">Enterprise Browser Extensions (MV3)</div>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400">
                          Shadow DOM React workspaces overlaid cleanly on legacy EHRs.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
                        <Globe className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">Real-Time Video &amp; Booking Portals</div>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400">
                          Zero-install Jitsi Meet rooms, guided triage &amp; client scheduling.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 rounded-xl border border-neutral-200/80 bg-[#F8F7F4] p-3.5 dark:border-neutral-800 dark:bg-black/30">
                    <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      <span>Quick-Jump Case Studies</span>
                      <span>Click to inspect</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs font-medium">
                      {PROJECTS.map((item) => {
                        const accent = ACCENT_STYLES[item.accent];
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveProject(item)}
                            className={`flex items-center justify-between gap-1.5 rounded-lg border border-neutral-200 bg-white px-2.5 py-2 text-left transition dark:border-neutral-800 dark:bg-white/[0.03] ${accent.borderHover}`}
                          >
                            <span className="flex min-w-0 items-center gap-1.5">
                              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`} />
                              <span className="truncate">{item.title}</span>
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-55" />
                          </button>
                        );
                      })}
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
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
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

              <div className="flex flex-wrap gap-1.5 rounded-xl border border-neutral-200 bg-white p-1.5 dark:border-neutral-800 dark:bg-[#101319]">
                {CATEGORY_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategory(tab.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      category === tab.id
                        ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                        : "text-neutral-600 hover:bg-neutral-100 hover:text-slate-950 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid gap-7 lg:grid-cols-2">
              {filteredProjects.map((project) => {
                const accent = ACCENT_STYLES[project.accent];
                return (
                  <article
                    key={project.id}
                    className={`group flex flex-col justify-between rounded-2xl border border-neutral-200/90 bg-white p-6 transition duration-200 hover:shadow-xl hover:shadow-slate-950/[0.05] dark:border-neutral-800 dark:bg-[#101319] ${accent.borderHover}`}
                  >
                    <div>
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
                        className="block w-full text-left transition duration-300 group-hover:scale-[1.01]"
                        aria-label={`Inspect ${project.title} case study`}
                      >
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
                          <div
                            key={m.label}
                            className="rounded-lg border border-neutral-200/80 bg-[#F8F7F4] px-2.5 py-2 dark:border-neutral-800 dark:bg-black/25"
                          >
                            <div className="font-mono text-[10px] uppercase text-neutral-500 dark:text-neutral-400">
                              {m.label}
                            </div>
                            <div className="mt-0.5 truncate text-xs font-semibold">{m.value}</div>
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

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200/80 pt-4 dark:border-neutral-800">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className={`inline-flex items-center gap-1.5 text-sm font-semibold transition hover:opacity-80 ${accent.text}`}
                      >
                        Read Case Study
                        <ArrowRight className="h-4 w-4" />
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
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-700 dark:text-indigo-400">
                Services &amp; Freelance Consulting
              </span>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight sm:text-4xl">
                Built around business outcomes,{" "}
                <span className="font-editorial font-normal italic text-slate-700 dark:text-neutral-300">
                  not just lines of code.
                </span>
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {SERVICES.map((service) => {
                const accent = ACCENT_STYLES[service.accent];
                return (
                  <div
                    key={service.id}
                    className={`flex flex-col justify-between rounded-2xl border border-neutral-200/90 bg-white p-6 transition dark:border-neutral-800 dark:bg-[#101319] ${accent.borderHover}`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${accent.pill}`}
                        >
                          SERVICE {service.number}
                        </span>
                        <Sparkles className="h-4 w-4 text-neutral-400" />
                      </div>
                      <h3 className="mt-3.5 text-xl font-bold tracking-tight">{service.title}</h3>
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

                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-neutral-200/80 pt-4 dark:border-neutral-800">
                      <span className="text-xs text-neutral-500 dark:text-neutral-400">
                        <strong className="font-medium text-neutral-700 dark:text-neutral-300">Best for:</strong>{" "}
                        {service.bestFor}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleInquire(service.inquiryTopic)}
                        className={`shrink-0 text-xs font-semibold hover:underline ${accent.text}`}
                      >
                        Inquire →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Engagement Models */}
            <div className="mt-14">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-bold tracking-tight">Flexible Engagement Models</h3>
                <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                  Clear milestones · Full IP ownership
                </span>
              </div>

              <div className="grid gap-5 lg:grid-cols-3">
                {ENGAGEMENT_MODELS.map((model) => (
                  <div
                    key={model.title}
                    className={`rounded-2xl border p-6 ${
                      model.featured
                        ? "border-slate-900 bg-slate-950 text-white dark:border-white/20 dark:bg-[#121722]"
                        : "border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#101319]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-lg font-bold">{model.title}</h4>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] ${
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
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-700 dark:text-indigo-400">
                Working Together
              </span>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight sm:text-4xl">
                A transparent, predictable{" "}
                <span className="font-editorial font-normal italic text-slate-700 dark:text-neutral-300">
                  4-step delivery workflow.
                </span>
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-neutral-200/90 bg-white p-6 dark:border-neutral-800 dark:bg-[#101319]"
                >
                  <div className="font-mono text-2xl font-bold text-slate-900/35 dark:text-white/30">{item.step}</div>
                  <h3 className="mt-3 text-base font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{item.detail}</p>
                </div>
              ))}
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
              <div className="lg:col-span-6">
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
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[#101319] sm:p-7">
                  <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    <Code2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                    Core Engineering Stack
                  </div>

                  <div className="mt-5 space-y-5">
                    {STACK_GROUPS.map((group) => (
                      <div key={group.title}>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                          {group.title}
                        </h3>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {group.items.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-lg border border-neutral-200 bg-[#F8F7F4] px-2.5 py-1 font-mono text-xs text-neutral-700 dark:border-neutral-800 dark:bg-black/30 dark:text-neutral-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Project Brief */}
        <ContactSection selectedTopic={selectedTopic} onTopicChange={setSelectedTopic} />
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
              className="hover:text-emerald-700 dark:hover:text-emerald-400"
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

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onInquire={handleInquire}
      />
    </div>
  );
}

export default App;
