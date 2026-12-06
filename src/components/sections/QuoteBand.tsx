import { motion } from 'framer-motion';
import { quoteSection } from '../../data/content';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function QuoteBand() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Philosophy statement"
      className="section-space relative overflow-hidden border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(56,189,248,0.08),transparent_70%)]"
      />

      <div className="container-shell relative z-10 text-center">
        <motion.figure
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl"
        >
          <blockquote
            className="font-display font-medium leading-[1.2] tracking-tight text-white"
            style={{ fontSize: 'var(--text-2xl)' }}
          >
            &ldquo;{quoteSection.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-6 flex items-center justify-center gap-3 text-sm">
            <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
            <span className="font-display font-semibold text-accent">{quoteSection.author}</span>
            <span className="text-white/35" aria-hidden="true">
              ·
            </span>
            <span className="text-white/55">{quoteSection.role}</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
