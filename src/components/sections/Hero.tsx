import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  GraduationCap,
  MapPin,
  MessageSquare,
  RotateCcw,
} from 'lucide-react';
import { introSequence, personalInfo } from '../../data/content';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import CosmicErrorBoundary from '../background/CosmicErrorBoundary';
import MagneticButton from '../ui/MagneticButton';

const CosmicHeroCanvas = lazy(() => import('../background/CosmicHeroCanvas'));

type IntroStage = 'namaste' | 'craftora' | 'profile';

interface HeroProps {
  onExploreProjects: () => void;
  onOpenContact: () => void;
  onScrollNext: () => void;
  onIntroComplete?: () => void;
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

export default function Hero({
  onExploreProjects,
  onOpenContact,
  onScrollNext,
  onIntroComplete,
}: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const isSmallViewport = useMediaQuery('(max-width: 639px)');
  const [heroVisible, setHeroVisible] = useState(true);
  const [webglReady] = useState(supportsWebGL);
  const [stage, setStage] = useState<IntroStage>(() => (reducedMotion ? 'profile' : 'namaste'));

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

  useEffect(() => {
    if (reducedMotion || stage === 'profile') return;

    const duration = stage === 'namaste' ? 1400 : 1500;
    const timer = window.setTimeout(() => {
      setStage((current) => (current === 'namaste' ? 'craftora' : 'profile'));
    }, duration);

    return () => window.clearTimeout(timer);
  }, [stage, reducedMotion]);

  const effectiveStage: IntroStage = reducedMotion ? 'profile' : stage;

  useEffect(() => {
    if (effectiveStage === 'profile') {
      onIntroComplete?.();
    }
  }, [effectiveStage, onIntroComplete]);
  const enableWebGL = webglReady && !reducedMotion && !isSmallViewport;

  return (
    <section
      id="intro"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden pt-24 pb-8 sm:pt-28"
    >
      {/* Existing dark space/nebula gradient & grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 cosmic-nebula-bg"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 cosmic-grain" />

      {/* Existing Three.js glowing wireframe planet, purple ring, and drifting starfield */}
      {enableWebGL && (
        <CosmicErrorBoundary>
          <Suspense fallback={null}>
            <CosmicHeroCanvas active={heroVisible} />
          </Suspense>
        </CosmicErrorBoundary>
      )}

      {/* Centered Single Premium Glassmorphism Container */}
      <div className="container-shell relative z-10 my-auto flex items-center justify-center py-4 sm:py-8">
        <div className="relative w-full max-w-5xl overflow-hidden rounded-[28px] border border-white/15 bg-[#060913]/60 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.68),0_0_64px_rgba(56,189,248,0.12),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl sm:p-10 lg:p-12">
          {/* Subtle top-edge cyan rim glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 right-12 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 left-12 h-56 w-56 rounded-full bg-accent-indigo/10 blur-3xl"
          />

          {/* Keep accessible h1 present during opening intro stages */}
          {effectiveStage !== 'profile' && <h1 className="sr-only">{personalInfo.heroGreeting}</h1>}

          <div className="relative z-10 flex min-h-[380px] flex-col justify-center sm:min-h-[420px]">
            <AnimatePresence mode="wait">
              {/* Stage 1: Namaste Greeting */}
              {effectiveStage === 'namaste' && (
                <motion.div
                  key="stage-namaste"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center justify-center py-10 text-center"
                >
                  <motion.div
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: [0.95, 1.04, 1], opacity: 1 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-accent/35 bg-accent/10 shadow-[0_0_48px_rgba(56,189,248,0.3)] sm:h-24 sm:w-24"
                  >
                    <span
                      className="text-4xl sm:text-5xl"
                      role="img"
                      aria-label="Folded hands Namaste gesture"
                    >
                      {introSequence.namasteEmoji}
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full border border-accent/25 status-pulse-ring"
                    />
                  </motion.div>

                  <p
                    className="max-w-xl font-display font-semibold tracking-tight text-white"
                    style={{ fontSize: 'var(--text-2xl)' }}
                  >
                    {introSequence.namasteText}
                  </p>
                </motion.div>
              )}

              {/* Stage 2: CRAFTORA Brand Introduction */}
              {effectiveStage === 'craftora' && (
                <motion.div
                  key="stage-craftora"
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center justify-center py-10 text-center"
                >
                  <span className="mb-3 font-display text-[11px] font-medium tracking-[0.35em] uppercase text-accent">
                    Introducing
                  </span>

                  <p
                    className="font-display font-bold uppercase tracking-[0.22em] text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-200 to-accent drop-shadow-[0_0_32px_rgba(56,189,248,0.4)]"
                    style={{ fontSize: 'clamp(2.5rem, 6vw, 4.75rem)' }}
                  >
                    {introSequence.brandName}
                  </p>

                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="my-5 h-px w-32 origin-center bg-gradient-to-r from-transparent via-accent to-transparent"
                  />

                  <p className="font-display text-base font-medium tracking-wide text-white/85 sm:text-xl">
                    {introSequence.brandTagline}
                  </p>
                </motion.div>
              )}

              {/* Stage 3: Personal Profile Hero */}
              {effectiveStage === 'profile' && (
                <motion.div
                  key="stage-profile"
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
                >
                  {/* Profile Photo Frame */}
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="flex justify-center lg:col-span-5"
                  >
                    <div className="relative w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[330px]">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-br from-accent/25 via-sky-400/10 to-accent-indigo/25 blur-2xl"
                      />
                      <div className="relative aspect-square overflow-hidden rounded-3xl border border-accent/40 bg-[#050812] p-2 shadow-[0_0_45px_rgba(56,189,248,0.2)]">
                        <img
                          src={personalInfo.portraitSrc}
                          alt={personalInfo.portraitAlt}
                          width={576}
                          height={576}
                          loading="eager"
                          fetchPriority="high"
                          decoding="async"
                          className="h-full w-full rounded-2xl object-cover object-[50%_18%]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10"
                        />
                      </div>
                    </div>
                  </motion.div>

                  {/* Personal Details & CTAs */}
                  <div className="text-center lg:col-span-7 lg:text-left">
                    <div className="flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                      <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-display text-[11px] font-semibold tracking-[0.2em] uppercase text-accent">
                        <span aria-hidden="true">{introSequence.namasteEmoji}</span>
                        <span>{introSequence.brandName}</span>
                      </span>

                      {!reducedMotion && (
                        <button
                          type="button"
                          onClick={() => setStage('namaste')}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/60 transition-colors hover:border-accent/40 hover:text-white"
                        >
                          <RotateCcw className="h-3 w-3" aria-hidden="true" />
                          <span>Replay intro</span>
                        </button>
                      )}
                    </div>

                    <h1
                      className="mt-4 font-display font-bold leading-[1.06] tracking-tight text-white"
                      style={{ fontSize: 'clamp(2rem, 1.3rem + 2.6vw, 3.35rem)' }}
                    >
                      Hello, I&apos;m{' '}
                      <span className="bg-gradient-to-r from-white via-sky-200 to-accent bg-clip-text text-transparent">
                        {personalInfo.fullName}
                      </span>
                    </h1>

                    <p className="mt-2 font-display text-base font-medium tracking-wide text-accent sm:text-lg">
                      {personalInfo.heroSubtitle}
                    </p>

                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base mx-auto lg:mx-0">
                      {personalInfo.heroDescription}
                    </p>

                    {/* Technical Interests & Skills */}
                    <div className="mt-5 flex flex-wrap justify-center gap-1.5 lg:justify-start">
                      {personalInfo.heroInterests.map((skill) => (
                        <span key={skill} className="chip-tag">
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Location & Academic Affiliation */}
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-white/65 lg:justify-start">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        <span>{personalInfo.location}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <GraduationCap className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        <span>{personalInfo.affiliation}</span>
                      </span>
                    </div>

                    {/* Glowing Cyan-Blue CTA Buttons */}
                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
                      <MagneticButton>
                        <button
                          type="button"
                          onClick={onExploreProjects}
                          className="btn-accent shadow-[0_0_28px_rgba(56,189,248,0.34)] hover:shadow-[0_0_40px_rgba(56,189,248,0.52)]"
                        >
                          <span>{personalInfo.heroPrimaryCta}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </MagneticButton>

                      <MagneticButton>
                        <button
                          type="button"
                          onClick={onOpenContact}
                          className="inline-flex items-center justify-center gap-2 rounded-full border border-accent/45 bg-accent/10 px-6 py-3 font-display text-sm font-semibold text-white shadow-[0_0_24px_rgba(56,189,248,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent/20 hover:shadow-[0_0_34px_rgba(56,189,248,0.34)]"
                        >
                          <MessageSquare className="h-4 w-4 text-accent" aria-hidden="true" />
                          <span>{personalInfo.heroSecondaryCta}</span>
                        </button>
                      </MagneticButton>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Skip Intro & Stage Progress Pill during Namaste / Craftora */}
            {effectiveStage !== 'profile' && (
              <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs text-white/55">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      effectiveStage === 'namaste' ? 'w-6 bg-accent' : 'w-2 bg-white/30'
                    }`}
                  />
                  <span
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      effectiveStage === 'craftora' ? 'w-6 bg-accent' : 'w-2 bg-white/30'
                    }`}
                  />
                  <span className="h-1.5 w-2 rounded-full bg-white/20" />
                </div>

                <button
                  type="button"
                  onClick={() => setStage('profile')}
                  className="font-display text-xs font-medium tracking-wider uppercase text-white/65 transition-colors hover:text-accent"
                >
                  Skip intro →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="container-shell relative z-10 flex items-center justify-center pt-2">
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
      </div>
    </section>
  );
}
