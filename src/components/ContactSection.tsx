import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Clock, Copy, Github, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import { Eyebrow, Reveal } from "./ui";

const PROJECT_TYPES = [
  {
    label: "CRM & Business Automation",
    active: "bg-linear-to-r from-amber-300 via-orange-400 to-rose-400 text-orange-950 border-transparent shadow-md shadow-orange-500/25",
    dot: "bg-orange-500",
  },
  {
    label: "Custom Web App / SaaS",
    active: "bg-linear-to-r from-emerald-400 via-teal-400 to-lime-300 text-emerald-950 border-transparent shadow-md shadow-emerald-500/25",
    dot: "bg-emerald-500",
  },
  {
    label: "Browser Extension / Integration",
    active: "bg-linear-to-r from-indigo-500 via-violet-500 to-fuchsia-500 text-white border-transparent shadow-md shadow-violet-500/30",
    dot: "bg-violet-500",
  },
  {
    label: "Business Website / MVP",
    active: "bg-linear-to-r from-sky-400 via-cyan-400 to-blue-500 text-blue-950 border-transparent shadow-md shadow-sky-500/25",
    dot: "bg-sky-500",
  },
  {
    label: "Technical Audit / Rescue",
    active: "bg-linear-to-r from-pink-500 via-rose-500 to-fuchsia-500 text-white border-transparent shadow-md shadow-pink-500/30",
    dot: "bg-pink-500",
  },
];

const PROJECT_TYPE_LABELS = PROJECT_TYPES.map((t) => t.label);

const BUDGET_RANGES = [
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $7,500",
  "$7,500+",
  "Monthly Retainer",
];

interface ContactSectionProps {
  selectedTopic: string;
  onTopicChange: (topic: string) => void;
}

