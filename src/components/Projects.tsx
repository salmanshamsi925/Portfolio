import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Image as ImageIcon, PlayCircle, Trophy, X } from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';

function ProjectFallbackPreview({ projectId }: { projectId: string }) {
  if (projectId === 'ecovision-ai') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B1224] via-[#0F1E3A] to-[#0B1120] p-4">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.22),transparent_65%)]"
        />
        <svg viewBox="0 0 320 180" className="relative h-full w-full" fill="none">
          <rect
            x="16"
            y="14"
            width="288"
            height="152"
            rx="10"
            fill="rgba(15,23,42,0.85)"
            stroke="rgba(6,182,212,0.3)"
          />
          <circle cx="160" cy="92" r="46" fill="rgba(6,182,212,0.12)" stroke="#06B6D4" strokeWidth="1.5" />
          <ellipse cx="160" cy="92" rx="46" ry="18" stroke="rgba(6,182,212,0.45)" strokeWidth="1" />
          <ellipse cx="160" cy="92" rx="20" ry="46" stroke="rgba(99,102,241,0.45)" strokeWidth="1" />
          <path d="M36 128 Q60 112 82 118 T118 96" stroke="#06B6D4" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M204 128 Q232 108 256 96 T288 72" stroke="#818CF8" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="160" cy="92" r="3" fill="#06B6D4" />
        </svg>
      </div>
    );
  }

  if (projectId === 'qr-restaurant-saas') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B1224] via-[#131C36] to-[#0B1120] p-4">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(99,102,241,0.22),transparent_65%)]"
        />
        <svg viewBox="0 0 320 180" className="relative h-full w-full" fill="none">
          <rect
            x="16"
            y="14"
            width="210"
            height="152"
            rx="10"
            fill="rgba(15,23,42,0.85)"
            stroke="rgba(99,102,241,0.35)"
          />
          <rect x="34" y="42" width="46" height="32" rx="6" fill="rgba(6,182,212,0.16)" stroke="#06B6D4" />
          <rect x="94" y="42" width="46" height="32" rx="6" fill="rgba(99,102,241,0.16)" stroke="#818CF8" />
          <rect x="154" y="42" width="46" height="32" rx="6" fill="rgba(6,182,212,0.16)" stroke="#06B6D4" />
          <rect x="34" y="92" width="166" height="54" rx="6" fill="rgba(30,41,59,0.75)" />
          <rect
            x="236"
            y="36"
            width="64"
            height="126"
            rx="12"
            fill="rgba(15,23,42,0.95)"
            stroke="#06B6D4"
            strokeWidth="1.5"
          />
          <rect x="248" y="58" width="40" height="40" rx="6" fill="rgba(6,182,212,0.18)" />
          <rect x="248" y="112" width="40" height="10" rx="4" fill="#6366F1" />
          <rect x="248" y="130" width="40" height="14" rx="5" fill="#06B6D4" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B1224] via-[#121D38] to-[#0B1120] p-4">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_35%_50%,rgba(6,182,212,0.2),transparent_65%)]"
      />
      <svg viewBox="0 0 320 180" className="relative h-full w-full" fill="none">
        <rect
          x="16"
          y="14"
          width="288"
          height="152"
          rx="10"
          fill="rgba(15,23,42,0.85)"
          stroke="rgba(6,182,212,0.3)"
        />
        <line x1="36" y1="126" x2="178" y2="126" stroke="rgba(148,163,184,0.35)" strokeWidth="1.2" />
        <line x1="106" y1="36" x2="106" y2="148" stroke="rgba(148,163,184,0.35)" strokeWidth="1.2" />
        <path
          d="M46 42 Q106 168 168 42"
          stroke="#06B6D4"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <rect
          x="194"
          y="36"
          width="94"
          height="108"
          rx="8"
          fill="rgba(30,41,59,0.75)"
          stroke="rgba(99,102,241,0.35)"
        />
        <rect x="206" y="52" width="70" height="10" rx="4" fill="rgba(6,182,212,0.35)" />
        <rect x="206" y="72" width="54" height="8" rx="4" fill="rgba(148,163,184,0.3)" />
        <rect x="206" y="88" width="64" height="8" rx="4" fill="rgba(148,163,184,0.25)" />
        <rect x="206" y="114" width="70" height="18" rx="6" fill="rgba(99,102,241,0.65)" />
      </svg>
    </div>
  );
}

function isDirectVideoUrl(url: string) {
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);
}

function normalizeEmbedUrl(url: string): string {
  const youtubeWatchMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/i);
  if (youtubeWatchMatch) {
    return `https://www.youtube.com/embed/${youtubeWatchMatch[1]}`;
  }
  const loomShareMatch = url.match(/loom\.com\/share\/([\w-]+)/i);
  if (loomShareMatch) {
    return `https://www.loom.com/embed/${loomShareMatch[1]}`;
  }
  return url;
}

