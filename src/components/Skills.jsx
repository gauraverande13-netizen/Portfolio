import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Database, LayoutGrid, ShieldCheck } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const iconMap = {
  Sparkles,
  Database,
  LayoutGrid,
  ShieldCheck,
};

const accentStyles = {
  cyan: {
    borderHover: "hover:border-cyan-400/40",
    iconBox: "bg-cyan-500/15 text-cyan-300 border-cyan-400/25",
    badgeHover: "hover:border-cyan-400/50 hover:text-cyan-200 hover:bg-cyan-500/10",
    dot: "bg-cyan-400",
  },
  violet: {
    borderHover: "hover:border-violet-400/40",
    iconBox: "bg-violet-500/15 text-violet-300 border-violet-400/25",
    badgeHover: "hover:border-violet-400/50 hover:text-violet-200 hover:bg-violet-500/10",
    dot: "bg-violet-400",
  },
  sky: {
    borderHover: "hover:border-sky-400/40",
    iconBox: "bg-sky-500/15 text-sky-300 border-sky-400/25",
    badgeHover: "hover:border-sky-400/50 hover:text-sky-200 hover:bg-sky-500/10",
    dot: "bg-sky-400",
  },
  emerald: {
    borderHover: "hover:border-emerald-400/40",
    iconBox: "bg-emerald-500/15 text-emerald-300 border-emerald-400/25",
    badgeHover: "hover:border-emerald-400/50 hover:text-emerald-200 hover:bg-emerald-500/10",
    dot: "bg-emerald-400",
  },
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { skillCategories } = portfolioData;

  const visibleCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 sm:py-24 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <span className="inline-block font-mono text-xs sm:text-sm font-semibold uppercase tracking-widest text-cyan-400 mb-2">
              02 // Technical Arsenal
            </span>
            <h2
              id="skills-heading"
              className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
            >
              Skills Matrix &amp; Core Stack
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              Production-tested tools across Generative AI, backend APIs, cross-platform interfaces, and security fundamentals.
            </p>
          </motion.div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter skill categories"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-[0_0_16px_rgba(34,211,238,0.25)]"
                  : "bg-white/[0.04] text-slate-300 border border-white/10 hover:border-white/25 hover:text-white"
              }`}
            >
              All Domains
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-[0_0_16px_rgba(34,211,238,0.25)]"
                    : "bg-white/[0.04] text-slate-300 border border-white/10 hover:border-white/25 hover:text-white"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleCategories.map((category, index) => {
            const Icon = iconMap[category.iconName] || Sparkles;
            const theme = accentStyles[category.accent] || accentStyles.cyan;

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={`rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 ${theme.borderHover} p-6 sm:p-7 transition-all duration-300`}
              >
                <div className="flex items-start gap-4 mb-5">
                  <div className={`p-3 rounded-xl border ${theme.iconBox} shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium text-slate-200 bg-[#0b1222]/80 border border-white/10 transition-all duration-200 ${theme.badgeHover}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
