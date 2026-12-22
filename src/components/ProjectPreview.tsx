import { useEffect, useState } from "react";
import { ArrowUpRight, Globe, Image as ImageIcon, Lock } from "lucide-react";
import type { Project } from "../data/portfolio";

interface ProjectPreviewProps {
  project: Project;
  interactive?: boolean;
  onInspect?: () => void;
}

export function ProjectPreview({ project, interactive = false, onInspect }: ProjectPreviewProps) {
  const [mode, setMode] = useState<"screenshot" | "live">("screenshot");
  const [iframeLoaded, setIframeLoaded] = useState(false);

  // Reset to instant crisp screenshot whenever the modal switches to another project
  useEffect(() => {
    setMode("screenshot");
    setIframeLoaded(false);
  }, [project.id]);

  const canEmbedLive = Boolean(interactive && project.embeddable && project.liveUrl);

  const viewportContent = (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-950">
      {mode === "live" && project.liveUrl ? (
        <>
          {!iframeLoaded && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-slate-950/90 text-xs text-neutral-300">
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-neutral-600 border-t-emerald-400" />
              <span className="font-mono text-[11px]">Loading live {project.displayUrl}…</span>
            </div>
          )}
          <iframe
            src={project.liveUrl}
            title={`${project.title} live homepage`}
            onLoad={() => setIframeLoaded(true)}
            referrerPolicy="no-referrer"
            className="h-full w-full border-0 bg-white"
          />
        </>
      ) : (
        <>
          <img
            src={project.previewImage}
            alt={`${project.title} live homepage screenshot`}
            loading={interactive ? "eager" : "lazy"}
            decoding="async"
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          />
          {!interactive && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent px-3.5 pt-10 pb-3 opacity-0 transition duration-200 group-hover:opacity-100">
              <span className="rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-slate-950 shadow-sm">
                Inspect Case Study
              </span>
              <span className="rounded-md bg-slate-950/80 px-2 py-1 font-mono text-[10px] text-white backdrop-blur-xs">
                {project.displayUrl}
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );

  return (
    <div className="overflow-hidden rounded-xl border border-neutral-200/90 bg-neutral-100 shadow-xs dark:border-neutral-800 dark:bg-[#0D1017]">
      {/* Realistic Browser Chrome Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-neutral-200/90 bg-neutral-50 px-3 py-2 dark:border-neutral-800 dark:bg-[#131722]">
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-center">
          <div className="flex max-w-full items-center gap-1.5 rounded-md border border-neutral-200/90 bg-white px-2.5 py-0.5 font-mono text-[10px] text-neutral-600 dark:border-neutral-700/80 dark:bg-[#0B0E14] dark:text-neutral-300">
            <Lock className="h-2.5 w-2.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span className="truncate">{project.displayUrl}</span>
          </div>
        </div>

        {canEmbedLive ? (
          <div className="flex shrink-0 items-center gap-1 rounded-md border border-neutral-200 bg-white p-0.5 text-[10px] font-medium dark:border-neutral-700 dark:bg-[#0B0E14]">
            <button
              type="button"
              onClick={() => setMode("screenshot")}
              className={`inline-flex items-center gap-1 rounded px-2 py-0.5 transition ${
                mode === "screenshot"
                  ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                  : "text-neutral-600 hover:text-slate-950 dark:text-neutral-400 dark:hover:text-white"
              }`}
            >
              <ImageIcon className="h-2.5 w-2.5" />
              Preview
            </button>
            <button
              type="button"
              onClick={() => {
                setIframeLoaded(false);
                setMode("live");
              }}
              className={`inline-flex items-center gap-1 rounded px-2 py-0.5 transition ${
                mode === "live"
                  ? "bg-emerald-600 text-white"
                  : "text-neutral-600 hover:text-slate-950 dark:text-neutral-400 dark:hover:text-white"
              }`}
            >
              <Globe className="h-2.5 w-2.5" />
              Live Site
            </button>
          </div>
        ) : interactive && project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1 rounded-md border border-neutral-200 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:bg-[#0B0E14] dark:text-neutral-200 dark:hover:bg-neutral-800"
          >
            Open
            <ArrowUpRight className="h-2.5 w-2.5" />
          </a>
        ) : (
          <span className="hidden shrink-0 items-center gap-1 font-mono text-[10px] text-emerald-700 sm:inline-flex dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Live
          </span>
        )}
      </div>

      {onInspect && !interactive ? (
        <button
          type="button"
          onClick={onInspect}
          aria-label={`Inspect ${project.title} case study`}
          className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          {viewportContent}
        </button>
      ) : (
        viewportContent
      )}
    </div>
  );
}
