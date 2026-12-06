import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { personalInfo } from '../../data/content';
import type { LegalTab } from '../layout/Footer';

interface LegalModalProps {
  tab: LegalTab | null;
  onChangeTab: (tab: LegalTab) => void;
  onClose: () => void;
  onResetConsent: () => void;
}

export default function LegalModal({ tab, onChangeTab, onClose, onResetConsent }: LegalModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!tab) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus();
    };
  }, [tab, onClose]);

  return (
    <AnimatePresence>
      {tab && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020305]/85 p-4 backdrop-blur-md"
        >
          <div className="glass-panel w-full max-w-lg rounded-3xl border border-white/15 bg-[#060912] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <h3 id="legal-modal-title" className="font-display text-lg font-semibold text-white">
                Legal &amp; Privacy
              </h3>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close legal information"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/80 hover:border-accent hover:text-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex gap-2">
              {(['privacy', 'terms', 'cookie'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => onChangeTab(item)}
                  className={`rounded-full px-3.5 py-1 font-display text-xs capitalize transition-colors ${
                    tab === item
                      ? 'bg-accent text-[#020305] font-semibold'
                      : 'border border-white/12 text-white/70 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {tab === 'privacy' && (
                <>
                  <p>
                    This portfolio for {personalInfo.fullName} collects zero personal data
                    passively.
                  </p>
                  <p>
                    When you submit the contact form, your name, email, and message are transmitted
                    solely to respond to your inquiry at{' '}
                    <span className="text-white">{personalInfo.email}</span>.
                  </p>
                </>
              )}

              {tab === 'terms' && (
                <>
                  <p>
                    All original case studies, UI implementations, and writing are ©{' '}
                    {new Date().getFullYear()} {personalInfo.fullName}.
                  </p>
                  <p>
                    Open-source repository links remain governed by their respective repository
                    licenses on GitHub.
                  </p>
                </>
              )}

              {tab === 'cookie' && (
                <>
                  <p>
                    Consent preferences are saved locally in your browser&apos;s{' '}
                    <code className="text-accent">localStorage</code> under{' '}
                    <code className="text-accent">rk_analytics_consent</code>.
                  </p>
                  <p>
                    Analytics scripts never load until you click Accept. You can reset your choice
                    below at any time.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onResetConsent();
                      onClose();
                    }}
                    className="btn-ghost mt-2 text-xs"
                  >
                    Reset cookie preference
                  </button>
                </>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
