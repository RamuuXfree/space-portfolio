import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { CheckCircle2, Mail, Send, X } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { contactConfig, personalInfo, socialLinks } from '../../data/content';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

interface FormState {
  name: string;
  email: string;
  message: string;
  website: string; // Honeypot field
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const initialForm: FormState = { name: '', email: '', message: '', website: '' };

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (form.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (form.message.trim().length < 10) {
    errors.message = 'Please share a brief note (at least 10 characters).';
  }
  return errors;
}

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const timer = setTimeout(() => nameInputRef.current?.focus(), 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus();
    };
  }, [open, onClose]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Honeypot check: silently pretend success for bots
    if (form.website.trim().length > 0) {
      setSent(true);
      setForm(initialForm);
      return;
    }

    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    try {
      // 1. Try Vercel serverless /api/contact endpoint
      const res = await fetch(contactConfig.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          website: form.website,
        }),
      });

      if (res.ok) {
        setSent(true);
        setForm(initialForm);
        toast.success('Message delivered — thank you for reaching out.');
        return;
      }

      // 2. Fallback to EmailJS if configured
      const { serviceId, templateId, publicKey } = contactConfig.emailJs;
      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: form.name.trim(),
            from_email: form.email.trim(),
            message: form.message.trim(),
            to_email: personalInfo.email,
          },
          publicKey,
        );
        setSent(true);
        setForm(initialForm);
        toast.success('Message delivered via EmailJS.');
        return;
      }

      // 3. Clean mailto fallback when neither server key nor EmailJS is configured
      const subject = encodeURIComponent(`Portfolio inquiry from ${form.name.trim()}`);
      const body = encodeURIComponent(
        `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`,
      );
      window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
      toast.success('Opening your email client…');
      setSent(true);
      setForm(initialForm);
    } catch {
      const subject = encodeURIComponent(`Portfolio inquiry from ${form.name.trim()}`);
      const body = encodeURIComponent(
        `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`,
      );
      window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
      toast('Opened email fallback — feel free to email directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const github = socialLinks.find((s) => s.id === 'github');
  const linkedin = socialLinks.find((s) => s.id === 'linkedin');

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020305]/88 p-4 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#050812] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="eyebrow-label">LET&apos;S TALK</p>
                <h3
                  id="contact-modal-title"
                  className="mt-2 font-display text-2xl font-semibold text-white"
                >
                  Start a conversation
                </h3>
                <p className="mt-1 text-sm text-white/60">
                  Open to collaborations, engineering roles, and thoughtful product conversations.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-accent hover:text-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {sent ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-400" aria-hidden="true" />
                <h4 className="mt-4 font-display text-xl font-semibold text-white">
                  Thanks for reaching out
                </h4>
                <p className="mt-2 text-sm text-white/65">
                  I appreciate the note and will respond at {personalInfo.email} soon.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    onClose();
                  }}
                  className="btn-accent mt-6"
                >
                  Back to portfolio
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-display text-xs font-medium text-white/75"
                    >
                      Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1 text-xs text-rose-400"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-display text-xs font-medium text-white/75"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1 text-xs text-rose-400"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-display text-xs font-medium text-white/75"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Tell me about your project, role, or idea…"
                    className="mt-1.5 w-full resize-none rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1 text-xs text-rose-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col-reverse items-stretch justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3 text-xs text-white/60">
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="inline-flex items-center gap-1.5 hover:text-white"
                    >
                      <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      <span>{personalInfo.email}</span>
                    </a>
                    {github?.url && (
                      <a
                        href={github.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub profile"
                        className="hover:text-white"
                      >
                        <FiGithub className="h-4 w-4" />
                      </a>
                    )}
                    {linkedin?.url && (
                      <a
                        href={linkedin.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn profile"
                        className="hover:text-white"
                      >
                        <FiLinkedin className="h-4 w-4" />
                      </a>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-accent disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? 'Sending…' : 'Send message'}</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
