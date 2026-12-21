import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';
import { LinkedInIcon } from './BrandIcons';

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
  topic: 'Internship / Trainee Role',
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
      }, 2200);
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
    <section id="contact" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="font-[var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
            Recruiter &amp; Collaboration Contact
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Available for AI, Software Development, and Blue Team Cybersecurity Internships or Trainee Roles.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Contact Card with One-Click Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-sm backdrop-blur-md dark:border-slate-800/90 dark:bg-[#111827]/95 sm:p-7 lg:col-span-5"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-800 dark:border-cyan-400/30 dark:text-cyan-300">
                <MapPin className="h-3.5 w-3.5" />
                <span>{HERO_DATA.location}</span>
              </div>

              <h3 className="mt-4 font-[var(--font-display)] text-xl font-bold text-slate-900 dark:text-white">
                Direct Contact Channels
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                One-click copy for quick recruiter outreach, or connect directly via LinkedIn, email, or WhatsApp.
              </p>

              <div className="mt-6 space-y-3.5">
                {/* Email Row + Copy Button */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/90 bg-slate-50/90 p-3.5 dark:border-slate-800 dark:bg-[#0B0F19]/75">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${HERO_DATA.email}`}
                        className="block truncate text-sm font-semibold text-slate-900 hover:text-cyan-600 dark:text-slate-100 dark:hover:text-cyan-400"
                      >
                        {HERO_DATA.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(HERO_DATA.email, 'email', 'Email')}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone Row + Copy Button */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/90 bg-slate-50/90 p-3.5 dark:border-slate-800 dark:bg-[#0B0F19]/75">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Phone / WhatsApp
                      </p>
                      <a
                        href={HERO_DATA.phoneHref}
                        className="block truncate text-sm font-semibold text-slate-900 hover:text-cyan-600 dark:text-slate-100 dark:hover:text-cyan-400"
                      >
                        {HERO_DATA.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(HERO_DATA.phoneDisplay, 'phone', 'Phone number')}
                    aria-label="Copy phone number"
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Direct LinkedIn & Action Buttons */}
            <div className="mt-6 space-y-3 border-t border-slate-200/80 pt-5 dark:border-slate-800">
              <a
                href={HERO_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#6366F1] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>Connect on LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={HERO_DATA.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:text-emerald-400 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-500" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={HERO_DATA.resumeUrl}
                  download="Salman_Ahmed_CV.pdf"
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:text-cyan-300 sm:text-sm"
                >
                  <Download className="h-4 w-4 text-[#06B6D4]" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Simple Working Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-sm backdrop-blur-md dark:border-slate-800/90 dark:bg-[#111827]/95 sm:p-7 lg:col-span-7"
          >
            <h3 className="font-[var(--font-display)] text-xl font-bold text-slate-900 dark:text-white">
              Send a Quick Message
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Share an internship opportunity, interview invite, or collaboration inquiry.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Recruiter / Hiring Manager"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Inquiry Type
                </label>
                <select
                  id="contact-topic"
                  value={form.topic}
                  onChange={(e) => setForm((prev) => ({ ...prev, topic: e.target.value }))}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100 dark:focus:border-cyan-400"
                >
                  <option value="Internship / Trainee Role">Internship / Trainee Role</option>
                  <option value="AI & Full-Stack Software Development">
                    AI &amp; Full-Stack Software Development
                  </option>
                  <option value="Cybersecurity / Blue Team Role">
                    Cybersecurity / Blue Team Role
                  </option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Tell Salman about the role, team, or project..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                />
              </div>

              {formError && (
                <p role="alert" className="text-sm font-medium text-rose-600 dark:text-rose-400">
                  {formError}
                </p>
              )}

              {sentSuccess && (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 dark:border-emerald-400/30">
                  <p className="text-xs font-medium text-emerald-900 dark:text-emerald-200 sm:text-sm">
                    Message sent directly to {HERO_DATA.email}. Thank you for reaching out!
                  </p>
                </div>
              )}

              {fallbackDraft && (
                <div className="flex flex-col justify-between gap-3 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-4 dark:border-cyan-400/30 sm:flex-row sm:items-center">
                  <p className="text-xs font-medium text-cyan-900 dark:text-cyan-200 sm:text-sm">
                    Direct send was blocked or offline. Click here to send via your email client:
                  </p>
                  <a
                    href={buildMailtoHref(fallbackDraft)}
                    className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-cyan-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-cyan-500"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Open in Email App</span>
                  </a>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#6366F1] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:text-base"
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
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
