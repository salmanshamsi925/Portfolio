import { motion } from 'framer-motion';
import { Code2, Cpu, ShieldCheck, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';

const iconMap = {
  code: Code2,
  cpu: Cpu,
  shield: ShieldCheck,
  wrench: Wrench,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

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

function SkillBentoCard({ category }: { category: SkillCategory }) {
  const Icon = iconMap[category.iconName];
  const isCyan = category.accent === 'cyan';

  return (
    <motion.div
      variants={cardVariants}
      className={`${category.colSpan} group relative rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800/90 dark:bg-[#111827]/90 ${
        isCyan
          ? 'hover:border-cyan-500/50 dark:hover:border-cyan-400/50 dark:hover:shadow-cyan-500/5'
          : 'hover:border-indigo-500/50 dark:hover:border-indigo-400/50 dark:hover:shadow-indigo-500/5'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
              isCyan
                ? 'border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/25 dark:text-cyan-300'
                : 'border-indigo-500/25 bg-indigo-500/10 text-indigo-700 dark:border-indigo-400/25 dark:text-indigo-300'
            }`}
          >
            <Icon className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-[var(--font-display)] text-lg font-semibold text-slate-900 dark:text-white">
              {category.title}
            </h3>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
              {category.subtitle}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2.5">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className={`inline-flex items-center rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
              isCyan
                ? 'border-slate-200 bg-slate-50 text-slate-800 group-hover:border-cyan-500/30 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:group-hover:border-cyan-400/30'
                : 'border-slate-200 bg-slate-50 text-slate-800 group-hover:border-indigo-500/30 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:group-hover:border-indigo-400/30'
            }`}
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
            Technical Capabilities
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Skills &amp; Engineering Stack
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Organized across full-stack engineering, applied AI/ML, defensive cybersecurity, and collaborative shipping workflows.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12"
        >
          {SKILL_CATEGORIES.map((category) => (
            <SkillBentoCard key={category.id} category={category} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
