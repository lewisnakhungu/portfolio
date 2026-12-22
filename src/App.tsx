import { useEffect, useState } from "react";
import type { Project } from "./data/portfolio";
import { Navbar } from "./components/Navbar";
import { Hero, Stats, Tapes } from "./components/Hero";
import { Work } from "./components/Work";
import { About, Footer, Process, Services } from "./components/Sections";
import { ContactSection } from "./components/ContactSection";
import { CaseStudyModal } from "./components/CaseStudyModal";
import { FloatingWhatsApp } from "./components/ui";

export function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    try {
      return window.localStorage.getItem("ln-theme-v2") !== "light";
    } catch {
      return true;
    }
  });

  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string>("CRM & Business Automation");

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      window.localStorage.setItem("ln-theme-v2", darkMode ? "dark" : "light");
    } catch {
      // Storage unavailable
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", darkMode ? "#08061A" : "#FFF8F0");
    }
  }, [darkMode]);

  const handleInquire = (topic: string) => {
    setSelectedTopic(topic);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#FFF8F0] text-[#1A1033] transition-colors duration-300 dark:bg-[#08061A] dark:text-[#F5F3FF]">
      <div
        aria-hidden
        className="bg-grain pointer-events-none fixed inset-0 z-50 opacity-[0.03] mix-blend-overlay"
      />

      <Navbar darkMode={darkMode} onToggleTheme={() => setDarkMode((prev) => !prev)} />

      <main>
        <Hero onOpenProject={setActiveProject} />
        <Tapes />
        <Stats />
        <Work onOpenProject={setActiveProject} />
        <Services onInquire={handleInquire} />
        <Process />
        <About />
        <ContactSection selectedTopic={selectedTopic} onTopicChange={setSelectedTopic} />
      </main>

      <Footer />

      <FloatingWhatsApp />

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onInquire={handleInquire}
      />
    </div>
  );
}

export default App;
