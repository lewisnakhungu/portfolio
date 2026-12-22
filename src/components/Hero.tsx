import type { CSSProperties } from "react";
import { ArrowDown, ArrowRight, MessageCircle } from "lucide-react";
import {
  ACCENT_STYLES,
  MARQUEE_PRIMARY,
  MARQUEE_SECONDARY,
  PROFILE,
  PROJECTS,
  ROTATING_WORDS,
  STATS,
  type Project,
  type Stat,
} from "../data/portfolio";
import { useCountUp, useInView, useRotatingIndex } from "../hooks";
import { ProjectPreview } from "./ProjectPreview";
import { Aurora, Marquee } from "./ui";

const DECK_LAYOUT = [
  { top: "0%", left: "0%", rotate: "-7deg" },
  { top: "16%", left: "19%", rotate: "5deg" },
  { top: "34%", left: "2%", rotate: "-3deg" },
  { top: "52%", left: "20%", rotate: "7deg" },
];

const STICKERS = [
  { label: "M-Pesa ✓ Paid", className: "-left-3 top-[9%] rotate-[-9deg] bg-lime-300 text-lime-950", delay: "0s" },
  { label: "FHIR R4", className: "-right-2 top-[29%] rotate-[7deg] bg-fuchsia-400 text-fuchsia-950", delay: "-1.5s" },
  { label: "Offline PWA", className: "-left-4 top-[60%] rotate-[5deg] bg-cyan-300 text-cyan-950", delay: "-3s" },
  { label: "Live Video ●", className: "right-0 bottom-[3%] rotate-[-6deg] bg-amber-300 text-amber-950", delay: "-4.5s" },
];

