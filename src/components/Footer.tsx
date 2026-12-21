import { ArrowUp, Download, Mail, MapPin, Phone } from 'lucide-react';
import { HERO_DATA, NAV_LINKS } from '../data/portfolioData';
import { LinkedInIcon } from './BrandIcons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-slate-200/80 bg-white/80 py-10 transition-colors duration-300 dark:border-slate-800/80 dark:bg-[#0B0F19]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/30 bg-gradient-to-br from-[#06B6D4]/15 to-[#6366F1]/20 font-[var(--font-display)] text-xs font-bold text-cyan-700 dark:border-cyan-400/30 dark:text-cyan-300">
                SA
              </span>
              <span className="font-[var(--font-display)] text-base font-bold text-slate-900 dark:text-white">
                {HERO_DATA.name}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {HERO_DATA.headline}
            </p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-[#06B6D4]" />
              <span>{HERO_DATA.location}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-cyan-700 dark:text-slate-400 dark:hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-6 dark:border-slate-800/80 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            &copy; {CURRENT_YEAR} {HERO_DATA.name}. Built with React, TypeScript, Tailwind CSS &amp; Framer Motion.
          </p>

          <div className="flex items-center gap-2">
            <a
              href={HERO_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-cyan-500/40 hover:text-cyan-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-cyan-300"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${HERO_DATA.email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-cyan-500/40 hover:text-cyan-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={HERO_DATA.phoneHref}
              aria-label="Phone"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-cyan-500/40 hover:text-cyan-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-cyan-300"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={HERO_DATA.resumeUrl}
              download="Salman_Ahmed_CV.pdf"
              aria-label="Download Resume"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-cyan-500/40 hover:text-cyan-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-cyan-300"
            >
              <Download className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              aria-label="Back to top"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-700 dark:border-slate-800 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
