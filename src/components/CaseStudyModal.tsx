import { useEffect } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Github, Lock, MessageSquare, X } from "lucide-react";
import { ACCENT_STYLES, PROJECTS, type Project } from "../data/portfolio";
import { ProjectPreview } from "./ProjectPreview";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  onInquire: (topic: string) => void;
}

export function CaseStudyModal({ project, onClose, onSelectProject, onInquire }: CaseStudyModalProps) {
  const currentIndex = project ? PROJECTS.findIndex((item) => item.id === project.id) : -1;
  const prevProject = currentIndex >= 0 ? PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject = currentIndex >= 0 ? PROJECTS[(currentIndex + 1) % PROJECTS.length] : null;

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft" && prevProject) onSelectProject(prevProject);
      if (event.key === "ArrowRight" && nextProject) onSelectProject(nextProject);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, prevProject, nextProject, onClose, onSelectProject]);

  if (!project) return null;

  const accent = ACCENT_STYLES[project.accent];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-neutral-200 bg-[#F8F7F4] shadow-2xl dark:border-neutral-800 dark:bg-[#101319]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Domain Top Accent Hairline */}
        <div className={`h-1 w-full bg-gradient-to-r ${accent.topBar}`} />

        <div className="max-h-[calc(90vh-4px)] overflow-y-auto p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-5 dark:border-neutral-800">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${accent.pill}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
                  {project.fieldLabel}
                </span>
                <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                  {project.domainTag} · {project.status}
                </span>
              </div>
              <h3 id="case-study-title" className="mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{project.tagline}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="rounded-lg border border-neutral-200 bg-white/80 p-2 text-neutral-500 transition hover:bg-neutral-200/60 hover:text-neutral-900 dark:border-neutral-700 dark:bg-white/[0.04] dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Browser-Framed Preview */}
          <div className="mt-6 overflow-hidden rounded-xl border border-neutral-200/90 bg-slate-950 p-1.5 shadow-sm dark:border-neutral-800">
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                <span className="h-2 w-2 rounded-full bg-amber-300/80" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-[10px] text-neutral-400">
                {project.liveUrl ? project.liveUrl.replace("https://", "") : `${project.id}.internal`}
              </span>
              <span className="font-mono text-[10px] text-neutral-500">
                0{currentIndex + 1} / 0{PROJECTS.length}
              </span>
            </div>
            <ProjectPreview type={project.previewType} />
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {project.metrics.map((metric) => (
              <div key={metric.label} className={`rounded-xl border p-3.5 ${accent.metricBg}`}>
                <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  {metric.label}
                </div>
                <div className={`mt-1 text-sm font-semibold sm:text-base ${accent.text}`}>{metric.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-neutral-200/90 bg-white p-5 dark:border-neutral-800 dark:bg-white/[0.03]">
              <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Business &amp; Operational Challenge
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                {project.challenge}
              </p>
            </div>

            <div className="rounded-xl border border-neutral-200/90 bg-white p-5 dark:border-neutral-800 dark:bg-white/[0.03]">
              <h4 className={`font-mono text-xs font-medium uppercase tracking-wider ${accent.text}`}>
                Engineering Solution
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Key Capabilities Delivered
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                  <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${accent.text}`} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Technology Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-neutral-200 bg-white px-2.5 py-1 font-mono text-xs text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-5 dark:border-neutral-800">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-neutral-200"
                >
                  Visit Live Product
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-800 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
                >
                  <Github className="h-4 w-4" />
                  View Repository
                </a>
              )}
              {project.isPrivateRepo && (
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/70 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
                  <Lock className="h-3.5 w-3.5" />
                  Private Client Codebase · Walkthrough on Request
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire(project.inquiryTopic);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              <MessageSquare className="h-4 w-4" />
              Build Something Similar
            </button>
          </div>

          {/* Prev / Next Case Study Switcher */}
          {prevProject && nextProject && (
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-neutral-200/80 pt-4 text-xs dark:border-neutral-800">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-medium text-neutral-600 transition hover:bg-neutral-200/60 hover:text-slate-950 dark:text-neutral-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Prev:</span> {prevProject.title}
              </button>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-medium text-neutral-600 transition hover:bg-neutral-200/60 hover:text-slate-950 dark:text-neutral-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
              >
                <span className="hidden sm:inline">Next:</span> {nextProject.title}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
