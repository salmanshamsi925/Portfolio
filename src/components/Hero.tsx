import { type MouseEvent, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { HERO_DATA, QUICK_STATS } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from './BrandIcons';
import { HeroNeuralCanvas } from './HeroNeuralCanvas';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

function shouldSkipIntro(prefersReducedMotion: boolean | null): boolean {
  if (prefersReducedMotion) return true;
  if (typeof window !== 'undefined') {
    if (window.location.hash && window.location.hash !== '#about') return true;
    if (window.scrollY > 40) return true;
  }
  return false;
}

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [isIntroActive, setIsIntroActive] = useState<boolean>(
    () => !shouldSkipIntro(prefersReducedMotion)
  );
  const [isHovered, setIsHovered] = useState(false);
  const portraitWrapRef = useRef<HTMLDivElement>(null);

  // 1.8s cinematic intro sequence — skippable immediately on click, scroll, or wheel
  useEffect(() => {
    if (!isIntroActive) return;

    const timer = window.setTimeout(() => {
      setIsIntroActive(false);
    }, 1800);

    const skip = () => setIsIntroActive(false);
    window.addEventListener('wheel', skip, { passive: true, once: true });
    window.addEventListener('touchmove', skip, { passive: true, once: true });
    window.addEventListener('hashchange', skip, { once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('wheel', skip);
      window.removeEventListener('touchmove', skip);
      window.removeEventListener('hashchange', skip);
    };
  }, [isIntroActive]);

  // Interactive 3D tilt motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 20, mass: 0.6 };
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig);

  // Subtle opposite parallax drift for floating glass badges
  const topBadgeX = useSpring(useTransform(mouseX, [-0.5, 0.5], [10, -10]), springConfig);
  const topBadgeY = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig);
  const bottomBadgeX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);
  const bottomBadgeY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-8, 8]), springConfig);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = portraitWrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="about"
      className="relative -mt-20 overflow-hidden border-b border-slate-200/80 pt-28 pb-16 transition-colors duration-300 dark:border-white/5 dark:bg-[#0B0F19] sm:pt-32 sm:pb-20 lg:min-h-[92vh] lg:pt-36 lg:pb-24"
    >
      {/* Full-Screen Cinematic Pre-Load Intro (0.0s – 1.8s, click/scroll to skip) */}
      <AnimatePresence>
        {isIntroActive && (
          <motion.div
            key="hero-intro-stage"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setIsIntroActive(false)}
            aria-hidden="true"
            className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-gradient-to-b from-[#F8FAFC] via-[#F0F9FF] to-[#FFFFFF] px-6 dark:bg-gradient-to-b dark:from-[#0B0F19] dark:via-[#0E182B] dark:to-[#0B0F19]"
          >
            {/* Soft Ethereal Cyan / Blue Radial Glow */}
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.22)_0%,rgba(59,130,246,0.14)_45%,transparent_72%)] blur-3xl sm:h-[520px] sm:w-[520px] dark:bg-[radial-gradient(circle,rgba(6,182,212,0.28)_0%,rgba(99,102,241,0.22)_46%,transparent_72%)]" />

            {/* Centered Composition: 3 Rotating Rings + Opposite Dotted Orbit + Portrait */}
            <div className="relative flex items-center justify-center">
              {/* 3 Concentric Glowing Electric Cyan & Soft Blue Rings (Clockwise) */}
              <motion.svg
                viewBox="0 0 460 460"
                className="pointer-events-none absolute h-[320px] w-[320px] sm:h-[430px] sm:w-[430px]"
                fill="none"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              >
                <defs>
                  <linearGradient id="intro-ring-outer" x1="0" y1="0" x2="460" y2="460">
                    <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity="0.85" />
                  </linearGradient>
                  <linearGradient id="intro-ring-mid" x1="460" y1="0" x2="0" y2="460">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.7" />
                  </linearGradient>
                  <linearGradient id="intro-ring-inner" x1="0" y1="460" x2="460" y2="0">
                    <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.75" />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity="0.75" />
                  </linearGradient>
                </defs>
                {/* Ring 1 */}
                <circle
                  cx="230"
                  cy="230"
                  r="218"
                  stroke="url(#intro-ring-outer)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray="170 210 140 210"
                />
                {/* Ring 2 */}
                <circle
                  cx="230"
                  cy="230"
                  r="186"
                  stroke="url(#intro-ring-mid)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeDasharray="130 160 150 180"
                />
                {/* Ring 3 */}
                <circle
                  cx="230"
                  cy="230"
                  r="154"
                  stroke="url(#intro-ring-inner)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeDasharray="100 140 90 150"
                />
                <circle cx="230" cy="12" r="4" fill="#06B6D4" />
                <circle cx="230" cy="448" r="3.5" fill="#6366F1" />
              </motion.svg>

              {/* Subtle Dotted Orbital Line Spinning in Opposite Direction */}
              <motion.svg
                viewBox="0 0 460 460"
                className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[455px] sm:w-[455px]"
                fill="none"
                animate={{ rotate: -360 }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              >
                <circle
                  cx="230"
                  cy="230"
                  r="204"
                  className="stroke-sky-500/35 dark:stroke-cyan-400/35"
                  strokeWidth="1.3"
                  strokeDasharray="3 10"
                />
                <circle
                  cx="230"
                  cy="230"
                  r="170"
                  className="stroke-indigo-400/30 dark:stroke-indigo-400/30"
                  strokeWidth="1.1"
                  strokeDasharray="2 9"
                />
              </motion.svg>

              {/* Centered Transparent Portrait (shared layoutId glides into Hero column) */}
              <motion.img
                layoutId="hero-portrait"
                src={HERO_DATA.portraitUrl}
                alt="Salman Ahmed"
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1.05, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 h-[310px] w-auto object-contain drop-shadow-[0_24px_48px_rgba(6,182,212,0.28)] sm:h-[420px]"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to bottom, black 85%, transparent 100%)',
                  maskImage:
                    'linear-gradient(to bottom, black 85%, transparent 100%)',
                }}
              />
            </div>

            {/* Bottom Intro Label */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ delay: 0.2, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 text-center text-xs font-medium tracking-[0.25em] text-slate-500 uppercase dark:text-slate-400 sm:text-sm"
            >
              SALMAN AHMED &bull; AI &amp; FULL-STACK
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rich Layered Background: Dual Aurora Radial Glows + Radial-Masked Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[520px] w-[520px] rounded-full bg-[#06B6D4]/15 blur-[130px] dark:bg-[#06B6D4]/18"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-[540px] w-[540px] rounded-full bg-[#6366F1]/16 blur-[135px] dark:bg-[#6366F1]/22"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-1/4 h-[380px] w-[380px] rounded-full bg-[#06B6D4]/10 blur-[110px] dark:bg-[#06B6D4]/12"
      />

      {/* Ultra-Subtle Radial-Masked Perspective Grid */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_78%_70%_at_50%_45%,#000_35%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Content & CTAs (centered on mobile, left-aligned on desktop) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isIntroActive ? 'hidden' : 'visible'}
            className="text-center lg:col-span-7 lg:text-left"
          >
            {/* Status Pill Badge */}
            <motion.div variants={itemVariants} className="mb-5 flex justify-center lg:mb-6 lg:justify-start">
              <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-slate-300/80 bg-white/85 px-3.5 py-1.5 text-[10px] font-semibold tracking-wider text-slate-700 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 min-[400px]:text-[11px] sm:gap-2.5 sm:px-4 sm:text-xs">
                <span className="relative flex h-2 w-2 shrink-0 sm:h-2.5 sm:w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.85)] sm:h-2.5 sm:w-2.5" />
                </span>
                <span className="leading-snug">{HERO_DATA.badge}</span>
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-[var(--font-display)] text-4xl font-bold tracking-tight text-slate-900 min-[400px]:text-5xl dark:text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]"
            >
              {HERO_DATA.name}
            </motion.h1>

            {/* Sub-headline (Cyan-to-Indigo Gradient) */}
            <motion.p
              variants={itemVariants}
              className="mt-3.5 bg-gradient-to-r from-[#0891B2] via-[#2563EB] to-[#4F46E5] bg-clip-text font-[var(--font-display)] text-base font-semibold text-transparent min-[400px]:text-lg dark:from-[#06B6D4] dark:via-[#38BDF8] dark:to-[#6366F1] sm:mt-4 sm:text-xl lg:text-[1.35rem]"
            >
              {HERO_DATA.headline}
            </motion.p>

            {/* Bio Paragraph */}
            <motion.p
              variants={itemVariants}
              className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 min-[400px]:text-[15px] dark:text-slate-300/90 sm:mt-5 sm:text-[1.05rem] lg:mx-0"
            >
              {HERO_DATA.subheadline}
            </motion.p>

            {/* Action Row */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToProjects();
                }}
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-[#6366F1] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(6,182,212,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(6,182,212,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0F19] sm:w-auto sm:from-[#06B6D4] sm:to-[#0891B2]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={HERO_DATA.resumeUrl}
                download="Salman-Ahmed-CV.pdf"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-100 dark:hover:border-cyan-400/45 dark:hover:bg-white/10 dark:hover:text-cyan-300 sm:w-auto"
              >
                <Download className="h-4 w-4" />
                <span className="sm:hidden">Download CV</span>
                <span className="hidden sm:inline">Download Resume</span>
              </a>

              {/* Social Glass Icon Buttons */}
              <div className="flex items-center justify-center gap-2.5 pt-1 lg:justify-start lg:pt-0">
                <a
                  href={HERO_DATA.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Salman Ahmed on LinkedIn"
                  title="LinkedIn"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-300 bg-white/85 text-slate-700 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-[#06B6D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:bg-cyan-400/10 dark:hover:text-cyan-300"
                >
                  <LinkedInIcon className="h-[18px] w-[18px]" />
                </a>

                <a
                  href={HERO_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Salman Ahmed on GitHub"
                  title="GitHub"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-300 bg-white/85 text-slate-700 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:bg-cyan-400/10 dark:hover:text-white"
                >
                  <GitHubIcon className="h-[19px] w-[19px]" />
                </a>

                <a
                  href={`mailto:${HERO_DATA.email}`}
                  aria-label={`Email ${HERO_DATA.email}`}
                  title="Email"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-300 bg-white/85 text-slate-700 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:border-indigo-400/50 dark:hover:bg-indigo-400/10 dark:hover:text-indigo-300"
                >
                  <Mail className="h-[18px] w-[18px]" />
                </a>

                <a
                  href={HERO_DATA.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message Salman Ahmed on WhatsApp"
                  title="WhatsApp"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-300 bg-white/85 text-slate-700 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-400/10 dark:hover:text-emerald-300"
                >
                  <WhatsAppIcon className="h-[19px] w-[19px]" />
                </a>
              </div>
            </motion.div>

            {/* Bottom Quick-Stats Strip */}
            <motion.div
              variants={itemVariants}
              className="mt-8 border-t border-slate-200 pt-5 dark:border-white/10 sm:mt-10 sm:pt-6"
            >
              {/* Compact 3-column mini strip on mobile (single-row, zero awkward wrap) */}
              <div className="grid grid-cols-[1fr_1fr_1.28fr] divide-x divide-slate-200 text-center dark:divide-white/10 sm:hidden">
                <div className="min-w-0 px-1">
                  <p className="font-[var(--font-display)] text-[11.5px] font-bold whitespace-nowrap text-slate-900 min-[400px]:text-[13px] dark:text-white">
                    3.49 / 4.00
                  </p>
                  <p className="mt-0.5 text-[9.5px] font-medium whitespace-nowrap text-slate-500 min-[400px]:text-[10.5px] dark:text-slate-400">
                    CGPA Honors
                  </p>
                </div>
                <div className="min-w-0 px-1">
                  <p className="font-[var(--font-display)] text-[11.5px] font-bold whitespace-nowrap text-slate-900 min-[400px]:text-[13px] dark:text-white">
                    3rd Place
                  </p>
                  <p className="mt-0.5 text-[9.5px] font-medium whitespace-nowrap text-slate-500 min-[400px]:text-[10.5px] dark:text-slate-400">
                    QUEST Plugin Day
                  </p>
                </div>
                <div className="min-w-0 px-1">
                  <p className="font-[var(--font-display)] text-[11.5px] font-bold whitespace-nowrap text-slate-900 min-[400px]:text-[13px] dark:text-white">
                    Regional Qualifier
                  </p>
                  <p className="mt-0.5 text-[9.5px] font-medium whitespace-nowrap text-slate-500 min-[400px]:text-[10.5px] dark:text-slate-400">
                    Cyber Hackathon
                  </p>
                </div>
              </div>

              {/* Desktop / Tablet full stats strip */}
              <div className="hidden grid-cols-[1fr_0.88fr_1.32fr] gap-0 sm:grid">
                {QUICK_STATS.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={
                      idx > 0
                        ? 'border-l border-slate-200 pl-5 dark:border-white/10'
                        : 'pr-5'
                    }
                  >
                    <p className="font-[var(--font-display)] text-xl font-bold tracking-tight whitespace-nowrap text-slate-900 dark:text-white">
                      {stat.highlight}
                    </p>
                    <p className="mt-0.5 text-[13px] font-medium whitespace-nowrap text-slate-600 dark:text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Large Seamless Cutout Portrait + Neural Canvas + 3 Rotating Rings */}
          <div className="-mt-4 flex items-end justify-center self-end lg:col-span-5 lg:-mt-8">
            <div
              ref={portraitWrapRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              style={{ perspective: 1100 }}
              className="relative mx-auto flex w-full max-w-[580px] items-end justify-center lg:max-w-[650px]"
            >
              {/* z-0: Soft Radial Halo Directly Behind Portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[46%] left-1/2 z-0 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(2,132,199,0.22)_0%,rgba(79,70,229,0.14)_46%,transparent_72%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(6,182,212,0.32)_0%,rgba(99,102,241,0.25)_48%,transparent_74%)] sm:h-[420px] sm:w-[420px] lg:h-[520px] lg:w-[520px] xl:h-[560px] xl:w-[560px]"
              />

              {/* z-0: Live Interactive HTML5 Canvas Neural Network */}
              <HeroNeuralCanvas containerRef={portraitWrapRef} />

              {/* z-0: Continuous 3 Concentric Rings + Opposite-Spinning Dotted Orbit */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[44%] left-1/2 z-0 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 sm:h-[410px] sm:w-[410px] lg:h-[500px] lg:w-[500px] xl:h-[545px] xl:w-[545px]"
              >
                {/* 3 Concentric Glowing Rings (Clockwise) */}
                <motion.svg
                  viewBox="0 0 460 460"
                  className="absolute inset-0 h-full w-full"
                  fill="none"
                  animate={{ rotate: 360, opacity: [0.4, 0.78, 0.4] }}
                  transition={{
                    rotate: { duration: 12, repeat: Infinity, ease: 'linear' },
                    opacity: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
                  }}
                >
                  <defs>
                    <linearGradient id="hero-orbit-1" x1="0" y1="0" x2="460" y2="460">
                      <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.85" />
                      <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#6366F1" stopOpacity="0.85" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="230"
                    cy="230"
                    r="218"
                    stroke="url(#hero-orbit-1)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="165 230 130 230"
                  />
                  <circle
                    cx="230"
                    cy="230"
                    r="186"
                    stroke="url(#hero-orbit-1)"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeDasharray="120 180 140 180"
                    opacity="0.75"
                  />
                  <circle
                    cx="230"
                    cy="230"
                    r="154"
                    stroke="url(#hero-orbit-1)"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeDasharray="90 150 100 150"
                    opacity="0.6"
                  />
                  <circle cx="230" cy="12" r="3.5" className="fill-sky-600/60 dark:fill-[#06B6D4]" />
                  <circle cx="230" cy="448" r="3.5" className="fill-indigo-600/60 dark:fill-[#6366F1]" />
                </motion.svg>

                {/* Opposite-Spinning Dotted Orbital Path */}
                <motion.svg
                  viewBox="0 0 460 460"
                  className="absolute inset-0 h-full w-full"
                  fill="none"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                >
                  <circle
                    cx="230"
                    cy="230"
                    r="204"
                    className="stroke-sky-600/25 dark:stroke-cyan-400/25"
                    strokeWidth="1.2"
                    strokeDasharray="3 10"
                  />
                  <circle
                    cx="230"
                    cy="230"
                    r="170"
                    className="stroke-indigo-500/20 dark:stroke-indigo-400/25"
                    strokeWidth="1.1"
                    strokeDasharray="2 9"
                  />
                </motion.svg>
              </div>

              {/* z-10: Portrait + Tightly Anchored Badges Inside One Wrapper */}
              <motion.div
                animate={isIntroActive || isHovered ? { y: 0 } : { y: [0, -6, 0] }}
                transition={
                  isHovered
                    ? { duration: 0.3, ease: 'easeOut' }
                    : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
                }
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }}
                className="relative flex w-fit items-end justify-center"
              >
                {!isIntroActive ? (
                  <motion.img
                    layoutId="hero-portrait"
                    src={HERO_DATA.portraitUrl}
                    alt="Portrait of Salman Ahmed — AI & Full-Stack Software Developer"
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-10 block h-[400px] w-auto object-contain object-bottom drop-shadow-[0_18px_36px_rgba(6,182,212,0.18)] transition-transform duration-500 ease-out sm:h-[460px] lg:h-[580px] xl:h-[640px]"
                    style={{
                      transform: isHovered ? 'scale(1.02)' : 'scale(1)',
                      WebkitMaskImage:
                        'linear-gradient(to bottom, black 86%, transparent 100%)',
                      maskImage:
                        'linear-gradient(to bottom, black 86%, transparent 100%)',
                    }}
                  />
                ) : (
                  /* Invisible layout spacer while centered intro overlay runs */
                  <div
                    aria-hidden="true"
                    className="h-[400px] w-[300px] sm:h-[460px] sm:w-[345px] lg:h-[580px] lg:w-[435px] xl:h-[640px] xl:w-[480px]"
                  />
                )}

                {/* Top-Left Floating Glass Badge — clear of face/hair on mobile & desktop */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={
                    !isIntroActive
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.85 }
                  }
                  transition={{ delay: 0.3, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    x: topBadgeX,
                    y: topBadgeY,
                    transform: 'translateZ(36px)',
                  }}
                  className="pointer-events-none absolute top-4 left-2 z-20 rounded-xl border border-slate-300/80 bg-white/85 px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-slate-900 shadow-lg backdrop-blur-md dark:border-white/20 dark:bg-[#1E293B]/80 dark:text-white sm:left-4 sm:px-3.5 sm:py-2 sm:text-xs lg:top-16 lg:-left-6 lg:text-sm"
                >
                  BS AI — BBS-UTECH
                </motion.div>

                {/* Bottom-Right Floating Glass Badge — near lower-right waist */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={
                    !isIntroActive
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.85 }
                  }
                  transition={{ delay: 0.4, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    x: bottomBadgeX,
                    y: bottomBadgeY,
                    transform: 'translateZ(36px)',
                  }}
                  className="pointer-events-none absolute right-2 bottom-12 z-20 rounded-xl border border-slate-300/80 bg-white/85 px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-slate-900 shadow-lg backdrop-blur-md dark:border-white/20 dark:bg-[#1E293B]/80 dark:text-white sm:right-4 sm:bottom-16 sm:px-3.5 sm:py-2 sm:text-xs lg:right-0 lg:bottom-24 lg:text-sm"
                >
                  Full-Stack &amp; AI
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
