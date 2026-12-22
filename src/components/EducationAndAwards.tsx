import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Camera,
  ChevronLeft,
  ChevronRight,
  FileBadge2,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EVENT_HIGHLIGHTS,
  HONORS_CARDS,
  type EventPhotoItem,
  type HonorCardItem,
} from '../data/portfolioData';

function HonorIcon({ iconName }: { iconName: HonorCardItem['iconName'] }) {
  if (iconName === 'shield') {
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="honor-shield-grad" x1="12" y1="8" x2="52" y2="56">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#818CF8" />
          </linearGradient>
        </defs>
        <g stroke="url(#honor-shield-grad)" strokeWidth="1.8" strokeLinecap="round" opacity="0.7">
          <path d="M18 24 H10 M18 32 H8 M18 40 H12" />
          <path d="M46 24 H54 M46 32 H56 M46 40 H52" />
          <circle cx="8" cy="24" r="1.8" fill="#06B6D4" />
          <circle cx="6" cy="32" r="1.8" fill="#06B6D4" />
          <circle cx="56" cy="24" r="1.8" fill="#818CF8" />
          <circle cx="58" cy="32" r="1.8" fill="#818CF8" />
        </g>
        <path
          d="M32 10 L48 16.5 V31 C48 42 40.5 50 32 54 C23.5 50 16 42 16 31 V16.5 L32 10 Z"
          stroke="url(#honor-shield-grad)"
          strokeWidth="2.5"
          fill="rgba(6,182,212,0.12)"
        />
        <circle cx="32" cy="28" r="4" stroke="#E0F2FE" strokeWidth="2" />
        <path d="M32 32 V39" stroke="#E0F2FE" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (iconName === 'trophy') {
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="honor-trophy-grad" x1="16" y1="10" x2="48" y2="54">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="55%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
        </defs>
        <path
          d="M20 14 H44 V26 C44 34 38.5 39 32 39 C25.5 39 20 34 20 26 V14 Z"
          fill="url(#honor-trophy-grad)"
          fillOpacity="0.92"
        />
        <path
          d="M20 18 H13 C13 26 16 30 21 30 M44 18 H51 C51 26 48 30 43 30"
          stroke="#FBBF24"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <rect x="29" y="39" width="6" height="8" rx="1.5" fill="#D97706" />
        <rect x="21" y="47" width="22" height="6" rx="2" fill="url(#honor-trophy-grad)" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="honor-crest-grad" x1="10" y1="10" x2="54" y2="54">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#818CF8" />
        </linearGradient>
      </defs>
      {/* Laurel leaves */}
      <path
        d="M22 48 C13 42 12 24 22 14 M42 48 C51 42 52 24 42 14"
        stroke="url(#honor-crest-grad)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M15 32 H19 M16 24 H20 M17 40 H21 M49 32 H45 M48 24 H44 M47 40 H43"
        stroke="url(#honor-crest-grad)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M32 16 L43 21 V32 C43 39 38 44 32 47 C26 44 21 39 21 32 V21 L32 16 Z"
        stroke="url(#honor-crest-grad)"
        strokeWidth="2.2"
        fill="rgba(99,102,241,0.12)"
      />
      <circle cx="32" cy="30" r="5" stroke="#38BDF8" strokeWidth="1.8" />
      <circle cx="32" cy="30" r="1.8" fill="#06B6D4" />
    </svg>
  );
}

function EventPhotoCard({
  item,
  onClick,
}: {
  item: EventPhotoItem;
  onClick: () => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="group relative aspect-[16/10] min-w-[245px] max-w-[280px] shrink-0 snap-start overflow-hidden rounded-xl border border-slate-300/80 bg-[#0B1224] text-left shadow-sm transition-colors hover:border-cyan-400/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-white/15"
    >
      {!imgFailed ? (
        <img
          src={item.imageUrl}
          alt={`${item.caption} — ${item.location}`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="relative flex h-full w-full items-start justify-start bg-gradient-to-br from-[#0B1224] via-[#102038] to-[#0D1628] p-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(6,182,212,0.22),transparent_65%),radial-gradient(circle_at_80%_20%,rgba(99,102,241,0.18),transparent_60%)]"
          />
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-slate-200 backdrop-blur-sm">
            <Camera className="h-4 w-4" />
          </span>
        </div>
      )}

      {/* Single Clean Title at the Bottom (Zero Duplicate Text) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent px-4 pt-8 pb-3">
        <p className="truncate text-sm font-semibold text-white">
          {item.caption}
        </p>
      </div>
    </motion.button>
  );
}

export function EducationAndAwards() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [activeHonorModal, setActiveHonorModal] = useState<HonorCardItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activePhoto =
    lightboxIndex !== null ? EVENT_HIGHLIGHTS[lightboxIndex] : null;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveHonorModal(null);
        setLightboxIndex(null);
      }
      if (lightboxIndex !== null && event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % EVENT_HIGHLIGHTS.length
        );
      }
      if (lightboxIndex !== null && event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + EVENT_HIGHLIGHTS.length) % EVENT_HIGHLIGHTS.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const scrollGallery = (direction: 'left' | 'right') => {
    const el = galleryRef.current;
    if (!el) return;
    const distance = direction === 'left' ? -280 : 280;
    el.scrollBy({ left: distance, behavior: 'smooth' });
  };

  const handleHonorAction = (honor: HonorCardItem) => {
    if (honor.actionType === 'project') {
      const projectsSection = document.getElementById('projects');
      if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    setActiveHonorModal(honor);
  };

  return (
    <section
      id="achievements"
      className="relative overflow-hidden border-y border-slate-200/80 py-16 transition-colors duration-300 dark:border-white/5 dark:bg-[#0B0F19] sm:py-20 lg:py-24"
    >
      {/* Subtle Glowing Grid Background */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_90%_80%_at_50%_50%,#000_50%,transparent_100%)]"
      />

      {/* Ambient Cyan & Indigo Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-0 h-[400px] w-[400px] -translate-x-1/3 rounded-full bg-[#06B6D4]/12 blur-[120px] dark:bg-[#06B6D4]/14"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-10 h-[420px] w-[420px] translate-x-1/4 rounded-full bg-[#6366F1]/12 blur-[120px] dark:bg-[#6366F1]/16"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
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
              <span>[ 05 // HONORS &amp; RECOGNITION ]</span>
            </span>

            <h2 className="mt-5 font-[var(--font-display)] text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              Achievements &amp;{' '}
              <span className="bg-gradient-to-r from-[#06B6D4] to-[#6366F1] bg-clip-text text-transparent">
                Event Highlights
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300/85 lg:mx-0">
              Recognitions, competition wins, technical certifications, and on-field experience in AI and cybersecurity.
            </p>
          </div>

          <div className="shrink-0 self-center lg:self-end">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white/85 px-4 py-1.5 font-[var(--font-mono)] text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-[#111827]/80 dark:text-slate-200">
              <span>Awards: 3 &bull; Events: 4+</span>
            </span>
          </div>
        </motion.div>

        {/* Top Row: 3 Elevated Honors Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-3 md:gap-6">
          {HONORS_CARDS.map((honor, index) => (
            <motion.article
              key={honor.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.48,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -5 }}
              className="group relative flex h-full flex-col rounded-2xl p-[1px]"
            >
              {/* Hover Glow Border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-[#06B6D4]/80 via-[#3B82F6]/45 to-[#6366F1]/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              {/* Base Subtle Gradient Border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/35 via-slate-300/30 to-indigo-500/35 dark:from-cyan-400/40 dark:via-white/10 dark:to-indigo-500/35"
              />

              <div className="relative flex h-full flex-col rounded-[calc(1rem-1px)] bg-white/90 p-5 shadow-sm backdrop-blur-xl transition-colors duration-300 dark:bg-[#111827]/75 sm:p-6">
                {/* Glowing Icon */}
                <div className="flex h-16 w-16 items-center justify-center">
                  <HonorIcon iconName={honor.iconName} />
                </div>

                {/* Category Pill */}
                <span className="mt-4 inline-flex w-fit items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-[var(--font-mono)] text-[10px] font-semibold tracking-wider text-cyan-800 dark:border-cyan-400/35 dark:bg-cyan-400/10 dark:text-cyan-300">
                  {honor.category}
                </span>

                {/* Title & Subtitle */}
                <h3 className="mt-3 font-[var(--font-display)] text-lg font-bold leading-snug text-slate-900 dark:text-white">
                  {honor.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {honor.subtitle}
                </p>

                {/* Skill / Recognition Badges */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {honor.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-slate-300/80 bg-slate-100/90 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                {honor.note && (
                  <p className="mt-3.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300/80">
                    {honor.note}
                  </p>
                )}

                {/* Bottom Action Link */}
                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={() => handleHonorAction(honor)}
                    className="group/btn inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-700 transition-colors hover:text-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:text-cyan-300 dark:hover:text-cyan-200"
                  >
                    <span>{honor.actionLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Middle Row: Event Highlights & Tech Expos Gallery Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          <div className="mb-3.5 flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-[var(--font-mono)] text-xs font-semibold tracking-wider text-slate-700 dark:text-slate-300">
              EVENT HIGHLIGHTS &amp; TECH EXPOS
            </h3>
            <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.9)]" />
              <span>Live Event Moments</span>
            </span>
          </div>

          <div className="sm:relative sm:rounded-2xl sm:border sm:border-slate-300/80 sm:bg-white/75 sm:p-4 sm:backdrop-blur-xl sm:dark:border-cyan-400/20 sm:dark:bg-[#111827]/70">
            <div className="flex items-center gap-3">
              {/* Left Scroll Arrow (desktop/tablet) */}
              <button
                type="button"
                onClick={() => scrollGallery('left')}
                aria-label="Scroll event gallery left"
                className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-colors hover:border-cyan-400/60 hover:text-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 sm:flex"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              {/* Touch-Scrollable Photo Strip */}
              <div
                ref={galleryRef}
                className="-mx-4 flex flex-1 snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0 sm:pb-1"
              >
                {EVENT_HIGHLIGHTS.map((item, idx) => (
                  <EventPhotoCard
                    key={item.id}
                    item={item}
                    onClick={() => setLightboxIndex(idx)}
                  />
                ))}
              </div>

              {/* Right Scroll Arrow (desktop/tablet) */}
              <button
                type="button"
                onClick={() => scrollGallery('right')}
                aria-label="Scroll event gallery right"
                className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-colors hover:border-cyan-400/60 hover:text-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 sm:flex"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Compact Bottom Row: Certifications & Diplomas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          <h3 className="mb-3 font-[var(--font-mono)] text-xs font-semibold tracking-wider text-slate-600 dark:text-slate-300">
            PROFESSIONAL CERTIFICATIONS &amp; DIPLOMAS
          </h3>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="flex items-center gap-3.5 rounded-xl border border-slate-300/80 bg-white/85 px-4 py-3.5 shadow-sm backdrop-blur-md transition-colors hover:border-cyan-500/40 dark:border-white/12 dark:bg-[#111827]/70 dark:hover:border-cyan-400/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/25 dark:text-cyan-300">
                  <FileBadge2 className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-snug text-slate-900 dark:text-white">
                    {cert.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                    {cert.issuer} ({cert.duration})
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Honor Certificate / Transcript Preview Modal */}
      <AnimatePresence>
        {activeHonorModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveHonorModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="honor-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#111827]"
            >
              <button
                type="button"
                onClick={() => setActiveHonorModal(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-600 hover:text-slate-900 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-3 pr-10">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-[var(--font-mono)] text-[10px] font-semibold tracking-wider text-cyan-700 dark:text-cyan-300">
                    {activeHonorModal.category}
                  </p>
                  <h3
                    id="honor-modal-title"
                    className="font-[var(--font-display)] text-lg font-bold text-slate-900 dark:text-white"
                  >
                    {activeHonorModal.title}
                  </h3>
                </div>
              </div>

              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                {activeHonorModal.subtitle}
              </p>

              {activeHonorModal.previewImageUrl ? (
                <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 dark:border-white/10">
                  <img
                    src={activeHonorModal.previewImageUrl}
                    alt={activeHonorModal.title}
                    className="h-auto w-full object-contain"
                  />
                </div>
              ) : (
                <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center dark:border-white/15 dark:bg-[#0B0F19]/80">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    Available Upon Request
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    Verified PDF/image copy can be shared directly during interviews or recruiter review.
                  </p>
                </div>
              )}

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveHonorModal(null)}
                  className="rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#6366F1] px-5 py-2 text-sm font-semibold text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Event Highlights Photo Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#111827] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-slate-950/75 text-white backdrop-blur-md hover:bg-slate-900"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative flex aspect-video w-full items-center justify-center bg-[#0B0F19]">
                <LightboxImage item={activePhoto} />
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-4">
                <div>
                  <h4 className="font-[var(--font-display)] text-base font-bold text-white">
                    {activePhoto.caption}
                  </h4>
                  <p className="text-xs text-slate-400">{activePhoto.location}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + EVENT_HIGHLIGHTS.length) %
                          EVENT_HIGHLIGHTS.length
                      )
                    }
                    aria-label="Previous photo"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:border-cyan-400/50"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % EVENT_HIGHLIGHTS.length)
                    }
                    aria-label="Next photo"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:border-cyan-400/50"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function LightboxImage({ item }: { item: EventPhotoItem }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
          <Camera className="h-7 w-7" />
        </span>
        <p className="mt-4 text-base font-semibold text-white">{item.caption}</p>
        <p className="mt-1 text-xs text-slate-400">
          Add photo to <code className="text-cyan-300">public{item.imageUrl}</code> to display here.
        </p>
      </div>
    );
  }

  return (
    <img
      src={item.imageUrl}
      alt={item.caption}
      onError={() => setFailed(true)}
      className="h-full w-full object-contain"
    />
  );
}
