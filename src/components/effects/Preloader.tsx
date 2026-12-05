import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '../../data/personal';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface Props {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: Props) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const holdMs = reduced ? 80 : 280;
    const t = window.setTimeout(() => setVisible(false), holdMs);
    return () => window.clearTimeout(t);
  }, [reduced]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center cosmic-void pointer-events-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.08 : 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className={`w-16 h-16 rounded-full border border-white/10 mb-8 ${reduced ? '' : 'preloader-ring-spin'}`}
            style={{ boxShadow: '0 0 32px rgba(74,123,247,0.1)' }}
          />
          <p className="font-heading text-lg text-white/70 mb-6">{personalInfo.firstName}</p>
          <div className="w-40 h-px bg-white/10 overflow-hidden rounded-full">
            <motion.div
              className="h-full w-full bg-cosmic-blue/60 origin-left"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: reduced ? 0.06 : 0.26, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
