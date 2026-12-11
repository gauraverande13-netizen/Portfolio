import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Building2,
  GraduationCap,
  Cpu,
  Terminal,
  Sparkles,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { portfolioData } from "../data/portfolioData";
import { downloadResume } from "../utils/resumeDownload";

function useTypingEffect(words, typingSpeed = 65, deletingSpeed = 38, pauseMs = 1700) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          const next = currentWord.slice(0, text.length + 1);
          setText(next);
          if (next === currentWord) {
            setTimeout(() => setIsDeleting(true), pauseMs);
          }
        } else {
          const next = currentWord.slice(0, text.length - 1);
          setText(next);
          if (next === "") {
            setIsDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs]);

  return text;
}

export default function Hero() {
  const { personal, heroStats, heroTechStrip } = portfolioData;
  const typedRole = useTypingEffect(personal.roles);

  const scrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      aria-label="Hero Introduction"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Intro, Dynamic Role, Bio, CTAs, Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Availability Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-400/25 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span className="text-xs sm:text-sm font-medium text-slate-200">
                {personal.availabilityBadge}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-xs text-cyan-300/90 pl-2 border-l border-white/15">
                <MapPin className="w-3 h-3" />
                {personal.location}
              </span>
            </div>

            {/* Bold Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
                {personal.greeting}{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-cyan-400 bg-clip-text text-transparent">
                  {personal.name}
                </span>
              </h1>

              {/* Animated Typing Role Switcher */}
              <div
                aria-live="polite"
                className="flex items-center gap-2 min-h-[2.25rem] text-xl sm:text-2xl font-bold text-slate-100"
              >
                <span className="font-mono text-cyan-400">&gt;</span>
                <span>{typedRole}</span>
                <span
                  aria-hidden="true"
                  className="inline-block w-0.5 h-6 bg-cyan-400 animate-pulse"
                />
              </div>

              {/* Role Highlights */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-400 font-medium">
                {personal.roleHighlights.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    {idx > 0 && <span className="text-cyan-500/60">•</span>}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Short Bio & Tagline */}
            <div className="space-y-2 max-w-2xl">
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {personal.currentStatus}
              </p>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                {personal.tagline}
              </p>
            </div>

            {/* Action Buttons & Social Links */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 shadow-[0_0_24px_rgba(34,211,238,0.28)] hover:shadow-[0_0_32px_rgba(139,92,246,0.45)] transition-all duration-200"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={downloadResume}
                aria-label="Download Resume"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-200 bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 hover:border-cyan-400/40 backdrop-blur-md transition-all duration-200 cursor-pointer"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download Resume</span>
              </button>

              <div className="flex items-center gap-2 sm:pl-2">
                <a
                  href={personal.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:border-white/25 hover:bg-white/[0.08] transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={personal.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/35 hover:bg-white/[0.08] transition-all"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={personal.socials.email}
                  aria-label="Send Email"
                  className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-slate-300 hover:text-violet-400 hover:border-violet-400/35 hover:bg-white/[0.08] transition-all"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Stats Bar */}
            <div className="pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl">
              {heroStats.map((stat) => (
                <div key={stat.value} className="space-y-0.5">
                  <div className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Core Stack Strip */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {heroTechStrip.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono font-medium text-slate-300 bg-white/[0.03] border border-white/10 hover:border-cyan-400/35 hover:text-cyan-300 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Futuristic HUD Visual Frame (matching reference aesthetic) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
            className="lg:col-span-5 relative flex justify-center"
          >
            {/* Ambient Back Glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 bg-gradient-to-tr from-cyan-500/20 via-violet-500/15 to-sky-400/20 blur-3xl rounded-full opacity-70 pointer-events-none"
            />

            {/* Main HUD Glass Frame */}
            <div className="relative w-full max-w-[420px] rounded-2xl bg-[#0b1222]/85 backdrop-blur-xl border border-white/15 shadow-[0_24px_64px_rgba(0,0,0,0.65)] p-5 sm:p-6 overflow-hidden">
              {/* Blueprint Grid Pattern Inside HUD */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(56, 189, 248, 0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.18) 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />

              {/* HUD Corner Accents */}
              <span aria-hidden="true" className="absolute top-2.5 left-2.5 w-4 h-4 border-t-2 border-l-2 border-cyan-400/70 rounded-tl-sm" />
              <span aria-hidden="true" className="absolute top-2.5 right-2.5 w-4 h-4 border-t-2 border-r-2 border-cyan-400/70 rounded-tr-sm" />
              <span aria-hidden="true" className="absolute bottom-2.5 left-2.5 w-4 h-4 border-b-2 border-l-2 border-violet-400/70 rounded-bl-sm" />
              <span aria-hidden="true" className="absolute bottom-2.5 right-2.5 w-4 h-4 border-b-2 border-r-2 border-violet-400/70 rounded-br-sm" />

              {/* Top HUD Bar */}
              <div className="relative flex items-center justify-between text-xs font-mono text-slate-400 mb-5">
                <span className="inline-flex items-center gap-1.5 text-cyan-300">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>gaurav.ai.profile</span>
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-400/25">
                  ONLINE
                </span>
              </div>

              {/* Center Visual: Portrait inside Futuristic HUD Frame */}
              {personal.profileImage ? (
                <div className="relative mx-auto w-full aspect-[4/5] max-h-[380px] rounded-xl overflow-hidden border border-cyan-400/25 bg-[#070b16] mb-2 shadow-[inset_0_0_30px_rgba(6,182,212,0.12)]">
                  <img
                    src={personal.profileImage}
                    alt={`${personal.name} - AI Full-Stack Developer`}
                    className="w-full h-full object-cover object-[center_10%] scale-[1.06] contrast-[1.04]"
                  />
                  {/* Subtle dark-mode edge vignette so portrait blends cleanly with HUD */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0b1222] via-transparent to-cyan-950/20 pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-xl pointer-events-none"
                  />

                  {/* Floating HUD Badges matching reference layout */}
                  <div className="absolute top-4 right-3 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0b1222]/85 border border-cyan-400/30 backdrop-blur-md shadow-lg">
                    <Building2 className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                    <span className="text-[11px] font-semibold text-slate-100 whitespace-nowrap">
                      {personal.hudBadges.topRight}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-3 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0b1222]/85 border border-violet-400/30 backdrop-blur-md shadow-lg">
                    <GraduationCap className="w-3.5 h-3.5 text-violet-300 shrink-0" />
                    <span className="text-[11px] font-semibold text-slate-100 whitespace-nowrap">
                      {personal.hudBadges.bottomLeft}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="relative flex flex-col items-center justify-center py-5 px-3 rounded-xl bg-white/[0.025] border border-white/10 mb-5">
                  {/* Orbital Ring Emblem */}
                  <div className="relative w-28 h-28 flex items-center justify-center mb-4">
                    <div className="absolute inset-0 rounded-full border border-cyan-400/35 animate-[spin_14s_linear_infinite]" />
                    <div className="absolute inset-2 rounded-full border border-dashed border-violet-400/40 animate-[spin_20s_linear_infinite_reverse]" />
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/25 via-slate-900 to-violet-600/30 border border-cyan-400/40 flex flex-col items-center justify-center shadow-[0_0_25px_rgba(34,211,238,0.2)]">
                      <span className="font-mono text-2xl font-extrabold bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">
                        GE
                      </span>
                      <span className="text-[10px] font-mono text-cyan-300/80 tracking-widest">
                        AI•DEV
                      </span>
                    </div>
                  </div>

                  {/* Live Architecture Snippet */}
                  <div className="w-full rounded-lg bg-[#060a14]/90 border border-white/10 p-3 font-mono text-[11px] sm:text-xs text-slate-300 space-y-1.5">
                    <div className="flex items-center justify-between text-slate-400 border-b border-white/10 pb-1.5">
                      <span className="flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                        <span>system_stack.json</span>
                      </span>
                      <Sparkles className="w-3 h-3 text-violet-400" />
                    </div>
                    <div>
                      <span className="text-violet-400">const</span>{" "}
                      <span className="text-cyan-300">focus</span> ={" "}
                      <span className="text-emerald-300">["RAG", "Agentic AI"]</span>;
                    </div>
                    <div>
                      <span className="text-violet-400">const</span>{" "}
                      <span className="text-cyan-300">backend</span> ={" "}
                      <span className="text-amber-300">"FastAPI + PostgreSQL"</span>;
                    </div>
                    <div>
                      <span className="text-violet-400">const</span>{" "}
                      <span className="text-cyan-300">clients</span> ={" "}
                      <span className="text-sky-300">["React.js", "Flutter"]</span>;
                    </div>
                  </div>
                </div>
              )}

              {/* Floating Info Badges inside HUD footer (shown when using fallback HUD card) */}
              {!personal.profileImage && (
                <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 backdrop-blur-md">
                    <div className="p-1.5 rounded-lg bg-cyan-500/15 text-cyan-300 shrink-0">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] uppercase tracking-wider text-slate-400">
                        Intern at
                      </div>
                      <div className="text-xs font-semibold text-white truncate">
                        {personal.hudBadges.topRight}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 backdrop-blur-md">
                    <div className="p-1.5 rounded-lg bg-violet-500/15 text-violet-300 shrink-0">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] uppercase tracking-wider text-slate-400">
                        SYBCA Student
                      </div>
                      <div className="text-xs font-semibold text-white truncate">
                        {personal.hudBadges.bottomLeft}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
