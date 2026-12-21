import { type MouseEvent, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { HERO_DATA, QUICK_STATS } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from './BrandIcons';
import { HeroNeuralCanvas } from './HeroNeuralCanvas';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function Hero() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Interactive 3D tilt motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 20, mass: 0.6 };
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);

  // Opposite parallax drift for floating glass badges
  const topBadgeX = useSpring(useTransform(mouseX, [-0.5, 0.5], [14, -14]), springConfig);
  const topBadgeY = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const bottomBadgeX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), springConfig);
  const bottomBadgeY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-10, 10]), springConfig);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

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
      {/* Subtle Glowing Grid Background */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_90%_80%_at_50%_45%,#000_55%,transparent_100%)]"
      />

      {/* Ambient Radial Glows (Electric Cyan & Deep Indigo) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-0 h-[420px] w-[420px] -translate-x-1/3 rounded-full bg-[#06B6D4]/15 blur-[110px] dark:bg-[#06B6D4]/16"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 h-[480px] w-[480px] translate-x-1/4 rounded-full bg-[#6366F1]/15 blur-[120px] dark:bg-[#6366F1]/18"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[280px] w-[520px] -translate-x-1/2 rounded-full bg-[#06B6D4]/10 blur-[100px] dark:bg-[#06B6D4]/10"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Content & CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            {/* Status Pill Badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-slate-300/80 bg-white/85 px-4 py-1.5 text-[11px] font-semibold tracking-wider text-slate-700 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 sm:text-xs">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.85)]" />
                </span>
                <span className="leading-snug sm:hidden">OPEN TO AI &amp; DEV ROLES</span>
                <span className="hidden leading-snug sm:inline">{HERO_DATA.badge}</span>
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-[var(--font-display)] text-5xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]"
            >
              {HERO_DATA.name}
            </motion.h1>

            {/* Sub-headline (Cyan-to-Indigo Gradient) */}
            <motion.p
              variants={itemVariants}
              className="mt-4 bg-gradient-to-r from-[#0891B2] via-[#2563EB] to-[#4F46E5] bg-clip-text font-[var(--font-display)] text-lg font-semibold text-transparent dark:from-[#06B6D4] dark:via-[#38BDF8] dark:to-[#6366F1] sm:text-xl lg:text-[1.35rem]"
            >
              {HERO_DATA.headline}
            </motion.p>

            {/* Bio Paragraph */}
            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300/90 sm:text-[1.05rem]"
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
                download="Salman_Ahmed_CV.pdf"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-100 dark:hover:border-cyan-400/45 dark:hover:bg-white/10 dark:hover:text-cyan-300 sm:w-auto"
              >
                <Download className="h-4 w-4" />
                <span className="sm:hidden">Download CV</span>
                <span className="hidden sm:inline">Download Resume</span>
              </a>

              {/* Social Glass Icon Buttons */}
              <div className="flex items-center gap-2.5 pt-1 sm:pt-0">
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
              {/* Compact 3-column mini strip on mobile */}
              <div className="grid grid-cols-3 divide-x divide-slate-200 text-center dark:divide-white/10 sm:hidden">
                <div className="px-1.5">
                  <p className="font-[var(--font-display)] text-base font-bold text-slate-900 dark:text-white">
                    3.49
                  </p>
                  <p className="mt-0.5 text-[10px] font-medium text-slate-600 dark:text-slate-400">
                    CGPA Honors
                  </p>
                </div>
                <div className="px-1.5">
                  <p className="font-[var(--font-display)] text-base font-bold text-slate-900 dark:text-white">
                    3rd Place
                  </p>
                  <p className="mt-0.5 text-[10px] font-medium text-slate-600 dark:text-slate-400">
                    QUEST Plugin Day
                  </p>
                </div>
                <div className="px-1.5">
                  <p className="font-[var(--font-display)] text-base font-bold text-slate-900 dark:text-white">
                    Regional
                  </p>
                  <p className="mt-0.5 text-[10px] font-medium text-slate-600 dark:text-slate-400">
                    Cyber Hackathon &apos;26
                  </p>
                </div>
              </div>

              {/* Desktop / Tablet full stats strip (unchanged) */}
              <div className="hidden grid-cols-3 gap-0 sm:grid">
                {QUICK_STATS.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`${
                      idx > 0
                        ? 'border-l border-slate-200 pl-6 dark:border-white/10'
                        : 'pr-6'
                    }`}
                  >
                    <p className="font-[var(--font-display)] text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {stat.highlight}
                    </p>
                    <p className="mt-0.5 text-[13px] font-medium text-slate-600 dark:text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Open Cutout Portrait with Live Neural Network & Orbital Rings */}
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex min-h-[380px] items-end justify-center sm:min-h-[460px] lg:col-span-5 lg:min-h-[500px] lg:justify-end"
          >
            {/* z-0: Soft Radial Halo Glow Behind Portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(2,132,199,0.2)_0%,rgba(79,70,229,0.14)_45%,transparent_72%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(6,182,212,0.32)_0%,rgba(99,102,241,0.26)_48%,transparent_74%)] sm:h-[420px] sm:w-[420px] lg:h-[470px] lg:w-[470px]"
            />

            {/* z-0: Live Moving HTML5 Canvas Neural Network Behind Cutout Body */}
            <HeroNeuralCanvas containerRef={cardRef} />

            {/* z-0: Layered Concentric Translucent SVG Orbital Rings (Clockwise & Counter-Clockwise) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[46%] left-1/2 z-0 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 sm:h-[420px] sm:w-[420px] lg:h-[460px] lg:w-[460px]"
            >
              {/* Outer Ring — Clockwise */}
              <motion.svg
                viewBox="0 0 560 560"
                className="absolute inset-0 h-full w-full"
                fill="none"
                animate={{ rotate: 360, opacity: [0.35, 0.72, 0.35] }}
                transition={{
                  rotate: { duration: 48, repeat: Infinity, ease: 'linear' },
                  opacity: { duration: 6.5, repeat: Infinity, ease: 'easeInOut' },
                }}
              >
                <defs>
                  <linearGradient id="orbit-outer-grad" x1="0" y1="0" x2="560" y2="560">
                    <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
                <circle
                  cx="280"
                  cy="280"
                  r="262"
                  className="stroke-sky-600/20 dark:stroke-slate-400/20"
                  strokeWidth="1"
                  strokeDasharray="6 10"
                />
                <circle
                  cx="280"
                  cy="280"
                  r="262"
                  stroke="url(#orbit-outer-grad)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="190 360 120 360"
                />
                <circle cx="280" cy="18" r="4" className="fill-sky-600/60 dark:fill-[#06B6D4]" />
                <circle cx="280" cy="542" r="3.5" className="fill-indigo-600/60 dark:fill-[#6366F1]" />
              </motion.svg>

              {/* Middle Ring — Counter-Clockwise */}
              <motion.svg
                viewBox="0 0 560 560"
                className="absolute inset-0 h-full w-full"
                fill="none"
                animate={{ rotate: -360, opacity: [0.3, 0.68, 0.3] }}
                transition={{
                  rotate: { duration: 34, repeat: Infinity, ease: 'linear' },
                  opacity: { duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
                }}
              >
                <defs>
                  <linearGradient id="orbit-mid-grad" x1="560" y1="0" x2="0" y2="560">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity="0.65" />
                  </linearGradient>
                </defs>
                <circle
                  cx="280"
                  cy="280"
                  r="214"
                  className="stroke-indigo-600/20 dark:stroke-indigo-400/20"
                  strokeWidth="1"
                />
                <circle
                  cx="280"
                  cy="280"
                  r="214"
                  stroke="url(#orbit-mid-grad)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="140 240 200 260"
                />
                <circle cx="66" cy="280" r="3.5" className="fill-indigo-600/55 dark:fill-[#6366F1]" />
                <circle cx="494" cy="280" r="3" className="fill-sky-600/55 dark:fill-[#06B6D4]" />
              </motion.svg>

              {/* Inner Ring — Clockwise */}
              <motion.svg
                viewBox="0 0 560 560"
                className="absolute inset-0 h-full w-full"
                fill="none"
                animate={{ rotate: 360, opacity: [0.28, 0.62, 0.28] }}
                transition={{
                  rotate: { duration: 24, repeat: Infinity, ease: 'linear' },
                  opacity: { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.4 },
                }}
              >
                <defs>
                  <linearGradient id="orbit-inner-grad" x1="0" y1="560" x2="560" y2="0">
                    <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.75" />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity="0.7" />
                  </linearGradient>
                </defs>
                <circle
                  cx="280"
                  cy="280"
                  r="168"
                  className="stroke-sky-600/20 dark:stroke-cyan-400/20"
                  strokeWidth="1"
                  strokeDasharray="3 8"
                />
                <circle
                  cx="280"
                  cy="280"
                  r="168"
                  stroke="url(#orbit-inner-grad)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeDasharray="100 175 85 190"
                />
              </motion.svg>
            </div>

            {/* z-10: Open Transparent Cutout Portrait (Zero Square Box, Soft Bottom Fade) */}
            <div
              style={{ perspective: 1100 }}
              className="relative z-10 mx-auto w-full max-w-xs sm:max-w-[390px] lg:mx-0 lg:max-w-[440px]"
            >
              <motion.div
                animate={isHovered ? { y: 0 } : { y: [0, -6, 0] }}
                transition={
                  isHovered
                    ? { duration: 0.35, ease: 'easeOut' }
                    : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
                }
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }}
                className="relative"
              >
                <img
                  src={HERO_DATA.portraitUrl}
                  alt="Portrait of Salman Ahmed — AI & Full-Stack Software Developer"
                  className="relative z-10 mx-auto block h-[380px] w-auto object-contain object-bottom drop-shadow-[0_18px_36px_rgba(6,182,212,0.18)] transition-transform duration-500 ease-out sm:h-[450px] md:h-[520px]"
                  style={{
                    transform: isHovered ? 'scale(1.02)' : 'scale(1)',
                    WebkitMaskImage:
                      'linear-gradient(to bottom, black 85%, transparent 100%)',
                    maskImage:
                      'linear-gradient(to bottom, black 85%, transparent 100%)',
                  }}
                />

                {/* Top-Left Floating Glass Badge (Adaptive Light/Dark + Opposite Parallax Drift) */}
                <motion.div
                  style={{
                    x: topBadgeX,
                    y: topBadgeY,
                    transform: 'translateZ(36px)',
                  }}
                  className="pointer-events-none absolute top-10 left-1 z-20 rounded-xl border border-slate-300/80 bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-slate-900 shadow-lg backdrop-blur-md dark:border-white/20 dark:bg-[#1E293B]/80 dark:text-white sm:top-14 sm:-left-4 sm:px-4 sm:py-2 sm:text-sm"
                >
                  BS AI — BBS-UTECH
                </motion.div>

                {/* Bottom-Right Floating Glass Badge (Adaptive Light/Dark + Opposite Parallax Drift) */}
                <motion.div
                  style={{
                    x: bottomBadgeX,
                    y: bottomBadgeY,
                    transform: 'translateZ(36px)',
                  }}
                  className="pointer-events-none absolute right-1 bottom-12 z-20 rounded-xl border border-slate-300/80 bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-slate-900 shadow-lg backdrop-blur-md dark:border-white/20 dark:bg-[#1E293B]/80 dark:text-white sm:-right-3 sm:bottom-16 sm:px-4 sm:py-2 sm:text-sm"
                >
                  Full-Stack &amp; AI
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
