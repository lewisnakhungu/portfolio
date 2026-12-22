import { useEffect } from "react";
import { ArrowUpRight, CheckCircle2, Github, Lock, MessageSquare, X } from "lucide-react";
import { ACCENT_STYLES, type Project } from "../data/portfolio";
import { ProjectPreview } from "./ProjectPreview";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onInquire: (topic: string) => void;
}

export function CaseStudyModal({ project, onClose, onInquire }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const accent = ACCENT_STYLES[project.accent];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-neutral-200 bg-[#F8F7F4] p-6 shadow-2xl dark:border-neutral-800 dark:bg-[#101319] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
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
            className="rounded-lg border border-neutral-200 p-2 text-neutral-500 transition hover:bg-neutral-200/60 hover:text-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6">
          <ProjectPreview type={project.previewType} />
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-neutral-200/90 bg-white p-3.5 dark:border-neutral-800 dark:bg-white/[0.03]"
            >
              <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                {metric.label}
              </div>
              <div className="mt-1 text-sm font-semibold text-neutral-900 dark:text-white sm:text-base">
                {metric.value}
              </div>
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
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-500"
          >
            <MessageSquare className="h-4 w-4" />
            Build Something Similar
          </button>
        </div>
      </div>
    </div>
  );
}
