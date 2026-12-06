import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { personalInfo } from '../../data/content';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(reducedMotion ? 100 : 12);
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 620;
    let raf = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(12 + eased * 88));

      if (t < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 120);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#020305]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } }}
        >
          <div className="flex flex-col items-center gap-5 px-6">
            <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/[0.02]">
              <span className="h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_20px_rgba(56,189,248,0.85)]" />
              <motion.span
                className="absolute inset-0 rounded-full border border-accent/40"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                style={{ borderTopColor: 'transparent', borderRightColor: 'transparent' }}
              />
            </div>

            <div className="flex items-center gap-3 font-display text-xs tracking-[0.28em] uppercase text-white/80">
              <span>{personalInfo.fullName}</span>
              <span className="text-accent tabular-nums">{progress}%</span>
            </div>

            <div className="h-[2px] w-44 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent to-accent-indigo transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
