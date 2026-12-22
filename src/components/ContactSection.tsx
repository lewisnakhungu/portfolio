import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Clock, Copy, Github, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import { Reveal } from "./Reveal";

const PROJECT_TYPES = [
  { label: "CRM & Business Automation", dot: "bg-amber-500" },
  { label: "Custom Web App / SaaS", dot: "bg-emerald-500" },
  { label: "Browser Extension / Integration", dot: "bg-indigo-500" },
  { label: "Business Website / MVP", dot: "bg-sky-500" },
  { label: "Technical Audit / Rescue", dot: "bg-slate-500" },
];

const PROJECT_TYPE_LABELS = PROJECT_TYPES.map((item) => item.label);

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
  selectedBudget: string;
  onBudgetChange: (budget: string) => void;
}

export function ContactSection({
  selectedTopic,
  onTopicChange,
  selectedBudget,
  onBudgetChange,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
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
      `- Estimated Budget: ${selectedBudget}`,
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

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-neutral-200/80 bg-white/50 py-20 dark:border-neutral-800/80 dark:bg-white/[0.015] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-700 dark:text-indigo-400">
              Start a Conversation
            </span>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight sm:text-4xl">
              Have a platform, CRM, or product to ship?{" "}
              <span className="font-editorial font-normal italic text-slate-700 dark:text-neutral-300">
                Let&apos;s talk.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
              Message me directly on WhatsApp or send a structured brief. You&apos;ll get clear technical feedback,
              realistic milestones, and honest next steps within 24 hours.
            </p>

            <div className="mt-8 space-y-3.5">
              {/* WhatsApp Direct Card */}
              <div className="overflow-hidden rounded-xl border border-emerald-300/80 bg-emerald-50/75 shadow-xs dark:border-emerald-500/30 dark:bg-emerald-500/[0.08]">
                <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400" />
                <div className="flex items-center justify-between gap-2 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-xs">
                      <MessageCircle className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-900/80 dark:text-emerald-300/85">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        <span>WhatsApp (Fastest Reply)</span>
                      </div>
                      <a
                        href={PROFILE.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-bold text-emerald-950 hover:underline dark:text-white"
                      >
                        {PROFILE.whatsappLocal}{" "}
                        <span className="font-normal text-emerald-800/80 dark:text-emerald-300/80">
                          ({PROFILE.whatsappIntl})
                        </span>
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => copyText(PROFILE.whatsappRaw, "whatsapp")}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-white/85 px-2.5 py-1.5 text-xs font-medium text-emerald-900 transition hover:bg-white dark:border-emerald-500/30 dark:bg-black/30 dark:text-emerald-200"
                    >
                      {copiedKey === "whatsapp" ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedKey === "whatsapp" ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Email Direct Card */}
              <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-[#101319]">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200/70 dark:bg-indigo-500/15 dark:text-indigo-300 dark:ring-indigo-500/25">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">Direct Email</div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-sm font-semibold text-slate-950 hover:underline dark:text-white"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(PROFILE.email, "email")}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                  {copiedKey === "email" ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedKey === "email" ? "Copied" : "Copy"}
                </button>
              </div>

              {/* GitHub Card */}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-neutral-200 bg-white p-4 transition hover:border-neutral-300 dark:border-neutral-800 dark:bg-[#101319] dark:hover:border-neutral-700"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200">
                    <Github className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">GitHub Profile</div>
                    <div className="text-sm font-semibold text-slate-950 dark:text-white">
                      github.com/{PROFILE.githubHandle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-neutral-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900 dark:group-hover:text-white" />
              </a>

              <div className="rounded-xl border border-neutral-200/80 bg-white/80 p-4 text-sm text-neutral-700 dark:border-neutral-800 dark:bg-[#101319]/70 dark:text-neutral-300">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                  <span>{PROFILE.location}</span>
                </div>
                <div className="mt-2 flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{PROFILE.responseSla}</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={80}>
            <form
              onSubmit={handleSubmit}
              className="overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-sm dark:border-neutral-800 dark:bg-[#101319]"
            >
              <div className="h-1 w-full bg-gradient-to-r from-amber-500 via-emerald-500 to-indigo-600" />

              <div className="p-6 sm:p-8">
                <div className="mb-6">
                  <label className="block font-mono text-xs font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    1. What are we building?
                  </label>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((type) => {
                      const active = selectedTopic === type.label;
                      return (
                        <button
                          key={type.label}
                          type="button"
                          onClick={() => onTopicChange(type.label)}
                          aria-pressed={active}
                          className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                            active
                              ? "border-slate-950 bg-slate-950 text-white shadow-xs dark:border-white dark:bg-white dark:text-slate-950"
                              : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700"
                          }`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-emerald-400 dark:bg-emerald-600" : type.dot}`} />
                          {type.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block font-mono text-xs font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    2. Estimated Budget
                  </label>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {BUDGET_RANGES.map((range) => {
                      const active = selectedBudget === range;
                      return (
                        <button
                          key={range}
                          type="button"
                          onClick={() => onBudgetChange(range)}
                          aria-pressed={active}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                            active
                              ? "border-indigo-600 bg-indigo-50 text-indigo-900 dark:border-indigo-400/60 dark:bg-indigo-500/20 dark:text-indigo-200"
                              : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700"
                          }`}
                        >
                          {range}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                      Your Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Jane Wanjiku"
                      className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-transparent px-3.5 py-2.5 text-sm outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 dark:border-neutral-700 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/15"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                      Work Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@company.com"
                      className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-transparent px-3.5 py-2.5 text-sm outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 dark:border-neutral-700 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/15"
                    />
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="company" className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                      Company / Brand
                    </label>
                    <input
                      id="company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Optional"
                      className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-transparent px-3.5 py-2.5 text-sm outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 dark:border-neutral-700 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/15"
                    />
                  </div>

                  <div>
                    <label htmlFor="timeline" className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                      Target Timeline
                    </label>
                    <select
                      id="timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 dark:border-neutral-700 dark:bg-[#101319] dark:focus:border-indigo-400 dark:focus:ring-indigo-400/15"
                    >
                      <option value="ASAP (1–3 weeks)">ASAP (1–3 weeks)</option>
                      <option value="Within 4–6 weeks">Within 4–6 weeks</option>
                      <option value="2–3 months">2–3 months</option>
                      <option value="Flexible / Exploring">Flexible / Exploring</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="message" className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                    Project Goals &amp; Key Requirements *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me what you're building, who will use it, and any must-have integrations (M-Pesa, roles, inventory, browser extension, live video, etc.)..."
                    className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-transparent px-3.5 py-2.5 text-sm outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 dark:border-neutral-700 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/15"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleWhatsAppSend}
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-500"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send via WhatsApp
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-5 py-2.5 text-sm font-medium text-white shadow-xs transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-neutral-200"
                  >
                    <Send className="h-4 w-4" />
                    Send via Email
                  </button>

                  <button
                    type="button"
                    onClick={() => copyText(composeBriefText(), "brief")}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 px-4 py-2.5 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
                  >
                    {copiedKey === "brief" ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                    {copiedKey === "brief" ? "Brief Copied!" : "Copy Brief"}
                  </button>
                </div>

                {submittedChannel && (
                  <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200">
                    {submittedChannel === "whatsapp" ? (
                      <>
                        WhatsApp opened with your brief addressed to{" "}
                        <span className="font-semibold">{PROFILE.whatsappLocal}</span>. You can also copy the brief
                        above if needed.
                      </>
                    ) : (
                      <>
                        Your email app should open with your brief addressed to{" "}
                        <span className="font-semibold">{PROFILE.email}</span>. Prefer faster replies? Use{" "}
                        <span className="font-semibold">Send via WhatsApp</span> above.
                      </>
                    )}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
