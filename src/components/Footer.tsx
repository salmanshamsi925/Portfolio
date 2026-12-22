import { ArrowUp, FileText, Mail, Phone } from 'lucide-react';
import { HERO_DATA, NAV_LINKS } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function Footer() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-slate-200/80 bg-white/85 py-8 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-[#0B0F19]/90 lg:py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 text-center sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:text-left">
        {/* Left: Brand & Copyright (copyright shown under brand on desktop) */}
        <div>
          <p className="font-[var(--font-display)] text-sm font-bold text-slate-900 dark:text-white">
            {HERO_DATA.name} <span className="text-slate-400">|</span> AI &amp; Full-Stack Developer
          </p>
          <p className="mt-1 hidden text-xs text-slate-500 dark:text-slate-400 lg:block">
            &copy; 2026 {HERO_DATA.name} &bull; All Rights Reserved
          </p>
        </div>

        {/* Center: Smooth-Scroll Links (2 centered rows on mobile, single row on desktop) */}
        <nav aria-label="Footer navigation" className="w-full lg:w-auto">
          <div className="flex flex-col items-center gap-2 lg:hidden">
            <div className="flex items-center justify-center gap-x-4">
              {NAV_LINKS.slice(0, 4).map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className="text-xs font-medium whitespace-nowrap text-slate-600 transition-colors hover:text-cyan-600 dark:text-slate-300/90 dark:hover:text-cyan-300 sm:text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="flex items-center justify-center gap-x-4">
              {NAV_LINKS.slice(4).map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className="text-xs font-medium whitespace-nowrap text-slate-600 transition-colors hover:text-cyan-600 dark:text-slate-300/90 dark:hover:text-cyan-300 sm:text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden items-center gap-x-5 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="text-sm font-medium whitespace-nowrap text-slate-600 transition-colors hover:text-cyan-600 dark:text-slate-300/90 dark:hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        {/* Right: Glass Icon Buttons + Scroll-to-Top */}
        <div className="flex flex-col items-center gap-3 lg:flex-row lg:gap-2">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              href={HERO_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/80 bg-white/80 text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 lg:h-9 lg:w-9 lg:rounded-lg"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={HERO_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/80 bg-white/80 text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-slate-950 dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-white lg:h-9 lg:w-9 lg:rounded-lg"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${HERO_DATA.email}`}
              aria-label="Email"
              title="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/80 bg-white/80 text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 lg:h-9 lg:w-9 lg:rounded-lg"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={HERO_DATA.phoneHref}
              aria-label="Phone"
              title="Phone"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/80 bg-white/80 text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 lg:h-9 lg:w-9 lg:rounded-lg"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={HERO_DATA.resumeUrl}
              download="Salman-Ahmed-CV.pdf"
              aria-label="Download CV"
              title="Download CV"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/80 bg-white/80 text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 lg:h-9 lg:w-9 lg:rounded-lg"
            >
              <FileText className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('about')}
            aria-label="Scroll back to top"
            className="group inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300/80 bg-white/80 px-4 text-xs font-semibold text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-700 dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 lg:px-3"
          >
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            <span>Top</span>
          </button>
        </div>

        {/* Bottom centered copyright line on mobile */}
        <p className="text-xs text-slate-500 dark:text-slate-400 lg:hidden">
          &copy; 2026 {HERO_DATA.name} &bull; All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
