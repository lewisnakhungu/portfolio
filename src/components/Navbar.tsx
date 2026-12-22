import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, MessageCircle, Moon, Sun, X } from "lucide-react";
import { PROFILE } from "../data/portfolio";

interface NavbarProps {
  darkMode: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: "Work", href: "#work", hover: "hover:bg-fuchsia-100 hover:text-fuchsia-700 dark:hover:bg-fuchsia-500/15 dark:hover:text-fuchsia-300" },
  { label: "Services", href: "#services", hover: "hover:bg-amber-100 hover:text-amber-800 dark:hover:bg-amber-500/15 dark:hover:text-amber-300" },
  { label: "Process", href: "#process", hover: "hover:bg-emerald-100 hover:text-emerald-700 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-300" },
  { label: "About", href: "#about", hover: "hover:bg-cyan-100 hover:text-cyan-700 dark:hover:bg-cyan-500/15 dark:hover:text-cyan-300" },
  { label: "Contact", href: "#contact", hover: "hover:bg-violet-100 hover:text-violet-700 dark:hover:bg-violet-500/15 dark:hover:text-violet-300" },
];

export function Navbar({ darkMode, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? doc.scrollTop / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-1">
        <div className="bg-rainbow h-full origin-left" style={{ transform: `scaleX(${progress})` }} />
      </div>

      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-white/70 bg-white/70 px-2 shadow-lg shadow-violet-500/10 backdrop-blur-xl dark:border-white/10 dark:bg-[#120E2B]/70 dark:shadow-black/40">
          <a href="#top" className="group flex items-center gap-2.5 rounded-full pr-3">
            <span className="bg-rainbow animate-gradient-x font-display flex h-10 w-10 items-center justify-center rounded-full text-sm font-extrabold text-slate-950 transition group-hover:rotate-[-10deg]">
              {PROFILE.monogram}
            </span>
            <span className="font-display hidden text-sm font-bold tracking-tight sm:block">{PROFILE.shortName}</span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full px-3.5 py-2 text-sm font-semibold text-slate-600 transition dark:text-slate-300 ${link.hover}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:rotate-12 hover:bg-amber-100 hover:text-amber-600 dark:bg-white/10 dark:text-amber-300 dark:hover:bg-violet-500/20 dark:hover:text-violet-200"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden h-10 items-center gap-1.5 rounded-full bg-[#25D366] px-4 text-xs font-bold text-emerald-950 transition hover:scale-105 lg:inline-flex"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>

            <a
              href="#contact"
              className="bg-rainbow animate-gradient-x hidden h-10 items-center gap-1.5 rounded-full px-5 text-sm font-bold text-slate-950 shadow-md shadow-fuchsia-500/20 transition hover:scale-105 sm:inline-flex"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 md:hidden dark:bg-white/10 dark:text-slate-200"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mx-auto mt-2 max-w-6xl rounded-3xl border border-white/70 bg-white/90 p-3 shadow-xl backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-[#120E2B]/95">
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 ${link.hover}`}
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#25D366] px-3 py-3 text-sm font-bold text-emerald-950"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="bg-rainbow inline-flex items-center justify-center gap-1.5 rounded-2xl px-3 py-3 text-sm font-bold text-slate-950"
                >
                  Start Project
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
