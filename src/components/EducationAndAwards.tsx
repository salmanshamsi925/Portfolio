import { motion } from 'framer-motion';
import { Award, BadgeCheck, GraduationCap, Languages, Trophy } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  LANGUAGES,
} from '../data/portfolioData';

const cardVariants = {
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

export function EducationAndAwards() {
  return (
    <section
      id="achievements"
      className="border-y border-slate-200/80 bg-slate-100/50 py-16 transition-colors duration-300 dark:border-slate-800/70 dark:bg-[#0D1322]/60 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
            Credentials &amp; Honors
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Education, Certifications &amp; Achievements
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Academic foundation in Artificial Intelligence complemented by technical certifications, national competition honors, and multilingual fluency.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Column: Education + Certifications */}
          <div className="space-y-6">
            {/* Education Card */}
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-sm backdrop-blur-md transition-colors hover:border-cyan-500/40 dark:border-slate-800/90 dark:bg-[#111827]/95 dark:hover:border-cyan-400/40"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/25 dark:text-cyan-300">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Education
                    </p>
                    <h3 className="font-[var(--font-display)] text-xl font-bold text-slate-900 dark:text-white">
                      {EDUCATION.degree}
                    </h3>
                  </div>
                </div>

                <span className="shrink-0 rounded-xl border border-cyan-500/35 bg-gradient-to-r from-[#06B6D4]/15 to-[#6366F1]/15 px-3.5 py-1.5 font-[var(--font-mono)] text-sm font-bold text-cyan-800 dark:border-cyan-400/35 dark:text-cyan-300">
                  CGPA {EDUCATION.cgpa}
                </span>
              </div>

              <p className="mt-4 text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-200 sm:text-base">
                {EDUCATION.institution}
              </p>

              <p className="mt-2 font-[var(--font-mono)] text-xs font-medium text-indigo-700 dark:text-indigo-300">
                {EDUCATION.status}
              </p>
            </motion.div>

            {/* Certifications & Diplomas Card */}
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-sm backdrop-blur-md transition-colors hover:border-indigo-500/40 dark:border-slate-800/90 dark:bg-[#111827]/95 dark:hover:border-indigo-400/40"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-700 dark:border-indigo-400/25 dark:text-indigo-300">
                  <BadgeCheck className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Technical Training
                  </p>
                  <h3 className="font-[var(--font-display)] text-xl font-bold text-slate-900 dark:text-white">
                    Certifications &amp; Diplomas
                  </h3>
                </div>
              </div>

              <ul className="mt-5 divide-y divide-slate-200/80 dark:divide-slate-800">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.id}
                    className="flex flex-col justify-between gap-2 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 sm:text-base">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
                        {cert.issuer}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 self-start rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-[var(--font-mono)] text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 sm:self-center">
                      {cert.duration}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Right Column: Achievements + Languages */}
          <div className="space-y-6">
            {/* Achievements Spotlight Card */}
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-sm backdrop-blur-md transition-colors hover:border-cyan-500/40 dark:border-slate-800/90 dark:bg-[#111827]/95 dark:hover:border-cyan-400/40"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/25 dark:text-cyan-300">
                  <Trophy className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Competitive Recognition
                  </p>
                  <h3 className="font-[var(--font-display)] text-xl font-bold text-slate-900 dark:text-white">
                    Achievements
                  </h3>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {ACHIEVEMENTS.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-[#0B0F19]/70"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-[var(--font-mono)] text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                        <Award className="h-3.5 w-3.5" />
                        <span>{item.date}</span>
                      </span>
                    </div>
                    <h4 className="mt-1.5 text-sm font-bold leading-snug text-slate-900 dark:text-white sm:text-base">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-indigo-700 dark:text-indigo-300 sm:text-sm">
                      {item.organization}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Languages Card */}
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-sm backdrop-blur-md transition-colors hover:border-indigo-500/40 dark:border-slate-800/90 dark:bg-[#111827]/95 dark:hover:border-indigo-400/40"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-700 dark:border-indigo-400/25 dark:text-indigo-300">
                  <Languages className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Communication
                  </p>
                  <h3 className="font-[var(--font-display)] text-xl font-bold text-slate-900 dark:text-white">
                    Languages
                  </h3>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/90 px-3.5 py-3 dark:border-slate-800 dark:bg-[#0B0F19]/70"
                  >
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {lang.name}
                    </span>
                    <span className="rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2 py-0.5 font-[var(--font-mono)] text-[11px] font-medium text-cyan-800 dark:border-cyan-400/25 dark:text-cyan-300">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
