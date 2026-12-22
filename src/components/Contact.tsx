import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';
import { LinkedInIcon, WhatsAppIcon } from './BrandIcons';

interface ContactProps {
  onShowToast: (message: string, variant?: 'success' | 'info') => void;
}

interface FormValues {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const initialForm: FormValues = {
  name: '',
  email: '',
  topic: 'Internship',
  message: '',
};

export function Contact({ onShowToast }: ContactProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [form, setForm] = useState<FormValues>(initialForm);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [fallbackDraft, setFallbackDraft] = useState<FormValues | null>(null);

  const handleCopy = async (text: string, field: 'email' | 'phone', label: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = text;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'absolute';
        tempInput.style.left = '-9999px';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopiedField(field);
      onShowToast(`${label} copied to clipboard: ${text}`, 'success');
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      onShowToast(`Please copy manually: ${text}`, 'info');
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please fill in your name, email address, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError(null);
    setSentSuccess(false);
    setFallbackDraft(null);
    setIsSubmitting(true);

    const payload: FormValues = {
      name: trimmedName,
      email: trimmedEmail,
      topic: form.topic,
      message: trimmedMessage,
    };

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${HERO_DATA.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          topic: payload.topic,
          message: payload.message,
          _subject: `[Portfolio Inquiry] ${payload.topic} — ${payload.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { success?: string | boolean; message?: string }
        | null;

      if (!response.ok || (data && data.success === 'false')) {
        throw new Error(data?.message || 'Submission failed');
      }

      setSentSuccess(true);
      setForm(initialForm);
      onShowToast(`Message sent directly to ${HERO_DATA.email}!`, 'success');
    } catch {
      setFallbackDraft(payload);
      onShowToast(
        'Could not send automatically right now — use "Open in Email App" below.',
        'info'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildMailtoHref = (draft: FormValues) => {
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${draft.topic} — ${draft.name}`);
    const body = encodeURIComponent(
      `Name: ${draft.name}\nEmail: ${draft.email}\nTopic: ${draft.topic}\n\nMessage:\n${draft.message}`
    );
    return `mailto:${HERO_DATA.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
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
        className="pointer-events-none absolute bottom-0 left-0 h-[420px] w-[420px] -translate-x-1/4 rounded-full bg-[#06B6D4]/12 blur-[120px] dark:bg-[#06B6D4]/16"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 h-[420px] w-[420px] translate-x-1/4 rounded-full bg-[#6366F1]/12 blur-[120px] dark:bg-[#6366F1]/18"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Section Header Row */}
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
              <span>[ 06 // GET IN TOUCH ]</span>
            </span>

            <h2 className="mt-5 font-[var(--font-display)] text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[2.95rem] lg:leading-tight">
              Let&apos;s{' '}
              <span className="bg-gradient-to-r from-[#06B6D4] to-[#6366F1] bg-clip-text text-transparent">
                Connect
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300/85 lg:mx-0">
              Available for AI, Software Development, and Cybersecurity Internships or Trainee Roles.
            </p>
          </div>

          {/* Right-Aligned Status Pill with Pulsing Emerald Dot (single-line on mobile) */}
          <div className="shrink-0 self-center lg:self-end">
            <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-slate-300/80 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-[#111827]/80 dark:text-slate-200 sm:gap-2.5 sm:px-4 sm:py-2">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.9)]" />
              </span>
              <span className="sm:hidden">Available &bull; Full-time &amp; Remote</span>
              <span className="hidden sm:inline">Available for Opportunities &bull; Full-time &amp; Remote</span>
            </span>
          </div>
        </motion.div>

        {/* Two-Column Glassmorphism Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
          {/* Left Card — Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="group relative flex h-full flex-col rounded-2xl p-[1px]"
          >
            {/* Hover Glow Border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-[#06B6D4]/80 via-[#3B82F6]/45 to-[#6366F1]/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            {/* Base Subtle Border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/35 via-slate-300/30 to-indigo-500/35 dark:from-cyan-400/40 dark:via-white/10 dark:to-indigo-500/40"
            />

            <div className="relative flex h-full flex-col justify-between rounded-[calc(1rem-1px)] bg-white/90 p-5 shadow-sm backdrop-blur-xl transition-colors duration-300 dark:bg-[#111827]/75 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-[var(--font-display)] text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                    Direct Contact Channels
                  </h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300/80 bg-slate-100/90 px-3 py-1 text-xs font-medium text-slate-700 dark:border-white/12 dark:bg-white/[0.06] dark:text-slate-300">
                    <MapPin className="h-3.5 w-3.5 text-[#06B6D4]" />
                    <span>{HERO_DATA.location}</span>
                  </span>
                </div>

                <div className="mt-6 space-y-4">
                  {/* Email Row + One-Click Copy (Zero truncation on mobile) */}
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/90 bg-slate-50/90 px-3.5 py-3 dark:border-white/10 dark:bg-[#0B0F19]/65 sm:px-4 sm:py-3.5">
                    <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                      <Mail className="h-4 w-4 shrink-0 text-[#06B6D4] sm:h-5 sm:w-5" />
                      <a
                        href={`mailto:${HERO_DATA.email}`}
                        className="break-all text-xs font-medium text-slate-800 hover:text-cyan-600 dark:text-slate-200 dark:hover:text-cyan-300 sm:text-sm"
                      >
                        {HERO_DATA.email}
                      </a>
                    </div>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleCopy(HERO_DATA.email, 'email', 'Email')}
                      aria-label="Copy email address"
                      className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 sm:min-h-[38px] sm:px-3"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </motion.button>
                  </div>

                  {/* Phone Row + One-Click Copy */}
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-slate-50/90 px-4 py-3.5 dark:border-white/10 dark:bg-[#0B0F19]/65">
                    <div className="flex min-w-0 items-center gap-3">
                      <Phone className="h-5 w-5 shrink-0 text-[#06B6D4]" />
                      <a
                        href={HERO_DATA.phoneHref}
                        className="truncate text-sm font-medium text-slate-900 hover:text-cyan-600 dark:text-slate-100 dark:hover:text-cyan-300 sm:text-[15px]"
                      >
                        {HERO_DATA.phoneDisplay}
                      </a>
                    </div>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleCopy(HERO_DATA.phoneDisplay, 'phone', 'Phone number')}
                      aria-label="Copy phone number"
                      className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>

                {/* Primary LinkedIn CTA Button */}
                <motion.a
                  whileTap={{ scale: 0.97 }}
                  href={HERO_DATA.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-[#6366F1] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(6,182,212,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(99,102,241,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:text-base"
                >
                  <LinkedInIcon className="h-[18px] w-[18px]" />
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4" />
                </motion.a>

                {/* Two Side-by-Side Secondary Glass Buttons */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <motion.a
                    whileTap={{ scale: 0.97 }}
                    href={HERO_DATA.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-emerald-500/50 hover:text-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-100 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300 sm:px-4 sm:text-sm"
                  >
                    <WhatsAppIcon className="h-[17px] w-[17px] shrink-0 text-emerald-500 sm:h-[18px] sm:w-[18px]" />
                    <span>WhatsApp</span>
                  </motion.a>

                  <motion.a
                    whileTap={{ scale: 0.97 }}
                    href={HERO_DATA.resumeUrl}
                    download="Salman-Ahmed-CV.pdf"
                    className="flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-cyan-500/50 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-100 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 sm:px-4 sm:text-sm"
                  >
                    <FileText className="h-[17px] w-[17px] shrink-0 text-[#06B6D4] sm:h-[18px] sm:w-[18px]" />
                    <span>Download CV</span>
                  </motion.a>
                </div>
              </div>

              {/* Bottom Subtle Response-Time Pill */}
              <div className="mt-7 flex justify-center">
                <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100/90 px-4 py-1.5 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400">
                  Response time: Typically within 24 hours
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Card — Send a Quick Message */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="group relative flex h-full flex-col rounded-2xl p-[1px]"
          >
            {/* Hover Glow Border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-[#06B6D4]/80 via-[#3B82F6]/45 to-[#6366F1]/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            {/* Base Subtle Border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/35 via-slate-300/30 to-indigo-500/35 dark:from-cyan-400/40 dark:via-white/10 dark:to-indigo-500/40"
            />

            <div className="relative flex h-full flex-col rounded-[calc(1rem-1px)] bg-white/90 p-5 shadow-sm backdrop-blur-xl transition-colors duration-300 dark:bg-[#111827]/75 sm:p-8">
              <h3 className="font-[var(--font-display)] text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                Send a Quick Message
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Drop a message for collaboration, internship, or technical queries.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-1 flex-col gap-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="Enter your full name"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-cyan-500/30 dark:border-white/12 dark:bg-[#0B0F19]/75 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#06B6D4]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="Enter your email address"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-cyan-500/30 dark:border-white/12 dark:bg-[#0B0F19]/75 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#06B6D4]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="contact-topic"
                    value={form.topic}
                    onChange={(e) => setForm((prev) => ({ ...prev, topic: e.target.value }))}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 transition-all focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-cyan-500/30 dark:border-white/12 dark:bg-[#0B0F19]/75 dark:text-slate-100 dark:focus:border-[#06B6D4]"
                  >
                    <option value="Internship">Internship</option>
                    <option value="Trainee Role">Trainee Role</option>
                    <option value="Project">Project</option>
                    <option value="Collaboration">Collaboration</option>
                  </select>
                </div>

                <div className="flex-1">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="Type your message here..."
                    className="mt-1.5 min-h-[110px] w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-cyan-500/30 dark:border-white/12 dark:bg-[#0B0F19]/75 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#06B6D4]"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-sm font-medium text-rose-600 dark:text-rose-400">
                    {formError}
                  </p>
                )}

                {sentSuccess && (
                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 dark:border-emerald-400/30">
                    <p className="text-xs font-medium text-emerald-900 dark:text-emerald-200 sm:text-sm">
                      Message sent directly to {HERO_DATA.email}. Thank you for reaching out!
                    </p>
                  </div>
                )}

                {fallbackDraft && (
                  <div className="flex flex-col justify-between gap-3 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3.5 dark:border-cyan-400/30 sm:flex-row sm:items-center">
                    <p className="text-xs font-medium text-cyan-900 dark:text-cyan-200">
                      Direct send was blocked or offline. Click to send via your email app:
                    </p>
                    <a
                      href={buildMailtoHref(fallbackDraft)}
                      className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-cyan-500"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open in Email App</span>
                    </a>
                  </div>
                )}

                <div className="mt-auto pt-1">
                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.97 }}
                    disabled={isSubmitting}
                    className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-[#6366F1] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(6,182,212,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(99,102,241,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 disabled:cursor-not-allowed disabled:opacity-70 sm:text-base"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
