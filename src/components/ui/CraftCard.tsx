import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { CraftCardItem } from '../../data/content';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface CraftCardProps {
  card: CraftCardItem;
  index: number;
  onExploreProcess: () => void;
}

export default function CraftCard({ card, index, onExploreProcess }: CraftCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 6,
      ry: (x - 0.5) * 6,
      mx: x * 100,
      my: y * 100,
    });
  };

  const onMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }
      }
      className="glass-card group relative flex h-full flex-col justify-between overflow-hidden p-6 sm:p-7"
    >
      {/* Subtle spotlight following pointer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(360px circle at ${tilt.mx}% ${tilt.my}%, rgba(56, 189, 248, 0.09), transparent 55%)`,
        }}
      />

      <div className="relative z-10">
        <span className="font-display text-[11px] font-medium tracking-[0.2em] uppercase text-accent/90">
          {card.eyebrow}
        </span>

        <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
          {card.title}
        </h3>

        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {card.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {card.chips.map((chip) => (
            <span key={chip} className="chip-tag">
              {chip}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-6 border-t border-white/[0.07] pt-4">
        <button
          type="button"
          onClick={onExploreProcess}
          className="hover-underline font-display text-xs font-medium tracking-wide text-white/75 transition-colors hover:text-accent"
        >
          <span>{card.ctaLabel}</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </motion.article>
  );
}
