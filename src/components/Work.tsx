import { useState } from "react";
import { ArrowRight, ArrowUpRight, Github, Lock } from "lucide-react";
import { ACCENT_STYLES, CATEGORY_TABS, PROJECTS, type Project, type ProjectCategory } from "../data/portfolio";
import { ProjectPreview } from "./ProjectPreview";
import { Eyebrow, Reveal, SpotlightCard } from "./ui";

export function Work({ onOpenProject }: { onOpenProject: (project: Project) => void }) {
  const [category, setCategory] = useState<ProjectCategory>("all");
  const filtered = category === "all" ? PROJECTS : PROJECTS.filter((project) => project.category === category);

  return (
    <section id="work" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Eyebrow color="fuchsia">Selected Case Studies</Eyebrow>
            <h2 className="font-display mt-5 text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl">
              Four industries.
              <br />
              <span className="text-rainbow animate-gradient-x">One obsessive standard.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base text-slate-600 dark:text-slate-300">
              Commerce, retail supply chain, hospital IT and consumer video. Different worlds, each with its own
              colour, all held to the same engineering bar.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 lg:max-w-md lg:justify-end">
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              const style = tab.accent ? ACCENT_STYLES[tab.accent] : null;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition ${
                    active
                      ? `border-transparent shadow-lg ${style ? style.button : "bg-rainbow animate-gradient-x text-slate-950"}`
                      : "border-black/10 bg-white/70 text-slate-700 hover:-translate-y-0.5 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${active ? "bg-current opacity-60" : style ? style.dot : "bg-rainbow"}`}
                  />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-16 space-y-10">
          {filtered.map((project) => {
            const accent = ACCENT_STYLES[project.accent];
            const position = PROJECTS.indexOf(project);
            const number = String(position + 1).padStart(2, "0");
            const flip = position % 2 === 1;

            return (
              <Reveal key={project.id}>
                <SpotlightCard
                  spot={accent.spot}
                  className={`group overflow-hidden rounded-[2.25rem] border p-5 sm:p-8 lg:p-10 ${accent.border} ${accent.cardBg}`}
                >
                  <div className="grid items-center gap-10 lg:grid-cols-2">
                    <div className={flip ? "lg:order-2" : ""}>
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        aria-label={`Open ${project.title} case study`}
                        className={`block w-full rounded-[1.6rem] bg-linear-to-br ${accent.gradient} p-[3px] text-left shadow-2xl transition duration-500 group-hover:-rotate-1 group-hover:scale-[1.02] ${accent.glow}`}
                      >
                        <div className="rounded-[1.45rem] bg-[#0D0B22] p-3">
                          <div className="mb-3 flex items-center gap-1.5 px-1">
                            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                            <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                            <span className="h-2.5 w-2.5 rounded-full bg-lime-400" />
                            <span className="ml-3 truncate font-mono text-[10px] text-white/50">
                              {project.liveUrl ? project.liveUrl.replace("https://", "") : `${project.id}.private`}
                            </span>
                          </div>
                          <ProjectPreview type={project.previewType} />
                        </div>
                      </button>
                    </div>

                    <div>
                      <div className="flex items-center gap-4">
                        <span className={`font-display text-7xl leading-none font-extrabold ${accent.gradientText}`}>
                          {number}
                        </span>
                        <div className="flex flex-col items-start gap-1.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-mono text-[11px] font-semibold ${accent.pill}`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
                            {project.fieldLabel}
                          </span>
                          <span className="font-mono text-[11px] tracking-wider text-slate-500 uppercase dark:text-slate-400">
                            {project.domainTag} · {project.status}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-display mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
                        {project.title}
                      </h3>
                      <p className={`mt-2 text-base font-semibold ${accent.text}`}>{project.tagline}</p>
                      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                        {project.summary}
                      </p>

                      <div className="mt-6 grid grid-cols-3 gap-2.5">
                        {project.metrics.map((metric) => (
                          <div key={metric.label} className={`rounded-2xl px-3 py-2.5 ${accent.softBg}`}>
                            <div className="font-mono text-[10px] tracking-wider text-slate-500 uppercase dark:text-slate-400">
                              {metric.label}
                            </div>
                            <div className={`mt-0.5 truncate text-sm font-extrabold ${accent.text}`}>{metric.value}</div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-black/10 bg-white/70 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => onOpenProject(project)}
                          className={`group/btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-extrabold shadow-lg transition hover:scale-105 ${accent.button} ${accent.glow}`}
                        >
                          Read Case Study
                          <ArrowRight className="h-4 w-4 transition group-hover/btn:translate-x-1" />
                        </button>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2.5 text-sm font-bold text-white transition hover:scale-105 dark:bg-white dark:text-slate-950"
                          >
                            Live Site
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border-2 border-slate-900/15 px-4 py-2 text-sm font-bold transition hover:border-slate-900 dark:border-white/20 dark:hover:border-white"
                          >
                            <Github className="h-4 w-4" />
                            Code
                          </a>
                        )}
                        {project.isPrivateRepo && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-100 px-3.5 py-2 text-xs font-bold text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-200">
                            <Lock className="h-3.5 w-3.5" />
                            Private Client Repo
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
