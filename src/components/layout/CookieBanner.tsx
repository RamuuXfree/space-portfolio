import { AnimatePresence, motion } from 'framer-motion';
import { Cookie } from 'lucide-react';

export type ConsentState = 'accepted' | 'declined' | null;

interface CookieBannerProps {
  consent: ConsentState;
  onAccept: () => void;
  onDecline: () => void;
}

export default function CookieBanner({ consent, onAccept, onDecline }: CookieBannerProps) {
  return (
    <AnimatePresence>
      {consent === null && (
        <motion.aside
          aria-label="Cookie and analytics consent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 right-4 left-4 z-40 sm:left-auto sm:max-w-sm"
        >
          <div className="glass-panel rounded-2xl border border-white/12 bg-[#060912]/92 p-4 shadow-2xl">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                <Cookie className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="space-y-2.5 text-xs leading-relaxed text-white/70">
                <p className="font-display text-sm font-medium text-white">
                  Privacy-first analytics
                </p>
                <p>
                  No tracking loads without your consent. Accept to allow lightweight, anonymous
                  visit metrics, or decline to browse with zero analytics.
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={onAccept}
                    className="rounded-full bg-accent px-3.5 py-1.5 font-display text-xs font-semibold text-[#020305] transition-colors hover:bg-sky-300"
                  >
                    Accept
                  </button>
                  <button
                    type="button"
                    onClick={onDecline}
                    className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-display text-xs font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white"
                  >
                    Decline
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
