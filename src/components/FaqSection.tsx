import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { FAQS, PROFILE } from "../data/portfolio";
import { Reveal } from "./Reveal";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-neutral-200/80 py-20 dark:border-neutral-800/80 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-700 dark:text-indigo-400">
              Client FAQ
            </span>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight sm:text-4xl">
              Clear answers{" "}
              <span className="font-editorial font-normal italic text-slate-700 dark:text-neutral-300">
                before we start.
              </span>
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              Everything clients typically ask about milestones, code ownership, M-Pesa integrations, and post-launch
              support.
            </p>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-emerald-600/30 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-900 transition hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Have another question? Ask on WhatsApp
            </a>
          </Reveal>

          <Reveal className="lg:col-span-8" delay={80}>
            <div className="divide-y divide-neutral-200/90 overflow-hidden rounded-2xl border border-neutral-200/90 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-[#101319]">
              {FAQS.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-neutral-50/80 dark:hover:bg-white/[0.02]"
                    >
                      <span className="text-sm font-semibold text-slate-950 sm:text-base dark:text-white">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 dark:text-neutral-400 ${
                          isOpen ? "rotate-180 text-indigo-600 dark:text-indigo-400" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
