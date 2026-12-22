import type { CSSProperties, MouseEvent, ReactNode } from "react";
import { MessageCircle, Sparkles } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import { useInView } from "../hooks";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${inView ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export function SpotlightCard({
  children,
  className = "",
  spot,
}: {
  children: ReactNode;
  className?: string;
  spot: string;
}) {
  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <div onMouseMove={handleMove} style={{ "--spot": spot } as CSSProperties} className={`spotlight ${className}`}>
      {children}
    </div>
  );
}

export function Aurora({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="animate-blob absolute -top-40 -left-32 h-[34rem] w-[34rem] rounded-full bg-fuchsia-400/45 blur-[110px] dark:bg-fuchsia-600/40" />
      <div className="animate-blob absolute -top-24 right-[-10rem] h-[30rem] w-[30rem] rounded-full bg-cyan-300/50 blur-[110px] [animation-delay:-6s] dark:bg-cyan-500/30" />
      <div className="animate-blob absolute bottom-[-12rem] left-1/3 h-[32rem] w-[32rem] rounded-full bg-amber-300/55 blur-[110px] [animation-delay:-12s] dark:bg-amber-500/25" />
      <div className="animate-blob absolute right-[8%] bottom-[-8rem] h-[24rem] w-[24rem] rounded-full bg-lime-300/45 blur-[100px] [animation-delay:-3s] dark:bg-lime-400/20" />
      <div className="animate-blob absolute top-[14%] left-[38%] h-[22rem] w-[22rem] rounded-full bg-violet-400/40 blur-[100px] [animation-delay:-9s] dark:bg-violet-600/45" />
    </div>
  );
}

export function Marquee({
  items,
  reverse = false,
  colors,
  className = "",
}: {
  items: string[];
  reverse?: boolean;
  colors?: string[];
  className?: string;
}) {
  const doubled = [...items, ...items];
  return (
    <div className={`flex overflow-hidden ${className}`}>
      <div className={`flex shrink-0 items-center whitespace-nowrap ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
        {doubled.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-6 px-6">
            <span className={colors ? colors[i % colors.length] : ""}>{item}</span>
            <span aria-hidden className="opacity-60">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

const EYEBROW_COLORS = {
  fuchsia:
    "border-fuchsia-300 bg-fuchsia-100 text-fuchsia-800 dark:border-fuchsia-400/30 dark:bg-fuchsia-400/10 dark:text-fuchsia-300",
  amber: "border-amber-300 bg-amber-100 text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300",
  emerald:
    "border-emerald-300 bg-emerald-100 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300",
  cyan: "border-cyan-300 bg-cyan-100 text-cyan-800 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-300",
  violet:
    "border-violet-300 bg-violet-100 text-violet-800 dark:border-violet-400/30 dark:bg-violet-400/10 dark:text-violet-300",
};

export function Eyebrow({
  children,
  color = "fuchsia",
}: {
  children: ReactNode;
  color?: keyof typeof EYEBROW_COLORS;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase ${EYEBROW_COLORS[color]}`}
    >
      <Sparkles className="h-3.5 w-3.5" />
      {children}
    </span>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={PROFILE.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat on WhatsApp ${PROFILE.whatsappLocal}`}
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-3"
    >
      <span className="hidden rounded-full bg-white px-4 py-2 text-sm font-bold text-emerald-700 opacity-0 shadow-xl transition group-hover:opacity-100 sm:block dark:bg-[#151133] dark:text-emerald-300">
        Chat on WhatsApp
      </span>
      <span className="relative flex h-14 w-14">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-40" />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-linear-to-br from-[#25D366] to-emerald-600 text-white shadow-xl shadow-emerald-500/40 transition group-hover:scale-110 group-hover:rotate-[-8deg]">
          <MessageCircle className="h-6 w-6" />
        </span>
      </span>
    </a>
  );
}
