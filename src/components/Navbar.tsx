import { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { HERO_DATA, NAV_LINKS } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-[#6366F1]"
      />

      {/* Floating Glassmorphism Bar */}
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white/80 px-4 shadow-lg shadow-slate-900/5 backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-[#0F172A]/75 dark:shadow-black/30 sm:px-5"
      >
        {/* Left: Logo + Status Dot */}
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('about');
          }}
          className="group flex min-h-[44px] shrink-0 items-center gap-3 rounded-xl pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/10 shadow-[0_0_16px_rgba(6,182,212,0.28)] dark:border-cyan-400/35 dark:bg-cyan-400/10 dark:shadow-[0_0_20px_rgba(6,182,212,0.4)]">
            <span className="absolute inline-flex h-4 w-4 animate-ping rounded-full bg-cyan-400/45" />
            <span className="relative h-3 w-3 rounded-full bg-[#06B6D4] shadow-[0_0_12px_rgba(6,182,212,0.95)]" />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-[var(--font-display)] text-sm font-bold tracking-wide text-slate-900 dark:text-white">
              SALMAN AHMED
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              BS AI / Developer
            </span>
          </div>
        </a>

        {/* Center: Smooth-scroll Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative inline-flex min-h-[38px] items-center rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                    isActive
                      ? 'text-cyan-700 dark:text-cyan-300'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300/90 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg border border-cyan-500/25 bg-cyan-500/10 dark:border-cyan-400/25 dark:bg-cyan-400/10"
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Theme Toggle + Download CV + Get in Touch */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 transition-all hover:border-cyan-500/50 hover:text-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-cyan-400/45 dark:hover:text-cyan-300"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                >
                  <Sun className="h-[18px] w-[18px]" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                >
                  <Moon className="h-[18px] w-[18px]" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <a
            href={HERO_DATA.resumeUrl}
            download="Salman_Ahmed_CV.pdf"
            className="hidden min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300/90 bg-white/80 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-all hover:border-cyan-500/50 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:hover:border-cyan-400/45 dark:hover:bg-white/10 dark:hover:text-cyan-300 md:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download CV</span>
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="hidden min-h-[40px] items-center justify-center rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(6,182,212,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:inline-flex"
          >
            Get in Touch
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-[#0F172A]/95 lg:hidden"
          >
            <div className="space-y-1.5 p-4">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/30 dark:text-cyan-300'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[#06B6D4] shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                    )}
                  </a>
                );
              })}

              <div className="grid grid-cols-1 gap-2.5 pt-3 sm:grid-cols-2">
                <a
                  href={HERO_DATA.resumeUrl}
                  download="Salman_Ahmed_CV.pdf"
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 dark:border-white/15 dark:bg-white/5 dark:text-slate-100"
                >
                  <Download className="h-4 w-4" />
                  <span>Download CV</span>
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('contact');
                  }}
                  className="flex min-h-[46px] items-center justify-center rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(6,182,212,0.35)]"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
