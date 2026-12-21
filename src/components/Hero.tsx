import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Briefcase,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { HERO_DATA, QUICK_STATS } from '../data/portfolioData';
import { LinkedInIcon } from './BrandIcons';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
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

const statIcons = [GraduationCap, Award, ShieldCheck, Briefcase];

export function Hero() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-slate-200/80 pt-12 pb-16 transition-colors duration-300 dark:border-slate-800/70 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Subtle Background Grid & Atmospheric Glow */}
      <div aria-hidden="true" className="bg-tech-grid pointer-events-none absolute inset-0 opacity-75" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-80 w-80 -translate-x-1/2 rounded-full bg-[#06B6D4]/15 blur-3xl dark:bg-[#06B6D4]/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-1/6 h-80 w-80 rounded-full bg-[#6366F1]/15 blur-3xl dark:bg-[#6366F1]/12"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Column: Primary Identity & Recruiter CTAs */}
          <div className="lg:col-span-7">
            <motion.div variants={itemVariants} className="mb-5">
              <span className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-xs font-medium text-cyan-800 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-300 sm:text-sm">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-500 dark:bg-cyan-400" />
                </span>
                <span className="leading-snug">{HERO_DATA.badge}</span>
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-[var(--font-display)] text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              {HERO_DATA.name}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-3 bg-gradient-to-r from-[#0891B2] to-[#4F46E5] bg-clip-text font-[var(--font-display)] text-lg font-semibold text-transparent dark:from-[#06B6D4] dark:to-[#818CF8] sm:text-xl lg:text-2xl"
            >
              {HERO_DATA.headline}
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg"
            >
              {HERO_DATA.subheadline}
            </motion.p>

            {/* Primary & Secondary Action Buttons (Fitts's Law accessible touch targets) */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#6366F1] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cyan-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0F19] sm:text-base"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={HERO_DATA.resumeUrl}
                download="Salman_Ahmed_CV.pdf"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-100 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 dark:focus-visible:ring-offset-[#0B0F19] sm:text-base"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-100/80 px-5 py-3.5 text-sm font-semibold text-slate-700 transition-all duration-200 hover:border-indigo-500/40 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200 dark:hover:border-indigo-400/40 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300 sm:text-base"
              >
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Quick Contact Icon Links */}
            <motion.div
              variants={itemVariants}
              className="mt-6 flex flex-wrap items-center gap-2.5"
            >
              <a
                href={HERO_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Salman Ahmed LinkedIn Profile"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2 text-sm font-medium text-slate-700 transition-all hover:border-cyan-500/40 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-800 dark:bg-[#111827]/90 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
              >
                <LinkedInIcon className="h-4 w-4 text-[#06B6D4]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${HERO_DATA.email}`}
                aria-label={`Email ${HERO_DATA.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2 text-sm font-medium text-slate-700 transition-all hover:border-cyan-500/40 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-800 dark:bg-[#111827]/90 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
              >
                <Mail className="h-4 w-4 text-[#6366F1]" />
                <span className="hidden sm:inline">{HERO_DATA.email}</span>
                <span className="sm:hidden">Email</span>
              </a>

              <a
                href={HERO_DATA.phoneHref}
                aria-label={`Call ${HERO_DATA.phoneDisplay}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2 text-sm font-medium text-slate-700 transition-all hover:border-cyan-500/40 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-800 dark:bg-[#111827]/90 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
              >
                <Phone className="h-4 w-4 text-[#06B6D4]" />
                <span>{HERO_DATA.phoneDisplay}</span>
              </a>

              <a
                href={HERO_DATA.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message on WhatsApp"
                title="Message on WhatsApp"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm font-medium text-slate-700 transition-all hover:border-emerald-500/40 hover:text-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-800 dark:bg-[#111827]/90 dark:text-slate-300 dark:hover:border-emerald-400/40 dark:hover:text-emerald-400"
              >
                <MessageCircle className="h-4 w-4 text-emerald-500" />
                <span className="sr-only sm:not-sr-only">WhatsApp</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: 30-Second Recruiter Brief Card */}
          <motion.div variants={itemVariants} className="lg:col-span-5">
            <div className="relative rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-slate-800/90 dark:bg-[#111827]/90 dark:shadow-black/30">
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-4 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#06B6D4]/20 to-[#6366F1]/20 text-cyan-600 dark:text-cyan-400">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="font-[var(--font-display)] text-sm font-semibold text-slate-900 dark:text-white">
                      30-Second Recruiter Brief
                    </h2>
                    <p className="font-[var(--font-mono)] text-xs text-slate-500 dark:text-slate-400">
                      BS Artificial Intelligence · 7th Sem
                    </p>
                  </div>
                </div>
                <span className="rounded-md border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-1 font-[var(--font-mono)] text-xs font-medium text-indigo-700 dark:border-indigo-400/30 dark:text-indigo-300">
                  Grad 2027
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3">
                  <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      AI &amp; Full-Stack Delivery
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      Shipping end-to-end platforms with React, TypeScript, Python FastAPI, REST APIs, and applied ML/analytics.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#6366F1]" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      Defensive Security Mindset
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      Regional Round Qualifier (Blue Team) at Digital Pakistan Cybersecurity Hackathon 2026 with CTF &amp; log analysis practice.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {HERO_DATA.location} · BBS-UTECH
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      Certified intern alumni of ISPR &amp; TCF; Finance Secretary at C-STAR Society.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                {['Python', 'FastAPI', 'React', 'TypeScript', 'Blue Team'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-[var(--font-mono)] text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Quick Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {QUICK_STATS.map((stat, idx) => {
            const Icon = statIcons[idx % statIcons.length];
            return (
              <div
                key={stat.label}
                className="flex items-center gap-3.5 rounded-xl border border-slate-200/90 bg-white/80 px-4 py-3.5 shadow-sm backdrop-blur-md transition-colors hover:border-cyan-500/40 dark:border-slate-800/90 dark:bg-[#111827]/85 dark:hover:border-cyan-400/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#06B6D4]/15 to-[#6366F1]/15 text-cyan-700 dark:text-cyan-300">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-[var(--font-display)] text-sm font-bold text-slate-900 dark:text-white">
                    {stat.highlight}
                  </p>
                  <p className="truncate text-xs text-slate-600 dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
