import {
  ArrowUpRight,
  Blocks,
  CheckCircle2,
  Code2,
  HeartPulse,
  Layers,
  ShoppingBag,
  Video,
  type LucideIcon,
} from "lucide-react";
import {
  ACCENT_STYLES,
  ENGAGEMENT_MODELS,
  PROCESS_STEPS,
  PROFILE,
  SERVICES,
  STACK_GROUPS,
} from "../data/portfolio";
import { Eyebrow, Reveal } from "./ui";

const SERVICE_ICONS: Record<string, LucideIcon> = {
  "crm-commerce": ShoppingBag,
  "saas-web-apps": Layers,
  "extensions-integrations": Blocks,
  "business-sites": Video,
};

const BENTO_SPANS = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

export function Services({ onInquire }: { onInquire: (topic: string) => void }) {
  return (
    <section id="services" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="bg-dots absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <Eyebrow color="amber">Services & Freelance Consulting</Eyebrow>
          <h2 className="font-display mt-5 text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl">
            Built around business outcomes,{" "}
            <span className="font-serif font-normal italic">not just</span>{" "}
            <span className="bg-linear-to-r from-amber-500 via-orange-500 to-rose-500 bg-clip-text text-transparent">
              lines of code.
            </span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-12">
          {SERVICES.map((service, i) => {
            const accent = ACCENT_STYLES[service.accent];
            const Icon = SERVICE_ICONS[service.id] ?? Code2;
            return (
              <Reveal key={service.id} delay={i * 90} className={BENTO_SPANS[i % BENTO_SPANS.length]}>
                <div
                  className={`group relative flex h-full flex-col overflow-hidden rounded-[2.25rem] p-7 shadow-xl transition duration-500 hover:-translate-y-1.5 sm:p-9 ${accent.tile} ${accent.tileText} ${accent.glow}`}
                >
                  <Icon
                    aria-hidden
                    strokeWidth={1.1}
                    className="absolute -right-8 -bottom-8 h-52 w-52 opacity-15 transition duration-700 group-hover:scale-110 group-hover:rotate-12"
                  />
                  <div aria-hidden className="absolute -top-16 -left-16 h-44 w-44 rounded-full bg-white/30 blur-3xl" />

                  <div className="relative flex items-center justify-between">
                    <span className="font-display text-6xl leading-none font-extrabold opacity-90">{service.number}</span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/35 backdrop-blur transition group-hover:rotate-[-10deg]">
                      <Icon className="h-6 w-6" />
                    </span>
                  </div>

                  <h3 className="font-display relative mt-7 text-2xl leading-tight font-extrabold sm:text-3xl">
                    {service.title}
                  </h3>
                  <p className={`relative mt-3 text-sm leading-relaxed font-medium sm:text-base ${accent.tileMuted}`}>
                    {service.description}
                  </p>

                  <ul className="relative mt-5 space-y-2">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm font-semibold">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="relative mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-current/20 pt-5">
                    <span className={`max-w-xs text-xs font-medium ${accent.tileMuted}`}>
                      <strong className="font-extrabold">Best for:</strong> {service.bestFor}
                    </span>
                    <button
                      type="button"
                      onClick={() => onInquire(service.inquiryTopic)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-xs font-bold text-white transition hover:scale-105"
                    >
                      Inquire
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-24">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <h3 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Flexible <span className="text-rainbow animate-gradient-x">engagement models</span>
            </h3>
            <span className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Clear milestones · Full IP ownership
            </span>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model, i) => {
              const accent = ACCENT_STYLES[model.accent];
              if (model.featured) {
                return (
                  <Reveal key={model.title} delay={i * 90} className="h-full">
                    <div className="conic-border h-full rounded-[2.25rem] p-[3px] shadow-2xl shadow-fuchsia-500/20">
                      <div className="relative h-full overflow-hidden rounded-[calc(2.25rem-3px)] bg-[#120E2B] p-7 text-white">
                        <div aria-hidden className="absolute -top-20 -right-20 h-52 w-52 rounded-full bg-fuchsia-500/30 blur-3xl" />
                        <div className="relative flex items-center justify-between gap-2">
                          <span className="bg-rainbow animate-gradient-x rounded-full px-3 py-1 font-mono text-[11px] font-extrabold text-slate-950">
                            MOST POPULAR
                          </span>
                          <span className="font-mono text-xs text-white/70">{model.cadence}</span>
                        </div>
                        <h4 className="font-display relative mt-5 text-2xl font-extrabold">{model.title}</h4>
                        <p className="relative mt-2.5 text-sm leading-relaxed text-white/75">{model.description}</p>
                        <ul className="relative mt-5 space-y-2.5">
                          {model.points.map((point) => (
                            <li key={point} className="flex items-start gap-2 text-sm text-white/90">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-300" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Reveal>
                );
              }
              return (
                <Reveal key={model.title} delay={i * 90} className="h-full">
                  <div className={`h-full rounded-[2.25rem] border p-7 ${accent.border} ${accent.cardBg}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`rounded-full border px-3 py-1 font-mono text-[11px] font-bold ${accent.pill}`}>
                        {model.cadence}
                      </span>
                    </div>
                    <h4 className="font-display mt-5 text-2xl font-extrabold">{model.title}</h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{model.description}</p>
                    <ul className="mt-5 space-y-2.5">
                      {model.points.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
                          <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${accent.text}`} />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <Eyebrow color="emerald">Working Together</Eyebrow>
          <h2 className="font-display mt-5 text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl">
            A transparent,{" "}
            <span className="bg-linear-to-r from-emerald-500 via-teal-400 to-cyan-500 bg-clip-text text-transparent">
              predictable
            </span>{" "}
            <span className="font-serif font-normal italic">4-step</span> delivery.
          </h2>
        </Reveal>

        <div className="relative mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div aria-hidden className="bg-rainbow animate-gradient-x absolute top-8 right-[12%] left-[12%] hidden h-1.5 rounded-full lg:block" />
          {PROCESS_STEPS.map((item, i) => {
            const accent = ACCENT_STYLES[item.accent];
            return (
              <Reveal key={item.step} delay={i * 110} className="h-full">
                <div className="group relative flex h-full flex-col">
                  <div
                    className={`font-display relative z-10 mx-auto flex h-16 w-16 rotate-[-6deg] items-center justify-center rounded-2xl text-2xl font-extrabold shadow-xl transition group-hover:rotate-6 lg:mx-0 lg:ml-6 ${accent.tile} ${accent.tileText} ${accent.glow}`}
                  >
                    {item.step}
                  </div>
                  <div className={`mt-6 flex-1 rounded-[2rem] border p-6 ${accent.border} ${accent.cardBg}`}>
                    <h3 className="font-display text-xl font-extrabold">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.detail}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="absolute top-1/4 -left-40 h-96 w-96 rounded-full bg-cyan-300/30 blur-[120px] dark:bg-cyan-500/20" />
      <div aria-hidden className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-fuchsia-300/30 blur-[120px] dark:bg-fuchsia-500/20" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <Reveal className="lg:col-span-6">
          <Eyebrow color="cyan">About Lewis</Eyebrow>
          <h2 className="font-display mt-5 text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl">
            Systems thinking for{" "}
            <span className="bg-linear-to-r from-cyan-500 via-sky-500 to-violet-500 bg-clip-text text-transparent">
              high-stakes
            </span>{" "}
            <span className="font-serif font-normal italic">daily work.</span>
          </h2>
          <div className="mt-7 space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            <p>
              I&apos;m a Nairobi-based full-stack engineer who adapts quickly across domains. I ship{" "}
              <mark className="rounded-md bg-amber-200/80 px-1.5 text-inherit dark:bg-amber-400/25">
                commercial CRMs & M-Pesa checkouts
              </mark>
              ,{" "}
              <mark className="rounded-md bg-emerald-200/80 px-1.5 text-inherit dark:bg-emerald-400/25">
                multi-tenant retail POS
              </mark>
              ,{" "}
              <mark className="rounded-md bg-violet-200/80 px-1.5 text-inherit dark:bg-violet-400/25">
                cross-browser extensions
              </mark>{" "}
              and{" "}
              <mark className="rounded-md bg-sky-200/80 px-1.5 text-inherit dark:bg-sky-400/25">
                real-time video web apps
              </mark>
              .
            </p>
            <p>
              I carry the discipline of working where data errors have real consequences into every client
              engagement, delivering{" "}
              <strong className="font-bold text-slate-950 dark:text-white">
                clean architecture, strict data safety, and interfaces teams genuinely enjoy using.
              </strong>
            </p>
          </div>

          <div className="mt-8 flex items-start gap-4 rounded-[2rem] bg-linear-to-br from-rose-400 via-pink-500 to-fuchsia-600 p-6 text-white shadow-xl shadow-pink-500/30">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/25">
              <HeartPulse className="h-6 w-6" />
            </span>
            <div>
              <div className="font-display text-lg font-extrabold">Unfair advantage: BSN Nurse + Engineer</div>
              <p className="mt-1 text-sm text-white/85">
                I&apos;ve worked in environments where cluttered tools cost real time and trust. That shapes how I
                design every workflow, whether it&apos;s a checkout, a ward round or a sales pipeline.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-6" delay={120}>
          <div className="rounded-[2.25rem] border border-black/5 bg-white/80 p-6 shadow-xl shadow-violet-500/10 backdrop-blur sm:p-8 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none">
            <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              <Code2 className="h-4 w-4 text-fuchsia-500" />
              Core Engineering Stack
            </div>

            <div className="mt-6 space-y-6">
              {STACK_GROUPS.map((group) => {
                const accent = ACCENT_STYLES[group.accent];
                return (
                  <div key={group.title}>
                    <h3 className={`flex items-center gap-2 text-sm font-extrabold tracking-wide uppercase ${accent.text}`}>
                      <span className={`h-2.5 w-2.5 rounded-full bg-linear-to-r ${accent.gradient}`} />
                      {group.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className={`rounded-full border px-3 py-1 font-mono text-xs font-semibold transition hover:-translate-y-0.5 ${accent.pill}`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl bg-slate-950 p-4 text-white transition hover:-translate-y-1 dark:bg-white dark:text-slate-950"
              >
                <div className="font-mono text-[10px] tracking-wider uppercase opacity-60">GitHub</div>
                <div className="mt-1 text-sm font-bold">@{PROFILE.githubHandle}</div>
              </a>
              <div className="rounded-2xl bg-linear-to-br from-amber-300 to-orange-400 p-4 text-orange-950">
                <div className="font-mono text-[10px] tracking-wider uppercase opacity-70">Based in</div>
                <div className="mt-1 text-sm font-bold">Nairobi · UTC+3</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-black/5 pt-20 pb-10 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase dark:text-slate-400">
          Got an idea worth shipping?
        </p>
        <a
          href="#contact"
          className="text-rainbow animate-gradient-x font-display mt-3 block text-[18vw] leading-[0.85] font-extrabold tracking-tighter transition hover:opacity-90 md:text-[10rem]"
        >
          Let&apos;s build.
        </a>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-black/5 pt-8 text-sm sm:flex-row sm:items-center dark:border-white/10">
          <div className="flex items-center gap-3">
            <span className="bg-rainbow font-display flex h-9 w-9 items-center justify-center rounded-full text-xs font-extrabold text-slate-950">
              {PROFILE.monogram}
            </span>
            <span className="text-slate-600 dark:text-slate-400">
              © {new Date().getFullYear()} {PROFILE.name} · Nairobi, Kenya
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a href="#work" className="rounded-full px-3 py-1.5 font-semibold hover:bg-fuchsia-100 hover:text-fuchsia-700 dark:hover:bg-fuchsia-500/15 dark:hover:text-fuchsia-300">
              Work
            </a>
            <a href="#services" className="rounded-full px-3 py-1.5 font-semibold hover:bg-amber-100 hover:text-amber-800 dark:hover:bg-amber-500/15 dark:hover:text-amber-300">
              Services
            </a>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-3 py-1.5 font-semibold hover:bg-emerald-100 hover:text-emerald-700 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-300"
            >
              WhatsApp
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-3 py-1.5 font-semibold hover:bg-violet-100 hover:text-violet-700 dark:hover:bg-violet-500/15 dark:hover:text-violet-300"
            >
              GitHub
            </a>
            <a href={`mailto:${PROFILE.email}`} className="rounded-full px-3 py-1.5 font-semibold hover:bg-cyan-100 hover:text-cyan-700 dark:hover:bg-cyan-500/15 dark:hover:text-cyan-300">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
