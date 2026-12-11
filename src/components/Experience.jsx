import { motion } from "framer-motion";
import { Briefcase, GraduationCap, MapPin, Calendar, CheckCircle2 } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Experience() {
  const { timeline } = portfolioData;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-20 sm:py-24 relative"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="inline-block font-mono text-xs sm:text-sm font-semibold uppercase tracking-widest text-cyan-400 mb-2">
            04 // Journey
          </span>
          <h2
            id="experience-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            Experience &amp; Education
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-400">
            Hands-on industry engineering paired with strong Computer Science academic foundations.
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-8 space-y-8 before:content-[''] before:absolute before:left-[11px] sm:before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-cyan-400/70 before:via-violet-500/50 before:to-transparent">
          {timeline.map((item, idx) => {
            const isExperience = item.type === "Experience";
            const Icon = isExperience ? Briefcase : GraduationCap;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline Dot */}
                <div
                  aria-hidden="true"
                  className={`absolute -left-6 sm:-left-8 top-6 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border ${
                    isExperience
                      ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.35)]"
                      : "bg-violet-500/20 border-violet-400 text-violet-300 shadow-[0_0_16px_rgba(139,92,246,0.35)]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>

                {/* Timeline Card */}
                <div className="rounded-2xl bg-white/[0.03] hover:bg-white/[0.05] backdrop-blur-xl border border-white/10 hover:border-white/20 p-6 sm:p-7 transition-all duration-300">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold border ${
                        isExperience
                          ? "bg-cyan-500/10 text-cyan-300 border-cyan-400/25"
                          : "bg-violet-500/10 text-violet-300 border-violet-400/25"
                      }`}
                    >
                      {item.type}
                    </span>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-mono">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-violet-400" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    {item.role}
                  </h3>
                  <div className="text-sm sm:text-base font-semibold text-cyan-300 mt-0.5 mb-3">
                    {item.organization}
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <ul className="space-y-2">
                    {item.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-400"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
