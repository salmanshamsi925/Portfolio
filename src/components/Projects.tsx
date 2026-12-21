import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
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

function getBadgeStyles(type: ProjectItem['badgeType']) {
  if (type === 'flagship') {
    return 'border-cyan-500/35 bg-cyan-500/10 text-cyan-800 dark:border-cyan-400/35 dark:bg-cyan-400/10 dark:text-cyan-300';
  }
  if (type === 'award') {
    return 'border-indigo-500/35 bg-indigo-500/10 text-indigo-800 dark:border-indigo-400/35 dark:bg-indigo-400/10 dark:text-indigo-300';
  }
  return 'border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300';
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="projects"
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
            Selected Work
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Production-oriented AI platforms, award-winning multi-tenant SaaS architecture, and classroom tools engineered for real-world impact.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          {PROJECTS.map((project, index) => {
            const isFlagship = index === 0;
            const isExpanded = expandedId === project.id;

            return (
              <motion.article
                key={project.id}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.22 }}
                className={`group relative flex flex-col justify-between rounded-2xl border bg-white/95 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:shadow-xl dark:bg-[#111827]/95 sm:p-7 ${
                  isFlagship
                    ? 'border-cyan-500/35 hover:border-cyan-500/65 hover:shadow-cyan-500/10 dark:border-cyan-400/30 dark:hover:border-cyan-400/60 lg:col-span-2'
                    : 'border-slate-200/90 hover:border-indigo-500/50 hover:shadow-indigo-500/10 dark:border-slate-800/90 dark:hover:border-indigo-400/50'
                }`}
              >
                <div className={isFlagship ? 'grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8' : ''}>
                  <div className={isFlagship ? 'lg:col-span-7' : ''}>
                    {/* Badge Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${getBadgeStyles(
                          project.badgeType
                        )}`}
                      >
                        {project.badgeType === 'flagship' && <Sparkles className="h-3.5 w-3.5" />}
                        {project.badgeType === 'award' && <Award className="h-3.5 w-3.5" />}
                        {project.badgeType === 'impact' && <Layers className="h-3.5 w-3.5" />}
                        <span>{project.badge}</span>
                      </span>

                      <span className="font-[var(--font-mono)] text-xs text-slate-500 dark:text-slate-400">
                        {project.impactMetric}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="mt-4 font-[var(--font-display)] text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-cyan-700 dark:text-cyan-400">
                      {project.subtitle}
                    </p>

                    {/* Summary */}
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                      {project.summary}
                    </p>

                    {/* Tech Stack Badges */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-slate-100/90 px-2.5 py-1 font-[var(--font-mono)] text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Flagship Right Preview Panel */}
                  {isFlagship && (
                    <div className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50/90 p-5 dark:border-slate-800 dark:bg-[#0B0F19]/75 lg:col-span-5">
                      <div>
                        <p className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Key Capabilities
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {project.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {/* Expandable Details for Compact Cards */}
                {!isFlagship && (
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
                          {project.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6366F1]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}

                {/* Card Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                  {!isFlagship ? (
                    <button
                      type="button"
                      onClick={() => toggleExpand(project.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                    >
                      {isExpanded ? (
                        <>
                          <ChevronUp className="h-4 w-4" />
                          <span>Hide Highlights</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown className="h-4 w-4" />
                          <span>Quick Highlights</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <span className="font-[var(--font-mono)] text-xs text-slate-500 dark:text-slate-400">
                      Architecture &amp; System Breakdown
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-700 transition-all hover:border-cyan-500/60 hover:bg-cyan-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-cyan-400/30 dark:text-cyan-300 dark:hover:border-cyan-400/60"
                  >
                    <span>Inspect Details</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      {/* Project Deep-Dive Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#111827] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${getBadgeStyles(
                      selectedProject.badgeType
                    )}`}
                  >
                    {selectedProject.badge}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-3 font-[var(--font-display)] text-2xl font-bold text-slate-900 dark:text-white"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-cyan-700 dark:text-cyan-400">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {selectedProject.summary}
              </p>

              <div className="mt-6">
                <h4 className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Core Engineering Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0B0F19]/80">
                <h4 className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Architecture Overview
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {selectedProject.architectureNotes}
                </p>
              </div>

              <div className="mt-6">
                <h4 className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Technology Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-3 py-1.5 font-[var(--font-mono)] text-xs font-medium text-cyan-800 dark:border-cyan-400/25 dark:text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex justify-end border-t border-slate-200 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#6366F1] px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
