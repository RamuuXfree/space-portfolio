import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { personalInfo, selectedWorkSection } from '../../data/content';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import CosmicErrorBoundary from '../background/CosmicErrorBoundary';
import MagneticButton from '../ui/MagneticButton';
import ProjectPreviewFrame from '../ui/ProjectPreviewFrame';

const CosmicHeroCanvas = lazy(() => import('../background/CosmicHeroCanvas'));

interface HeroProps {
  onExploreProjects: () => void;
  onScrollNext: () => void;
}

function supportsWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl')),
    );
  } catch {
    return false;
  }
}

export default function Hero({ onExploreProjects, onScrollNext }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const isSmallViewport = useMediaQuery('(max-width: 639px)');
  const [heroVisible, setHeroVisible] = useState(true);
  const [webglReady] = useState(supportsWebGL);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroVisible(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const marqueeFrames = useMemo(() => {
    const frames = selectedWorkSection.projects.flatMap((p) =>
      p.previews.map((frame) => ({ frame, projectTitle: p.title })),
    );
    return [...frames, ...frames];
  }, []);

  const reverseFrames = useMemo(() => {
    const frames = [...selectedWorkSection.projects]
      .reverse()
      .flatMap((p) => [...p.previews].reverse().map((frame) => ({ frame, projectTitle: p.title })));
    return [...frames, ...frames];
  }, []);

  const enableWebGL = webglReady && !reducedMotion && !isSmallViewport;

  return (
    <section
      id="intro"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden pt-24 pb-8 sm:pt-28"
    >
      {/* Static ambient cosmic gradient fallback (always rendered underneath) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 cosmic-nebula-bg"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 cosmic-grain" />

      {/* Lazy-mounted Three.js WebGL backdrop */}
      {enableWebGL && (
        <CosmicErrorBoundary>
          <Suspense fallback={null}>
            <CosmicHeroCanvas active={heroVisible} />
          </Suspense>
        </CosmicErrorBoundary>
      )}

      {/* Tilted dual-row infinite project thumbnail marquee behind content */}
      <div
        aria-hidden="true"
        className="marquee-wrapper pointer-events-none absolute inset-x-0 top-[48%] -z-10 -translate-y-1/2 overflow-hidden opacity-[0.26] sm:opacity-[0.32]"
        style={{
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 50%, black 35%, transparent 90%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 50%, black 35%, transparent 90%)',
        }}
      >
        <div className="space-y-4 -rotate-3 scale-105">
          <div className="marquee-track-left gap-4">
            {marqueeFrames.map((item, i) => (
              <div
                key={`row1-${item.frame.id}-${i}`}
                className="h-32 w-56 shrink-0 sm:h-36 sm:w-64"
              >
                <ProjectPreviewFrame frame={item.frame} projectTitle={item.projectTitle} compact />
              </div>
            ))}
          </div>

          <div className="marquee-track-right gap-4">
            {reverseFrames.map((item, i) => (
              <div
                key={`row2-${item.frame.id}-${i}`}
                className="h-32 w-56 shrink-0 sm:h-36 sm:w-64"
              >
                <ProjectPreviewFrame frame={item.frame} projectTitle={item.projectTitle} compact />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Hero Foreground */}
      <div className="container-shell relative z-10 my-auto flex flex-col items-start py-10 sm:py-14">
        {/* Greeting moment */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md"
        >
          <motion.span
            animate={reducedMotion ? undefined : { rotate: [0, 14, -8, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 2.5 }}
            className="text-accent"
            aria-hidden="true"
          >
            <Sparkles className="h-3.5 w-3.5" />
          </motion.span>
          <span className="text-xs font-medium text-white/85">{personalInfo.greetingLine}</span>
        </motion.div>

        {/* Eyebrow */}
        <p className="eyebrow-label mb-4">
          <span className="h-px w-6 bg-accent/70" aria-hidden="true" />
          <span>{personalInfo.fullName}</span>
          <span className="text-white/35" aria-hidden="true">
            ·
          </span>
          <span className="text-white/65">{personalInfo.heroEyebrow}</span>
        </p>

        {/* Huge 3-word uppercase display headline */}
        <h1
          className="font-display font-bold uppercase leading-[0.94] tracking-[-0.04em] text-white"
          style={{ fontSize: 'var(--text-hero)' }}
        >
          {personalInfo.heroHeadline.map((word, idx) => (
            <span key={word} className={`block ${idx === 1 ? 'text-accent' : 'text-white'}`}>
              {word}
            </span>
          ))}
        </h1>

        {/* One-line subtext */}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
          {personalInfo.heroSubtext}
        </p>

        {/* CTA with magnetic hover */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <MagneticButton>
            <button type="button" onClick={onExploreProjects} className="btn-accent">
              <span>{personalInfo.heroCta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </MagneticButton>

          <a
            href="#approach"
            onClick={(e) => {
              e.preventDefault();
              onScrollNext();
            }}
            className="hover-underline font-display text-sm font-medium text-white/75 transition-colors hover:text-white"
          >
            How I build
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="container-shell relative z-10 flex items-center justify-between pt-4">
        <button
          type="button"
          onClick={onScrollNext}
          className="group inline-flex items-center gap-2.5 text-xs font-display tracking-[0.2em] uppercase text-white/65 transition-colors hover:text-accent"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 transition-colors group-hover:border-accent/50">
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span>Scroll to explore</span>
        </button>

        <span className="hidden text-xs text-white/60 sm:inline">{personalInfo.location}</span>
      </div>
    </section>
  );
}
