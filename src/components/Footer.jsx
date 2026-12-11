import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { portfolioData } from "../data/portfolioData";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { personal, navLinks } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="border-t border-white/10 bg-[#050811]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Copyright */}
          <div className="text-center md:text-left space-y-1.5">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, "home")}
              className="font-mono text-lg font-bold text-white inline-flex items-center"
            >
              <span className="text-cyan-400">&lt;</span>
              <span>{personal.firstName}</span>
              <span className="text-violet-400 ml-1">/&gt;</span>
            </a>
            <p className="text-xs text-slate-400">
              &copy; {CURRENT_YEAR} {personal.name}. Built with React, Tailwind CSS &amp; Framer Motion.
            </p>
          </div>

          {/* Quick Navigation */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className="text-xs sm:text-sm text-slate-400 hover:text-cyan-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-2.5">
            <a
              href={personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-slate-400 hover:text-white transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={personal.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={personal.socials.email}
              aria-label="Email"
              className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-slate-400 hover:text-violet-400 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/15 hover:border-cyan-400/40 text-xs font-medium text-slate-200 transition-all cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