export function Hero({ onOpenProject }: { onOpenProject: (project: Project) => void }) {
  const index = useRotatingIndex(ROTATING_WORDS.length, 2300);
  const word = ROTATING_WORDS[index];

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <Aurora />
      <div aria-hidden className="bg-dots absolute inset-0" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white/75 py-1.5 pr-4 pl-1.5 text-sm font-semibold shadow-sm backdrop-blur dark:border-white/15 dark:bg-white/5">
            <span className="flex items-center gap-1.5 rounded-full bg-[#25D366] px-2.5 py-0.5 text-xs font-extrabold text-emerald-950">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-80" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              OPEN
            </span>
            {PROFILE.availability}
          </div>

          <h1 className="font-display mt-8 text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl lg:text-[5.4rem]">
            I build
            <span className="block min-h-[1.1em] overflow-visible pb-1">
              <span
                key={index}
                className={`animate-word inline-block bg-linear-to-r ${word.gradient} bg-clip-text pr-2 text-transparent`}
              >
                {word.text}
              </span>
            </span>
            <span className="font-serif font-normal italic">that move</span> businesses forward.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            I&apos;m <strong className="font-bold text-slate-950 dark:text-white">{PROFILE.name}</strong>, a
            Nairobi-based full-stack engineer. I ship dependable software for businesses, startups and institutions:{" "}
            <span className="font-semibold text-orange-600 dark:text-amber-300">M-Pesa CRMs</span>,{" "}
            <span className="font-semibold text-emerald-600 dark:text-emerald-300">multi-tenant POS SaaS</span>,{" "}
            <span className="font-semibold text-violet-600 dark:text-violet-300">enterprise browser extensions</span>{" "}
            and <span className="font-semibold text-sky-600 dark:text-sky-300">live video web apps</span>.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="bg-rainbow animate-gradient-x group inline-flex items-center gap-2 rounded-full px-7 py-4 text-base font-extrabold text-slate-950 shadow-xl shadow-fuchsia-500/25 transition hover:scale-[1.04]"
            >
              Start a Project
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
            </a>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-base font-bold text-emerald-950 shadow-lg shadow-emerald-500/25 transition hover:scale-[1.04]"
            >
              <MessageCircle className="h-5 w-5" />
              {PROFILE.whatsappLocal}
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border-2 border-slate-900/80 px-6 py-3.5 text-base font-bold transition hover:bg-slate-950 hover:text-white dark:border-white/70 dark:hover:bg-white dark:hover:text-slate-950"
            >
              See the work
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-xs tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Shipped in
            </span>
            {PROJECTS.map((project) => {
              const accent = ACCENT_STYLES[project.accent];
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onOpenProject(project)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition hover:-translate-y-0.5 ${accent.pill}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
                  {project.fieldLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto h-[560px] w-full max-w-[500px] sm:h-[600px]">
            {PROJECTS.map((project, i) => {
              const accent = ACCENT_STYLES[project.accent];
              const pos = DECK_LAYOUT[i % DECK_LAYOUT.length];
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onOpenProject(project)}
                  aria-label={`Open ${project.title} case study`}
                  style={{ top: pos.top, left: pos.left, "--r": pos.rotate } as CSSProperties}
                  className={`deck-card absolute w-[80%] rounded-[1.4rem] bg-linear-to-br ${accent.gradient} p-[2px] text-left shadow-2xl ${accent.glow}`}
                >
                  <div className="rounded-[1.3rem] bg-[#0D0B22] p-2">
                    <div className="flex items-center justify-between gap-2 px-2 pt-1 pb-2 text-[11px] font-bold text-white">
                      <span className="truncate">{project.title}</span>
                      <span className={`shrink-0 bg-linear-to-r ${accent.gradient} bg-clip-text text-transparent`}>
                        {project.fieldLabel}
                      </span>
                    </div>
                    <ProjectPreview type={project.previewType} compact />
                  </div>
                </button>
              );
            })}

            {STICKERS.map((sticker) => (
              <span
                key={sticker.label}
                aria-hidden
                style={{ animationDelay: sticker.delay }}
                className={`animate-float pointer-events-none absolute z-40 rounded-full px-3.5 py-1.5 font-mono text-xs font-bold shadow-xl ${sticker.className}`}
              >
                {sticker.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Tapes() {
  return (
    <section aria-label="Capabilities" className="relative overflow-hidden py-12">
      <div className="bg-rainbow animate-gradient-x font-display relative z-10 -rotate-2 scale-105 py-4 text-2xl font-extrabold text-slate-950 uppercase shadow-xl sm:text-3xl">
        <Marquee items={MARQUEE_PRIMARY} />
      </div>
      <div className="-mt-4 rotate-[1.5deg] scale-105 bg-[#120E2B] py-4 font-mono text-lg font-bold uppercase shadow-xl dark:bg-white">
        <Marquee
          items={MARQUEE_SECONDARY}
          reverse
          colors={[
            "text-fuchsia-400 dark:text-fuchsia-600",
            "text-cyan-300 dark:text-cyan-600",
            "text-lime-300 dark:text-lime-600",
            "text-amber-300 dark:text-amber-600",
            "text-violet-300 dark:text-violet-600",
          ]}
          className="text-white dark:text-slate-950"
        />
      </div>
    </section>
  );
}

function StatTile({ stat, index }: { stat: Stat; index: number }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const value = useCountUp(stat.value, inView);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 90}ms` }}
      className={`reveal ${inView ? "is-visible" : ""} group relative overflow-hidden rounded-[2rem] p-7 shadow-xl transition-transform hover:-translate-y-1.5 hover:rotate-[-1deg] ${stat.tile}`}
    >
      <div aria-hidden className="absolute -top-10 -right-10 h-36 w-36 rounded-full bg-white/30 blur-2xl transition group-hover:scale-150" />
      <div className="font-display relative text-6xl font-extrabold tracking-tight sm:text-7xl">
        {stat.prefix}
        {value}
        {stat.suffix}
      </div>
      <div className="relative mt-3 text-base font-extrabold">{stat.label}</div>
      <div className="relative mt-1 text-sm font-medium opacity-80">{stat.sub}</div>
    </div>
  );
}

export function Stats() {
  return (
    <section aria-label="Highlights" className="relative py-12">
      <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {STATS.map((stat, i) => (
          <StatTile key={stat.label} stat={stat} index={i} />
        ))}
      </div>
    </section>
  );
}
