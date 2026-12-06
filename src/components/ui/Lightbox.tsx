import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import type { ProjectItem } from '../../data/content';
import ProjectPreviewFrame from './ProjectPreviewFrame';

interface LightboxProps {
  project: ProjectItem | null;
  initialIndex?: number;
  onClose: () => void;
}

export default function Lightbox({ project, initialIndex = 0, onClose }: LightboxProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const total = project?.previews.length ?? 0;

  const goPrev = useCallback(() => {
    if (!total) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    if (!total) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (!project) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus();
    };
  }, [project, onClose, goPrev, goNext]);

  if (!project) return null;
  const activeFrame = project.previews[activeIndex] ?? project.previews[0];

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020305]/92 p-3 backdrop-blur-xl sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-panel relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#050812]">
        {/* Header Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <span className="font-display text-[11px] tracking-[0.2em] uppercase text-accent">
              Project Preview
            </span>
            <h3
              id="lightbox-title"
              className="truncate font-display text-lg font-semibold text-white sm:text-xl"
            >
              {project.title}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <span
              className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-display text-xs tabular-nums text-white/80"
              aria-live="polite"
            >
              {activeIndex + 1} / {total}
            </span>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="grid flex-1 grid-cols-1 gap-6 overflow-y-auto p-5 sm:p-7 lg:grid-cols-12">
          {/* Frame Stage with Touch Swipe */}
          <div
            className="relative flex flex-col justify-between lg:col-span-7"
            onTouchStart={(e) => {
              touchStartX.current = e.changedTouches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const diff = endX - touchStartX.current;
              if (diff > 45) goPrev();
              if (diff < -45) goNext();
              touchStartX.current = null;
            }}
          >
            <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-white/10 sm:h-80 lg:h-96">
              <ProjectPreviewFrame
                frame={activeFrame}
                projectTitle={project.title}
                showCaptionBadge
              />

              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous preview frame"
                className="absolute top-1/2 left-3 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#020305]/80 text-white backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next preview frame"
                className="absolute top-1/2 right-3 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#020305]/80 text-white backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="text-xs text-white/60">{activeFrame.caption}</p>
              <div className="flex shrink-0 gap-1.5">
                {project.previews.map((frame, i) => (
                  <button
                    key={frame.id}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Show frame ${i + 1}: ${frame.title}`}
                    className={`h-2 rounded-full transition-all ${
                      i === activeIndex ? 'w-6 bg-accent' : 'w-2 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Case Study Details */}
          <div className="flex flex-col justify-between space-y-5 lg:col-span-5">
            <div className="space-y-4">
              <div>
                <p className="font-display text-[11px] tracking-[0.2em] uppercase text-accent">
                  Overview
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {project.overview}
                </p>
              </div>

              <div>
                <p className="font-display text-[11px] tracking-[0.2em] uppercase text-accent">
                  Key Contributions
                </p>
                <ul className="mt-2 space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-white/75 sm:text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-display text-[11px] tracking-[0.2em] uppercase text-accent">
                  Stack
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="chip-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-white/10 pt-4">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost flex-1 text-xs"
              >
                <FiGithub className="h-4 w-4" aria-hidden="true" />
                <span>Repository</span>
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent flex-1 text-xs"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Live Website</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
