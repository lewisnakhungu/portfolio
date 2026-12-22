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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#08061A]/80 p-4 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className={`relative max-h-[90vh] w-full max-w-3xl rounded-[2.25rem] bg-linear-to-br p-[2.5px] shadow-2xl ${accent.gradient} ${accent.glow}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-h-[calc(90vh-5px)] overflow-y-auto rounded-[calc(2.25rem-2.5px)] bg-[#FFF8F0] p-6 sm:p-8 dark:bg-[#0E0B24]">
          <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-5 dark:border-white/10">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-mono text-[11px] font-bold ${accent.pill}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
                  {project.fieldLabel}
                </span>
                <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                  {project.domainTag} · {project.status}
                </span>
              </div>
              <h3 id="case-study-title" className="font-display mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {project.title}
              </h3>
              <p className={`mt-1 text-sm font-semibold sm:text-base ${accent.text}`}>{project.tagline}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white/80 text-slate-600 transition hover:rotate-90 hover:bg-rose-100 hover:text-rose-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-rose-500/20 dark:hover:text-rose-300"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className={`mt-6 rounded-[1.5rem] bg-linear-to-br p-[2px] shadow-xl ${accent.gradient} ${accent.glow}`}>
            <div className="rounded-[calc(1.5rem-2px)] bg-[#0D0B22] p-2.5">
              <ProjectPreview type={project.previewType} />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {project.metrics.map((metric) => (
              <div key={metric.label} className={`rounded-2xl border p-3.5 ${accent.border} ${accent.softBg}`}>
                <div className="font-mono text-[10px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  {metric.label}
                </div>
                <div className={`font-display mt-1 text-sm font-extrabold sm:text-base ${accent.text}`}>
                  {metric.value}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.5rem] border border-black/10 bg-white/80 p-5 dark:border-white/10 dark:bg-white/[0.04]">
              <h4 className="font-mono text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Business &amp; Operational Challenge
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{project.challenge}</p>
            </div>

            <div className={`rounded-[1.5rem] border p-5 ${accent.border} ${accent.cardBg}`}>
              <h4 className={`font-mono text-xs font-bold tracking-wider uppercase ${accent.text}`}>
                Engineering Solution
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">{project.solution}</p>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="font-mono text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Key Capabilities Delivered
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${accent.text}`} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <h4 className="font-mono text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Technology Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className={`rounded-full border px-3 py-1 font-mono text-xs font-semibold ${accent.pill}`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-5 dark:border-white/10">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2.5 text-sm font-bold text-white transition hover:scale-105 dark:bg-white dark:text-slate-950"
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
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-slate-900/15 px-4 py-2 text-sm font-bold text-slate-800 transition hover:border-slate-900 dark:border-white/20 dark:text-slate-200 dark:hover:border-white"
                >
                  <Github className="h-4 w-4" />
                  View Repository
                </a>
              )}
              {project.isPrivateRepo && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-100 px-3.5 py-2 text-xs font-bold text-amber-950 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-200">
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
              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-extrabold shadow-lg transition hover:scale-105 ${accent.button} ${accent.glow}`}
            >
              <MessageSquare className="h-4 w-4" />
              Build Something Similar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