function ProjectPreviewMedia({
  project,
  className = '',
  hoverZoom = false,
}: {
  project: ProjectItem;
  className?: string;
  hoverZoom?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return <ProjectFallbackPreview projectId={project.id} />;
  }

  return (
    <img
      src={project.imageUrl}
      alt={`${project.title} preview mockup`}
      loading="lazy"
      onError={() => setImgFailed(true)}
      className={`h-full w-full object-cover object-center ${
        hoverZoom
          ? 'transition-transform duration-[400ms] ease-out group-hover:scale-[1.06]'
          : ''
      } ${className}`}
    />
  );
}

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}) {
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

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20, scale: 0.96 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.48,
        delay: Math.min(index * 0.09, 0.27),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative flex h-full flex-col rounded-2xl p-[1px] ${
        project.awardRibbon ? 'mt-4 md:mt-0' : ''
      }`}
    >
      {/* Floating Top Glowing Award Ribbon (QR Restaurant SaaS) */}
      {project.awardRibbon && (
        <div className="pointer-events-none absolute -top-4 left-1/2 z-20 -translate-x-1/2">
          <motion.span
            animate={{
              boxShadow: [
                '0 0 14px rgba(245,158,11,0.35), 0 0 28px rgba(6,182,212,0.2)',
                '0 0 22px rgba(245,158,11,0.6), 0 0 38px rgba(6,182,212,0.35)',
                '0 0 14px rgba(245,158,11,0.35), 0 0 28px rgba(6,182,212,0.2)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-amber-300/60 bg-gradient-to-r from-[#0F2942] via-[#133857] to-[#23325E] px-3.5 py-1 text-[10px] font-bold tracking-wider text-amber-300 backdrop-blur-md sm:text-[11px]"
          >
            <Trophy className="h-3.5 w-3.5 text-amber-300" />
            <span>{project.awardRibbon}</span>
          </motion.span>
        </div>
      )}

      {/* Animated Mouse-Tracking Cyan-to-Indigo Border Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: spotlight.active
            ? `radial-gradient(380px circle at ${spotlight.x}px ${spotlight.y}px, rgba(6,182,212,0.85), rgba(99,102,241,0.65) 45%, transparent 78%)`
            : undefined,
        }}
      />

      {/* Base Subtle 1px Gradient Border */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-2xl ${
          project.awardRibbon
            ? 'bg-gradient-to-b from-cyan-400/55 via-indigo-400/35 to-indigo-500/45'
            : 'bg-gradient-to-b from-cyan-400/35 via-slate-300/30 to-indigo-500/35 dark:from-cyan-400/40 dark:via-white/10 dark:to-indigo-500/40'
        }`}
      />

      {/* Frosted Dark Glass Card Surface */}
      <div className="relative flex h-full flex-col rounded-[calc(1rem-1px)] bg-white/90 p-5 shadow-sm backdrop-blur-xl transition-colors duration-300 dark:bg-[#111827]/70 sm:p-6">
        {/* 16:9 Project Mockup Container */}
        <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-slate-200/80 bg-[#0B1224] dark:border-white/10">
          <ProjectPreviewMedia project={project} hoverZoom />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10"
          />
        </div>

        {/* Category Label */}
        <p className="mt-5 font-[var(--font-mono)] text-[10px] font-semibold tracking-wider text-cyan-700 dark:text-cyan-300/85 sm:text-[11px]">
          {project.categoryLabel}
        </p>

        {/* Title */}
        <h3 className="mt-1.5 font-[var(--font-display)] text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-[1.2rem]">
          {project.title}
        </h3>

        {/* Tech Stack Pills */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-slate-300/80 bg-slate-100/90 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Concise Description */}
        <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300/85">
          {project.summary}
        </p>

        {/* Action Row — Strictly Uniform Bottom Alignment */}
        <div className="mt-auto pt-5">
          <div className="grid grid-cols-2 items-center gap-3 border-t border-slate-200/80 pt-4 dark:border-white/10">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="group/btn inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-[#6366F1] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(6,182,212,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(6,182,212,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:px-4 sm:text-sm"
            >
              <span>{project.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
            </button>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-300/80 bg-slate-100/80 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-white sm:px-4 sm:text-sm"
            >
              <GitHubIcon className="h-4 w-4 shrink-0" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<'All Projects' | ProjectCategory>(
    'All Projects'
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalMediaTab, setModalMediaTab] = useState<'preview' | 'video'>('preview');

  const handleOpenProject = (project: ProjectItem) => {
    setModalMediaTab('preview');
    setSelectedProject(project);
  };

  const filteredProjects =
    activeFilter === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterCategory === activeFilter);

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

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-y border-slate-200/80 py-16 transition-colors duration-300 dark:border-white/5 dark:bg-[#0B0F19] sm:py-20 lg:py-24"
    >
      {/* Subtle Glowing Grid Background */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_90%_80%_at_50%_50%,#000_50%,transparent_100%)]"
      />

      {/* Soft Ambient Cyan & Indigo Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/4 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-[#06B6D4]/12 blur-[120px] dark:bg-[#06B6D4]/14"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[420px] w-[420px] translate-x-1/4 rounded-full bg-[#6366F1]/12 blur-[120px] dark:bg-[#6366F1]/16"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Section Header & Interactive Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:items-end lg:text-left"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white/85 px-4 py-1.5 font-[var(--font-mono)] text-xs font-medium tracking-wider text-slate-700 backdrop-blur-md dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-300">
              <span className="h-2 w-2 rounded-full bg-[#06B6D4] shadow-[0_0_8px_rgba(6,182,212,0.9)]" />
              <span>[ 03 // PORTFOLIO PROJECTS ]</span>
            </span>

            <h2 className="mt-5 font-[var(--font-display)] text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              Featured Engineering{' '}
              <span className="bg-gradient-to-r from-[#06B6D4] to-[#6366F1] bg-clip-text text-transparent">
                Projects
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300/85 lg:mx-0">
              Production-ready web applications, AI models, and multi-tenant SaaS solutions developed during my BS AI journey.
            </p>
          </div>

          {/* Right-Aligned Interactive Filter Pills (centered single row on mobile) */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mx-auto flex flex-nowrap items-center justify-center gap-2 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:shrink-0 lg:gap-1 lg:rounded-xl lg:border lg:border-slate-300/80 lg:bg-white/80 lg:p-1 lg:backdrop-blur-md lg:dark:border-white/15 lg:dark:bg-[#111827]/75"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              const mobileLabel =
                filter === 'All Projects'
                  ? 'All'
                  : filter === 'Artificial Intelligence'
                  ? 'AI'
                  : filter === 'Full-Stack SaaS'
                  ? 'SaaS'
                  : filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative min-h-[38px] shrink-0 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 lg:rounded-lg lg:border-transparent lg:px-3 lg:text-[13px] ${
                    isActive
                      ? 'border-cyan-500/40 text-cyan-800 dark:border-cyan-400/40 dark:text-white'
                      : 'border-slate-300/80 bg-white/80 text-slate-600 hover:text-slate-900 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white lg:bg-transparent lg:dark:bg-transparent'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-cyan-500/15 lg:rounded-lg lg:border lg:border-cyan-500/35 lg:dark:border-white/15 lg:dark:bg-white/15"
                    />
                  )}
                  <span className="whitespace-nowrap sm:hidden">{mobileLabel}</span>
                  <span className="hidden whitespace-nowrap sm:inline">{filter}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 3-Column Responsive Grid (generous gap-12 on mobile for award ribbon breathing room) */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-7 lg:mt-12 lg:grid-cols-3 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={handleOpenProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Sleek Glassmorphism Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200/80 bg-white/95 p-6 shadow-2xl backdrop-blur-xl dark:border-white/15 dark:bg-[#111827]/95 sm:p-7"
            >
              {/* Optional Preview / Watch Demo Video Tab Switcher (only shown if demoVideoUrl is set) */}
              {selectedProject.demoVideoUrl && (
                <div className="mb-3 flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-white/10 dark:bg-[#0B0F19]/80">
                  <button
                    type="button"
                    onClick={() => setModalMediaTab('preview')}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                      modalMediaTab === 'preview'
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-white/15 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span>Preview</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalMediaTab('video')}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                      modalMediaTab === 'video'
                        ? 'bg-gradient-to-r from-[#06B6D4] to-[#0891B2] text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    <PlayCircle className="h-3.5 w-3.5" />
                    <span>Watch Demo Video</span>
                  </button>
                </div>
              )}

              {/* Modal Top Preview or Embedded Demo Video */}
              <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-slate-200/80 bg-[#0B1224] dark:border-white/10">
                {selectedProject.demoVideoUrl && modalMediaTab === 'video' ? (
                  isDirectVideoUrl(selectedProject.demoVideoUrl) ? (
                    <video
                      src={selectedProject.demoVideoUrl}
                      controls
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <iframe
                      src={normalizeEmbedUrl(selectedProject.demoVideoUrl)}
                      title={`${selectedProject.title} demo video`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  )
                ) : (
                  <ProjectPreviewMedia project={selectedProject} />
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-slate-950/70 text-white backdrop-blur-md transition-colors hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-[var(--font-mono)] text-[11px] font-semibold tracking-wider text-cyan-700 dark:text-cyan-300">
                    {selectedProject.categoryLabel}
                  </span>
                  {selectedProject.awardRibbon && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-600 dark:text-amber-300">
                      <Trophy className="h-3 w-3" />
                      <span>{selectedProject.awardRibbon}</span>
                    </span>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-2 font-[var(--font-display)] text-2xl font-bold text-slate-900 dark:text-white"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  {selectedProject.summary}
                </p>
              </div>

              <div className="mt-6">
                <h4 className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Architecture &amp; Engineering Highlights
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

              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-[#0B0F19]/80">
                <h4 className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  System Overview
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {selectedProject.architectureNotes}
                </p>
              </div>

              <div className="mt-5">
                <h4 className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Tech Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 font-[var(--font-mono)] text-xs font-medium text-cyan-800 dark:border-cyan-400/30 dark:text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-white/10">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-cyan-500/50 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-cyan-400/50"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub Repo</span>
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#6366F1] px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
