import { motion } from "framer-motion";
import { BrainCircuit, Server, Smartphone, MapPin, Target } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const iconMap = {
  BrainCircuit,
  Server,
  Smartphone,
};

export default function About() {
  const { about, personal, heroStats } = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-24 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <span className="inline-block font-mono text-xs sm:text-sm font-semibold uppercase tracking-widest text-cyan-400 mb-2">
            01 // About &amp; Vision
          </span>
          <h2
            id="about-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            {about.heading}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative + Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 p-6 sm:p-8 space-y-5"
          >
            {about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-slate-300 text-sm sm:text-base leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            {/* Location & Goal Callout */}
            <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                <MapPin className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Location
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {personal.location}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                <Target className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Goal &amp; Focus
                  </div>
                  <div className="text-sm font-semibold text-white">
                    Freelancing &amp; Scalable AI Products
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats Bar */}
            <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {heroStats.map((stat) => (
                <div
                  key={stat.value}
                  className="p-3 rounded-xl bg-[#0a1020]/90 border border-white/10 text-center"
                >
                  <div className="text-base sm:text-lg font-bold bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Engineering Pillars */}
          <div className="lg:col-span-5 space-y-4">
            {about.pillars.map((pillar, index) => {
              const Icon = iconMap[pillar.iconName] || BrainCircuit;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-xl border border-white/10 hover:border-cyan-400/35 p-5 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/15 to-violet-500/15 border border-white/10 text-cyan-300 group-hover:scale-105 transition-transform shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white mb-1">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
