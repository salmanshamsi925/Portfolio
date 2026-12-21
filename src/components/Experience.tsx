import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Users } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
            Track Record
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Experience &amp; Leadership
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Certified internships and student leadership demonstrating communication discipline, teamwork, and operational accountability.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="relative mt-12 pl-7 sm:pl-10"
        >
          {/* Vertical Gradient Timeline Rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-4 left-[11px] w-[2px] bg-gradient-to-b from-[#06B6D4] via-[#6366F1] to-slate-200 dark:to-slate-800 sm:left-[15px]"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, index) => {
              const isLeadership = exp.type.toLowerCase().includes('leadership');
              const Icon = isLeadership ? Users : Briefcase;

              return (
                <motion.div key={exp.id} variants={itemVariants} className="relative">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-7 flex h-6 w-6 items-center justify-center rounded-full border-2 bg-white shadow-sm dark:bg-[#0B0F19] sm:-left-10 sm:h-8 sm:w-8 ${
                      index === 0
                        ? 'border-[#06B6D4] text-[#06B6D4] shadow-cyan-500/20'
                        : 'border-[#6366F1] text-[#6366F1] shadow-indigo-500/20'
                    }`}
                  >
                    <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  </span>

                  {/* Timeline Content Card */}
                  <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-cyan-500/40 hover:shadow-md dark:border-slate-800/90 dark:bg-[#111827]/90 dark:hover:border-cyan-400/40">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-[var(--font-mono)] text-[11px] font-semibold ${
                              isLeadership
                                ? 'border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:border-indigo-400/30 dark:text-indigo-300'
                                : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/30 dark:text-cyan-300'
                            }`}
                          >
                            {exp.type}
                          </span>
                        </div>
                        <h3 className="mt-2.5 font-[var(--font-display)] text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                          {exp.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-semibold text-cyan-700 dark:text-cyan-400 sm:text-base">
                          {exp.organization}
                        </p>
                      </div>

                      <div className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-[var(--font-mono)] text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-300">
                        <Calendar className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                      {exp.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                      {exp.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
