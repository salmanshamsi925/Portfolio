import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Calendar, Globe, Users } from 'lucide-react';
import { EXPERIENCES, type ExperienceItem } from '../data/portfolioData';

const iconMap = {
  calendar: Calendar,
  globe: Globe,
  users: Users,
};

function TimelineCard({
  exp,
  index,
}: {
  exp: ExperienceItem;
  index: number;
}) {
  const isLeft = index % 2 === 0;
  const isCyan = exp.accent === 'cyan';
  const Icon = iconMap[exp.iconName];

  return (
    <div className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12">
      {/* Glowing Timeline Node — Centered on line (Left on mobile, Center on desktop) */}
      <div className="absolute top-6 left-5 z-20 -translate-x-1/2 md:top-1/2 md:left-1/2 md:-translate-y-1/2">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex h-11 w-11 items-center justify-center md:h-14 md:w-14"
        >
          {/* Soft Outer Pulsing Halo */}
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.28, 1], opacity: [0.45, 0.15, 0.45] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 }}
            className={`absolute inset-0 rounded-full blur-md ${
              isCyan ? 'bg-[#06B6D4]/60' : 'bg-[#6366F1]/60'
            }`}
          />

          {/* Circular Frosted Node */}
          <div
            className={`relative flex h-full w-full items-center justify-center rounded-full border-2 shadow-xl backdrop-blur-md ${
              isCyan
                ? 'border-cyan-300/70 bg-gradient-to-br from-[#06B6D4] to-[#0891B2] text-white shadow-[0_0_24px_rgba(6,182,212,0.5)]'
                : 'border-indigo-300/70 bg-gradient-to-br from-[#6366F1] to-[#4F46E5] text-white shadow-[0_0_24px_rgba(99,102,241,0.5)]'
            }`}
          >
            <Icon className="h-5 w-5 md:h-6 md:w-6" />
          </div>
        </motion.div>
      </div>

      {/* Alternating Card Column Placement */}
      <div
        className={`pl-14 md:pl-0 ${
          isLeft ? 'md:col-start-1 md:pr-4' : 'md:col-start-2 md:pl-4'
        }`}
      >
        <motion.article
          initial={{ opacity: 0, x: isLeft ? -32 : 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4 }}
          className="group relative rounded-2xl p-[1px]"
        >
          {/* Hover Cyan-to-Indigo Gradient Border Highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-[#06B6D4]/75 via-[#3B82F6]/45 to-[#6366F1]/75 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          {/* Base Subtle 1px Border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-slate-300/80 via-slate-200/60 to-slate-300/80 dark:from-white/15 dark:via-white/8 dark:to-white/10"
          />

          {/* Frosted Dark Glass Card Surface */}
          <div className="relative rounded-[calc(1rem-1px)] bg-white/90 p-5 shadow-sm backdrop-blur-xl transition-colors duration-300 dark:bg-[#111827]/70 sm:p-7">
            {/* Top Row: Date Pill + Certified Badge */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300/80 bg-slate-100/90 px-3 py-1 font-[var(--font-mono)] text-xs font-medium text-slate-700 dark:border-white/12 dark:bg-white/[0.06] dark:text-slate-200">
                <Calendar className="h-3.5 w-3.5 text-[#06B6D4]" />
                <span>{exp.period}</span>
              </span>

              {exp.certified && (
                <span className="inline-flex items-center gap-1 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-800 dark:border-cyan-400/35 dark:bg-cyan-400/10 dark:text-cyan-300">
                  <Award className="h-3.5 w-3.5" />
                  <span>Certified</span>
                </span>
              )}
            </div>

            {/* Role Title & Organization */}
            <h3 className="mt-4 font-[var(--font-display)] text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
              {exp.role}
            </h3>
            <p className="mt-0.5 text-sm font-medium text-slate-600 dark:text-slate-300/90">
              {exp.organization}
            </p>

            {/* Skill / Tag Pills */}
            <div className="mt-3.5 flex flex-wrap gap-2">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-300/80 bg-slate-100/80 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-white/12 dark:bg-white/[0.05] dark:text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Bullet Highlights */}
            <ul className="mt-4 space-y-2.5">
              {exp.highlights.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90"
                >
                  <span
                    aria-hidden="true"
                    className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                      isCyan ? 'bg-[#06B6D4]' : 'bg-[#818CF8]'
                    }`}
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {/* Footer Tag */}
            <div className="mt-5">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100/90 px-3 py-1 text-[11px] font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                {exp.footerTag}
              </span>
            </div>
          </div>
        </motion.article>
      </div>
    </div>
  );
}

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative overflow-hidden py-16 transition-colors duration-300 dark:bg-[#0B0F19] sm:py-20 lg:py-24"
    >
      {/* Subtle Glowing Grid Background */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_90%_80%_at_50%_50%,#000_50%,transparent_100%)]"
      />

      {/* Ambient Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 h-[420px] w-[420px] translate-x-1/4 rounded-full bg-[#06B6D4]/12 blur-[120px] dark:bg-[#06B6D4]/14"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-0 h-[420px] w-[420px] -translate-x-1/4 rounded-full bg-[#6366F1]/12 blur-[120px] dark:bg-[#6366F1]/16"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white/85 px-4 py-1.5 font-[var(--font-mono)] text-xs font-medium tracking-wider text-slate-700 backdrop-blur-md dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-300">
            <span className="h-2 w-2 rounded-full bg-[#06B6D4] shadow-[0_0_8px_rgba(6,182,212,0.9)]" />
            <span>04 // PROFESSIONAL EXPERIENCE</span>
          </span>

          <h2 className="mt-5 font-[var(--font-display)] text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            Experience &amp;{' '}
            <span className="bg-gradient-to-r from-[#06B6D4] to-[#6366F1] bg-clip-text text-transparent">
              Leadership
            </span>
          </h2>

          <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300/85">
            Internships, community outreach, and university leadership roles driving technical and social impact.
          </p>
        </motion.div>

        {/* Alternating Vertical Timeline Container */}
        <div ref={timelineRef} className="relative mt-14">
          {/* Base Static Faint Rail */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 w-[2px] -translate-x-1/2 bg-slate-200 dark:bg-white/10 md:left-1/2"
          />

          {/* Scroll-Drawing Glowing Gradient Line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute top-0 bottom-0 left-5 w-[2px] -translate-x-1/2 origin-top bg-gradient-to-b from-[#06B6D4] via-[#6366F1] to-transparent shadow-[0_0_12px_rgba(6,182,212,0.65)] md:left-1/2"
          />

          <div className="space-y-10 md:space-y-12">
            {EXPERIENCES.map((exp, index) => (
              <TimelineCard key={exp.id} exp={exp} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