export function ContactSection({ selectedTopic, onTopicChange }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [budget, setBudget] = useState("$1,000 – $3,000");
  const [timeline, setTimeline] = useState("Within 4–6 weeks");
  const [message, setMessage] = useState("");
  const [copiedKey, setCopiedKey] = useState<"email" | "whatsapp" | "brief" | null>(null);
  const [submittedChannel, setSubmittedChannel] = useState<"whatsapp" | "email" | null>(null);

  useEffect(() => {
    if (selectedTopic && !PROJECT_TYPE_LABELS.includes(selectedTopic)) {
      onTopicChange(PROJECT_TYPE_LABELS[0]);
    }
  }, [selectedTopic, onTopicChange]);

  const composeBriefText = () => {
    return [
      `Hi Lewis,`,
      ``,
      `I'd like to discuss a project:`,
      `- Name: ${name || "Not provided"}`,
      `- Email: ${email || "Not provided"}`,
      `- Company / Organization: ${company || "Independent / N/A"}`,
      `- Project Type: ${selectedTopic}`,
      `- Estimated Budget: ${budget}`,
      `- Target Timeline: ${timeline}`,
      ``,
      `Project Brief:`,
      message || "(Share project details here)",
    ].join("\n");
  };

  const copyText = async (value: string, key: "email" | "whatsapp" | "brief") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(composeBriefText());
    window.open(`${PROFILE.whatsappUrl}?text=${text}`, "_blank", "noopener,noreferrer");
    setSubmittedChannel("whatsapp");
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Project Inquiry: ${selectedTopic}${company ? ` — ${company}` : ""}`);
    const body = encodeURIComponent(composeBriefText());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmittedChannel("email");
  };

  const inputClass =
    "mt-1.5 w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-fuchsia-400 dark:focus:ring-fuchsia-400/20";

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-fuchsia-400/25 blur-[130px] dark:bg-fuchsia-600/25"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-amber-300/30 blur-[130px] dark:bg-amber-500/15"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-10 -left-24 h-80 w-80 rounded-full bg-emerald-300/25 blur-[120px] dark:bg-emerald-500/15"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow color="violet">Start a Conversation</Eyebrow>
            <h2 className="font-display mt-5 text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-5xl">
              Have a platform, CRM, or product to ship?{" "}
              <span className="text-rainbow animate-gradient-x font-serif font-normal italic">Let&apos;s talk.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Message me directly on WhatsApp or send a structured brief. You&apos;ll get clear technical feedback,
              realistic milestones, and honest next steps within 24 hours.
            </p>

            <div className="mt-8 space-y-4">
              {/* Vibrant WhatsApp Hero Card */}
              <div className="group relative overflow-hidden rounded-[1.75rem] bg-linear-to-br from-[#25D366] via-emerald-400 to-lime-300 p-5 text-emerald-950 shadow-xl shadow-emerald-500/25 transition hover:-translate-y-0.5">
                <div
                  aria-hidden
                  className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-white/35 blur-2xl"
                />
                <div className="relative flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-950 text-lime-300 shadow-md">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] font-bold tracking-wider uppercase opacity-80">
                        WhatsApp · Fastest Reply
                      </div>
                      <a
                        href={PROFILE.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-display mt-0.5 block text-lg font-extrabold hover:underline"
                      >
                        {PROFILE.whatsappLocal}
                      </a>
                      <div className="font-mono text-xs font-semibold opacity-75">{PROFILE.whatsappIntl}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(PROFILE.whatsappRaw, "whatsapp")}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-950 px-3.5 py-2 text-xs font-bold text-white transition hover:scale-105"
                  >
                    {copiedKey === "whatsapp" ? (
                      <Check className="h-3.5 w-3.5 text-lime-300" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copiedKey === "whatsapp" ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              {/* Direct Email Card */}
              <div className="flex items-center justify-between gap-3 rounded-[1.5rem] border border-cyan-300/70 bg-linear-to-br from-cyan-50 via-white to-sky-50 p-4 shadow-sm dark:border-cyan-400/25 dark:from-cyan-950/60 dark:via-[#110D28] dark:to-sky-950/50">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-cyan-400 to-blue-500 text-blue-950 shadow-md shadow-cyan-500/25">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] font-bold tracking-wider text-cyan-700 uppercase dark:text-cyan-300">
                      Direct Email
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-sm font-bold text-slate-950 hover:underline dark:text-white"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(PROFILE.email, "email")}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-cyan-300 bg-white px-3.5 py-1.5 text-xs font-bold text-cyan-900 transition hover:scale-105 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-200"
                >
                  {copiedKey === "email" ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedKey === "email" ? "Copied" : "Copy"}
                </button>
              </div>

              {/* GitHub Card */}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-3 rounded-[1.5rem] border border-violet-300/70 bg-linear-to-br from-violet-50 via-white to-fuchsia-50 p-4 shadow-sm transition hover:-translate-y-0.5 dark:border-violet-400/25 dark:from-violet-950/60 dark:via-[#110D28] dark:to-fuchsia-950/40"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-white shadow-md shadow-violet-500/30">
                    <Github className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-bold tracking-wider text-violet-700 uppercase dark:text-violet-300">
                      GitHub Profile
                    </div>
                    <div className="text-sm font-bold text-slate-950 dark:text-white">
                      github.com/{PROFILE.githubHandle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-violet-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Location & SLA Card */}
              <div className="rounded-[1.5rem] border border-amber-300/70 bg-linear-to-br from-amber-50 via-white to-rose-50 p-4 text-sm font-medium text-slate-700 dark:border-amber-400/25 dark:from-amber-950/40 dark:via-[#110D28] dark:to-rose-950/30 dark:text-slate-200">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-orange-500 dark:text-amber-300" />
                  <span>{PROFILE.location}</span>
                </div>
                <div className="mt-2.5 flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-rose-500 dark:text-rose-300" />
                  <span>{PROFILE.responseSla}</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={120}>
            <div className="conic-border rounded-[2.25rem] p-[2.5px] shadow-2xl shadow-fuchsia-500/15">
              <form
                onSubmit={handleSubmit}
                className="rounded-[calc(2.25rem-2.5px)] bg-[#FFFBF6] p-6 sm:p-8 dark:bg-[#100C26]"
              >
                <div className="mb-6">
                  <label className="block font-mono text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    What are we building?
                  </label>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((type) => {
                      const active = selectedTopic === type.label;
                      return (
                        <button
                          key={type.label}
                          type="button"
                          onClick={() => onTopicChange(type.label)}
                          aria-pressed={active}
                          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold transition ${
                            active
                              ? type.active
                              : "border-black/10 bg-white/80 text-slate-700 hover:-translate-y-0.5 hover:border-black/20 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
                          }`}
                        >
                          <span className={`h-2 w-2 rounded-full ${active ? "bg-current opacity-60" : type.dot}`} />
                          {type.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                      Your Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Jane Wanjiku"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                      Work Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@company.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="company" className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                      Company / Brand
                    </label>
                    <input
                      id="company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Optional"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                      Estimated Budget
                    </label>
                    <select
                      id="budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className={`${inputClass} dark:bg-[#171234]`}
                    >
                      {BUDGET_RANGES.map((range) => (
                        <option key={range} value={range} className="bg-white text-slate-900 dark:bg-[#171234] dark:text-white">
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="timeline" className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                      Target Timeline
                    </label>
                    <select
                      id="timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className={`${inputClass} dark:bg-[#171234]`}
                    >
                      <option value="ASAP (1–3 weeks)" className="bg-white text-slate-900 dark:bg-[#171234] dark:text-white">
                        ASAP (1–3 weeks)
                      </option>
                      <option value="Within 4–6 weeks" className="bg-white text-slate-900 dark:bg-[#171234] dark:text-white">
                        Within 4–6 weeks
                      </option>
                      <option value="2–3 months" className="bg-white text-slate-900 dark:bg-[#171234] dark:text-white">
                        2–3 months
                      </option>
                      <option value="Flexible / Exploring" className="bg-white text-slate-900 dark:bg-[#171234] dark:text-white">
                        Flexible / Exploring
                      </option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="message" className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                    Project Goals &amp; Key Requirements *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me what you're building, who will use it, and any must-have integrations (M-Pesa, roles, inventory, browser extension, live video, etc.)..."
                    className={inputClass}
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleWhatsAppSend}
                    className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#25D366] via-emerald-400 to-lime-300 px-6 py-3 text-sm font-extrabold text-emerald-950 shadow-lg shadow-emerald-500/25 transition hover:scale-[1.03]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send via WhatsApp
                  </button>

                  <button
                    type="submit"
                    className="bg-rainbow animate-gradient-x inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-fuchsia-500/25 transition hover:scale-[1.03]"
                  >
                    <Send className="h-4 w-4" />
                    Send via Email
                  </button>

                  <button
                    type="button"
                    onClick={() => copyText(composeBriefText(), "brief")}
                    className="inline-flex items-center gap-1.5 rounded-full border-2 border-slate-900/15 px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-slate-900 dark:border-white/20 dark:text-slate-200 dark:hover:border-white"
                  >
                    {copiedKey === "brief" ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                    {copiedKey === "brief" ? "Brief Copied!" : "Copy Brief"}
                  </button>
                </div>

                {submittedChannel && (
                  <p className="mt-5 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-950 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-200">
                    {submittedChannel === "whatsapp" ? (
                      <>
                        WhatsApp opened with your brief addressed to{" "}
                        <span className="font-bold">{PROFILE.whatsappLocal}</span>. You can also copy the brief above
                        if needed.
                      </>
                    ) : (
                      <>
                        Your email app should open with your brief addressed to{" "}
                        <span className="font-bold">{PROFILE.email}</span>. Prefer faster replies? Use{" "}
                        <span className="font-bold">Send via WhatsApp</span> above.
                      </>
                    )}
                  </p>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
