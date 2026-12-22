import { type MouseEvent, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

function CategoryIcon({ iconName }: { iconName: SkillCategory['iconName'] }) {
  if (iconName === 'neural') {
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="skill-grad-neural" x1="8" y1="8" x2="56" y2="56">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
        </defs>
        <g stroke="url(#skill-grad-neural)" strokeWidth="2.2" strokeLinecap="round">
          <path d="M32 10 L50 20 L50 42 L32 54 L14 42 L14 20 Z" opacity="0.8" />
          <path d="M32 10 L32 32 M14 20 L32 32 M50 20 L32 32 M32 54 L32 32" opacity="0.7" />
          <path d="M14 42 L32 32 M50 42 L32 32 M14 20 L50 42 M50 20 L14 42" opacity="0.35" />
        </g>
        <g fill="#06B6D4">
          <circle cx="32" cy="10" r="3.6" />
          <circle cx="14" cy="20" r="3.2" />
          <circle cx="14" cy="42" r="3.2" />
        </g>
        <g fill="#818CF8">
          <circle cx="50" cy="20" r="3.2" />
          <circle cx="50" cy="42" r="3.2" />
          <circle cx="32" cy="54" r="3.6" />
        </g>
        <circle cx="32" cy="32" r="4.5" fill="url(#skill-grad-neural)" />
      </svg>
    );
  }

  if (iconName === 'react') {
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="skill-grad-react" x1="10" y1="10" x2="54" y2="54">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#818CF8" />
          </linearGradient>
        </defs>
        <g stroke="url(#skill-grad-react)" strokeWidth="2.4">
          <ellipse cx="32" cy="32" rx="22" ry="9" />
          <ellipse cx="32" cy="32" rx="22" ry="9" transform="rotate(60 32 32)" />
          <ellipse cx="32" cy="32" rx="22" ry="9" transform="rotate(120 32 32)" />
        </g>
        <circle cx="32" cy="32" r="4.5" fill="url(#skill-grad-react)" />
      </svg>
    );
  }

  if (iconName === 'shield') {
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="skill-grad-shield" x1="12" y1="8" x2="52" y2="56">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
        </defs>
        {/* Circuit lines */}
        <g stroke="url(#skill-grad-shield)" strokeWidth="1.8" strokeLinecap="round" opacity="0.7">
          <path d="M18 24 H10 M18 32 H8 M18 40 H12" />
          <path d="M46 24 H54 M46 32 H56 M46 40 H52" />
          <circle cx="8" cy="24" r="1.8" fill="#06B6D4" />
          <circle cx="6" cy="32" r="1.8" fill="#06B6D4" />
          <circle cx="10" cy="40" r="1.8" fill="#06B6D4" />
          <circle cx="56" cy="24" r="1.8" fill="#818CF8" />
          <circle cx="58" cy="32" r="1.8" fill="#818CF8" />
          <circle cx="54" cy="40" r="1.8" fill="#818CF8" />
        </g>
        <path
          d="M32 10 L48 16.5 V31 C48 42 40.5 50 32 54 C23.5 50 16 42 16 31 V16.5 L32 10 Z"
          stroke="url(#skill-grad-shield)"
          strokeWidth="2.6"
          fill="rgba(6,182,212,0.08)"
        />
        <path
          d="M32 17 L42 21.5 V31 C42 38.5 37 44 32 47 C27 44 22 38.5 22 31 V21.5 L32 17 Z"
          stroke="url(#skill-grad-shield)"
          strokeWidth="1.6"
          opacity="0.75"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="skill-grad-term" x1="10" y1="12" x2="54" y2="52">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
      </defs>
      <rect
        x="10"
        y="12"
        width="38"
        height="30"
        rx="5"
        stroke="url(#skill-grad-term)"
        strokeWidth="2.4"
        fill="rgba(6,182,212,0.07)"
      />
      <line x1="10" y1="21" x2="48" y2="21" stroke="url(#skill-grad-term)" strokeWidth="1.8" />
      <circle cx="15" cy="16.5" r="1.4" fill="#06B6D4" />
      <circle cx="20" cy="16.5" r="1.4" fill="#38BDF8" />
      <circle cx="25" cy="16.5" r="1.4" fill="#818CF8" />
      <path
        d="M17 28 L23 32 L17 36"
        stroke="#06B6D4"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="26" y1="36" x2="33" y2="36" stroke="#818CF8" strokeWidth="2.4" strokeLinecap="round" />
      {/* Mini overlapping wrench accent */}
      <g transform="translate(33, 30)">
        <path
          d="M16.5 4.5a5 5 0 0 0-6.7 6.3L4 16.6a2 2 0 1 0 2.8 2.8l5.8-5.8a5 5 0 0 0 6.3-6.7l-2.9 2.9-2.4-2.4 2.9-2.9Z"
          fill="#0B0F19"
          stroke="url(#skill-grad-term)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

function MiniGraphic({
  iconName,
  badgeNote,
}: {
  iconName: SkillCategory['iconName'];
  badgeNote?: string;
}) {
  if (iconName === 'neural') {
    const heights = [36, 52, 70, 56, 86, 48, 76, 60];
    return (
      <div
        aria-hidden="true"
        className="relative hidden h-[86px] w-[148px] shrink-0 rounded-xl border border-slate-200/80 bg-slate-100/80 p-3 dark:border-white/10 dark:bg-[#0B0F19]/65 sm:block"
      >
        <div className="mb-2 flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-slate-400/50" />
        </div>
        <div className="flex h-12 items-end justify-between gap-1.5">
          {heights.map((h, i) => (
            <motion.span
              key={i}
              animate={{ opacity: [0.55, 1, 0.55] }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                delay: i * 0.18,
                ease: 'easeInOut',
              }}
              style={{ height: `${h}%` }}
              className="w-2 rounded-full bg-gradient-to-t from-[#6366F1] to-[#06B6D4]"
            />
          ))}
        </div>
        {/* Small overlapping code pill */}
        <div className="absolute -right-2 -bottom-2 rounded-lg border border-cyan-500/30 bg-white/95 px-2.5 py-1.5 font-[var(--font-mono)] text-[9px] text-slate-600 shadow-lg dark:border-white/15 dark:bg-[#111827]/95 dark:text-slate-300">
          <span className="text-cyan-500">model</span>.fit(X)
        </div>
      </div>
    );
  }

  if (iconName === 'react') {
    return (
      <div
        aria-hidden="true"
        className="relative hidden h-[86px] w-[156px] shrink-0 items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-100/80 p-2.5 dark:border-white/10 dark:bg-[#0B0F19]/65 sm:flex"
      >
        <div className="flex h-full w-24 flex-col gap-1.5 rounded-lg border border-slate-300/70 bg-white/70 p-2 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="flex gap-1">
            <span className="h-1 w-1 rounded-full bg-slate-400/70" />
            <span className="h-1 w-1 rounded-full bg-slate-400/70" />
          </div>
          <div className="h-2.5 w-full rounded bg-cyan-500/25" />
          <div className="grid flex-1 grid-cols-2 gap-1">
            <div className="rounded bg-slate-300/70 dark:bg-white/10" />
            <div className="rounded bg-indigo-500/25" />
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <motion.div
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="h-6 rounded-md border border-cyan-500/35 bg-cyan-500/10"
          />
          <motion.div
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 3.2, repeat: Infinity, delay: 0.5, ease: 'easeInOut' }}
            className="h-6 rounded-md border border-indigo-500/35 bg-indigo-500/10"
          />
        </div>
      </div>
    );
  }

  if (iconName === 'shield') {
    return (
      <div
        aria-hidden="true"
        className="relative hidden h-[86px] w-[154px] shrink-0 rounded-xl border border-slate-200/80 bg-slate-100/80 p-3 dark:border-white/10 dark:bg-[#0B0F19]/75 sm:block"
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
        </div>
        <div className="mt-3 font-[var(--font-mono)] text-[11px] text-slate-600 dark:text-slate-300">
          <span>&gt;</span>
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1.1, repeat: Infinity }}
            className="ml-1 inline-block h-[2px] w-2.5 bg-[#06B6D4] align-middle"
          />
        </div>
        {badgeNote && (
          <div className="absolute -right-1.5 -bottom-2.5 rounded-full border border-indigo-400/40 bg-gradient-to-r from-[#2563EB] to-[#6366F1] px-2.5 py-0.5 text-[10px] font-semibold text-white shadow-[0_0_16px_rgba(99,102,241,0.45)]">
            {badgeNote}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative hidden h-[86px] w-[154px] shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-100/80 p-2.5 dark:border-white/10 dark:bg-[#0B0F19]/65 sm:flex"
    >
      <svg viewBox="0 0 130 56" className="h-full w-full" fill="none">
        <defs>
          <linearGradient id="git-branch-grad" x1="10" y1="28" x2="120" y2="28">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
        </defs>
        <path
          d="M14 28 H114"
          stroke="url(#git-branch-grad)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M36 28 C46 28 46 12 60 12 H86 C96 12 96 28 106 28"
          stroke="#6366F1"
          strokeWidth="2"
          opacity="0.7"
        />
        <path
          d="M28 28 C36 28 38 44 50 44 H70"
          stroke="#06B6D4"
          strokeWidth="2"
          opacity="0.7"
        />
        <circle cx="14" cy="28" r="4.5" fill="#06B6D4" />
        <circle cx="48" cy="28" r="3.5" fill="#38BDF8" />
        <circle cx="70" cy="44" r="3.5" fill="#06B6D4" />
        <circle cx="72" cy="12" r="3.5" fill="#818CF8" />
        <circle cx="114" cy="28" r="4.5" fill="#0B0F19" stroke="#818CF8" strokeWidth="2.2" />
      </svg>
    </div>
  );
}

function SkillBentoCard({ category }: { category: SkillCategory }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpotlight({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  const isCyan = category.accent === 'cyan';

  return (
    <motion.article
      ref={cardRef}
      variants={cardVariants}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative rounded-2xl p-[1px]"
    >
      {/* Dynamic Mouse-Tracking Gradient Border Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: spotlight.active
            ? `radial-gradient(360px circle at ${spotlight.x}px ${spotlight.y}px, rgba(6, 182, 212, 0.75), rgba(99, 102, 241, 0.55) 45%, transparent 75%)`
            : undefined,
        }}
      />

      {/* Base Subtle Gradient Border */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 ${
          isCyan
            ? 'bg-gradient-to-br from-cyan-500/35 via-slate-300/30 to-indigo-500/25 dark:from-cyan-400/45 dark:via-white/10 dark:to-indigo-500/30'
            : 'bg-gradient-to-br from-indigo-500/35 via-slate-300/30 to-cyan-500/25 dark:from-indigo-400/45 dark:via-white/10 dark:to-cyan-400/30'
        }`}
      />

      {/* Frosted Glass Card Surface */}
      <div className="relative h-full rounded-[calc(1rem-1px)] bg-white/85 p-5 shadow-sm backdrop-blur-xl transition-colors duration-300 dark:bg-[#111827]/70 sm:p-6">
        {/* Inner Subtle Spotlight Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[calc(1rem-1px)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: spotlight.active
              ? `radial-gradient(320px circle at ${spotlight.x}px ${spotlight.y}px, rgba(6, 182, 212, 0.08), transparent 70%)`
              : undefined,
          }}
        />

        <div className="relative flex flex-col gap-4 sm:gap-5">
          {/* Top Visual Row: Stacked title + badge on mobile (zero collision), Icon + Mini-Graphic on sm+ */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 items-start gap-3.5 sm:items-center">
              <motion.div
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#06B6D4]/10 to-[#6366F1]/10 shadow-[0_0_20px_rgba(6,182,212,0.16)] transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16 sm:rounded-2xl sm:shadow-[0_0_24px_rgba(6,182,212,0.16)]"
              >
                <CategoryIcon iconName={category.iconName} />
              </motion.div>

              <div className="flex min-w-0 flex-col items-start gap-2 sm:hidden">
                <h3 className="font-[var(--font-display)] text-sm font-bold leading-snug tracking-wide text-slate-900 dark:text-white">
                  {category.title}
                </h3>
                {category.badgeNote && (
                  <span className="inline-flex items-center rounded-full border border-indigo-400/40 bg-gradient-to-r from-[#2563EB] to-[#6366F1] px-3 py-1 text-[11px] font-semibold text-white shadow-[0_0_14px_rgba(99,102,241,0.35)]">
                    {category.badgeNote}
                  </span>
                )}
              </div>
            </div>

            <MiniGraphic iconName={category.iconName} badgeNote={category.badgeNote} />
          </div>

          {/* Card Title (Desktop/Tablet) & Skill Badges */}
          <div className="min-w-0">
            <h3 className="hidden font-[var(--font-display)] text-base font-bold tracking-wide text-slate-900 dark:text-white sm:block sm:text-[1.08rem]">
              {category.title}
            </h3>

            {/* Skill Badges — Clean wrap, zero overflow */}
            <div className="flex flex-wrap gap-2 sm:mt-4">
              {category.skills.map((skill) => {
                const mobileLabel =
                  skill === 'Machine Learning & Deep Learning (Foundational)'
                    ? 'ML & Deep Learning (Foundational)'
                    : skill;
                return (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="inline-flex max-w-full cursor-default items-center rounded-full border border-slate-300/80 bg-slate-100/90 px-3 py-1.5 text-xs font-medium leading-snug whitespace-nowrap text-slate-800 transition-colors hover:border-cyan-500/55 hover:bg-cyan-500/10 hover:text-cyan-800 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-cyan-400/55 dark:hover:bg-cyan-400/10 dark:hover:text-cyan-200 sm:px-3.5 sm:text-[13px]"
                  >
                    <span className="sm:hidden">{mobileLabel}</span>
                    <span className="hidden sm:inline">{skill}</span>
                  </motion.span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden py-16 transition-colors duration-300 dark:bg-[#0B0F19] sm:py-20 lg:py-24"
    >
      {/* Subtle Glowing Grid Background */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_90%_80%_at_50%_50%,#000_50%,transparent_100%)]"
      />

      {/* Ambient Cyan & Indigo Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-0 h-[380px] w-[380px] -translate-x-1/3 rounded-full bg-[#06B6D4]/12 blur-[120px] dark:bg-[#06B6D4]/14"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-8 h-[420px] w-[420px] translate-x-1/4 rounded-full bg-[#6366F1]/12 blur-[120px] dark:bg-[#6366F1]/16"
      />

      {/* Slow-Drifting Background Circular Orbital Rings & Floating Particles */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -10, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-28 right-8 hidden h-56 w-56 rounded-full border border-dashed border-cyan-500/20 lg:block"
      >
        <span className="absolute top-1/2 left-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-400/20" />
        <span className="absolute top-1/2 left-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 shadow-[0_0_25px_rgba(6,182,212,0.3)]" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-20 left-6 hidden h-44 w-44 rounded-full border border-dashed border-indigo-400/20 lg:block"
      >
        <span className="absolute -top-1 left-12 h-2 w-2 rounded-full bg-[#06B6D4]/70 shadow-[0_0_10px_#06B6D4]" />
        <span className="absolute right-4 bottom-8 h-1.5 w-1.5 rounded-full bg-[#6366F1]/70 shadow-[0_0_8px_#6366F1]" />
      </motion.div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center justify-between gap-5 text-center lg:flex-row lg:items-end lg:gap-6 lg:text-left"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white/85 px-4 py-1.5 font-[var(--font-mono)] text-xs font-medium tracking-wider text-slate-700 backdrop-blur-md dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-300">
              <span className="h-2 w-2 rounded-full bg-[#06B6D4] shadow-[0_0_8px_rgba(6,182,212,0.9)]" />
              <span>[ 02 // TECHNICAL STACK ]</span>
            </span>

            <h2 className="mt-5 font-[var(--font-display)] text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              Technical Skills &amp;{' '}
              <span className="bg-gradient-to-r from-[#06B6D4] to-[#6366F1] bg-clip-text text-transparent">
                Technologies
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300/85 lg:mx-0">
              Practical tools and frameworks applied in full-stack development, machine learning, and cybersecurity.
            </p>
          </div>

          {/* Right-Aligned Status Pill */}
          <div className="shrink-0 self-center lg:self-end">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white/85 px-4 py-1.5 font-[var(--font-mono)] text-xs font-medium text-slate-700 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-[#111827]/80 dark:text-slate-200">
              <span className="h-2 w-2 rounded-full bg-[#06B6D4] shadow-[0_0_8px_rgba(6,182,212,0.9)]" />
              <span className="sm:hidden">Updated 2026</span>
              <span className="hidden sm:inline">Tech Stack Updated &bull; 2026</span>
            </span>
          </div>
        </motion.div>

        {/* 2x2 Bento Grid (single column on mobile) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-8 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-2 md:gap-6"
        >
          {SKILL_CATEGORIES.map((category) => (
            <SkillBentoCard key={category.id} category={category} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
