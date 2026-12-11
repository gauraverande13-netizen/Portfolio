import { useState, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { portfolioData } from "./data/portfolioData";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sectionIds = portfolioData.navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#060913] text-slate-100 overflow-x-clip">
        {/* Ambient Developer Dark-Mode Backdrop (Grid + Radial Glows) */}
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-10 pointer-events-none"
        >
          {/* Faint technical grid */}
          <div
            className="absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(148, 163, 184, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.12) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
          {/* Top-left Cyan Ambient Glow */}
          <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-cyan-500/12 blur-[140px]" />
          {/* Top-right Violet Ambient Glow */}
          <div className="absolute top-12 -right-32 w-[480px] h-[480px] rounded-full bg-violet-600/14 blur-[140px]" />
          {/* Mid-page Sky Glow */}
          <div className="absolute top-1/2 left-1/3 w-[440px] h-[440px] rounded-full bg-sky-500/8 blur-[150px]" />
        </div>

        <Navbar activeSection={activeSection} />

        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
