import { useEffect, useRef, useState } from 'react';
import { LazyMotion, MotionConfig, domAnimation, m } from 'framer-motion';

interface CinematicIntroProps {
  onComplete: () => void;
}

const RING_PARTICLES = [
  { angle: 12, pct: 41, size: 3, delay: 0.45, tone: 'cyan' },
  { angle: 48, pct: 44, size: 2.5, delay: 0.7, tone: 'gold' },
  { angle: 86, pct: 39.5, size: 3.5, delay: 0.55, tone: 'cyan' },
  { angle: 124, pct: 44.5, size: 2.5, delay: 0.85, tone: 'gold' },
  { angle: 162, pct: 40.5, size: 3, delay: 0.65, tone: 'cyan' },
  { angle: 198, pct: 43, size: 2.5, delay: 0.9, tone: 'gold' },
  { angle: 235, pct: 40, size: 3, delay: 0.6, tone: 'cyan' },
  { angle: 274, pct: 44.5, size: 3.5, delay: 0.75, tone: 'gold' },
  { angle: 312, pct: 40.5, size: 2.5, delay: 0.5, tone: 'cyan' },
  { angle: 344, pct: 43.5, size: 3, delay: 0.8, tone: 'gold' },
] as const;

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

function StrawHatArtwork() {
  return (
    <svg
      className="cinematic-hat-svg"
      viewBox="0 0 320 178"
      width="240"
      height="134"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cinematic-straw-grad" x1="0.15" y1="0" x2="0.82" y2="1">
          <stop offset="0%" stopColor="#ffe79e" />
          <stop offset="48%" stopColor="#daa64c" />
          <stop offset="100%" stopColor="#94622e" />
        </linearGradient>
        <linearGradient id="cinematic-crown-sheen" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#fff4c4" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#f3c86d" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#5e3a18" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id="cinematic-ribbon-grad" x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor="#85221c" />
          <stop offset="50%" stopColor="#b8342b" />
          <stop offset="100%" stopColor="#771e19" />
        </linearGradient>
        <pattern
          id="cinematic-weave"
          width="8"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-9)"
        >
          <path d="M0 1h5m-1 3h4" stroke="#6e4c28" opacity="0.58" fill="none" />
          <path d="M4 2h4" stroke="#fff0ad" opacity="0.72" />
        </pattern>
        <pattern
          id="cinematic-reed"
          width="6"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(29)"
        >
          <path d="M0 0v4" stroke="#74552b" opacity="0.6" fill="none" />
        </pattern>
      </defs>
      <g transform="rotate(-8 155 96)" stroke="#4c3523" strokeLinejoin="round">
        <path
          d="M17 112Q35 96 77 90Q156 68 244 90Q270 96 295 101Q312 107 299 117Q253 148 164 151Q63 157 21 132Q3 121 17 112Z"
          fill="url(#cinematic-straw-grad)"
          strokeWidth="2.5"
        />
        <path
          d="M17 112Q35 96 77 90Q156 68 244 90Q270 96 295 101Q312 107 299 117Q253 148 164 151Q63 157 21 132Q3 121 17 112Z"
          fill="url(#cinematic-reed)"
          stroke="none"
        />
        <g fill="none" opacity="0.72">
          <ellipse cx="158" cy="118" rx="137" ry="28" strokeWidth="0.9" />
          <ellipse cx="158" cy="118" rx="130" ry="25.6" strokeWidth="0.9" />
          <ellipse cx="158" cy="118" rx="122" ry="23.1" strokeWidth="0.9" />
          <ellipse cx="158" cy="118" rx="114" ry="20.6" strokeWidth="0.9" />
          <ellipse cx="158" cy="118" rx="106" ry="18.1" strokeWidth="0.9" />
        </g>
        <path
          d="M81 108Q82 58 101 34Q116 16 147 15Q185 9 209 34Q231 54 237 103Q183 132 81 108Z"
          fill="url(#cinematic-straw-grad)"
          strokeWidth="2.4"
        />
        <path
          d="M81 108Q82 58 101 34Q116 16 147 15Q185 9 209 34Q231 54 237 103Q183 132 81 108Z"
          fill="url(#cinematic-weave)"
          stroke="none"
        />
        <path
          d="M81 108Q82 58 101 34Q116 16 147 15Q185 9 209 34Q231 54 237 103Q183 132 81 108Z"
          fill="url(#cinematic-crown-sheen)"
          stroke="none"
        />
        <g fill="none" opacity="0.48">
          <path d="M85 95Q153 120 234 88" strokeWidth="1" />
          <path d="M87 82Q153 104 232 75" strokeWidth="1" />
          <path d="M90 69Q153 88 228 62" strokeWidth="1" />
          <path d="M96 56Q153 72 221 49" strokeWidth="1" />
          <path d="M104 43Q153 56 214 36" strokeWidth="1" />
          <path d="M114 30Q153 40 205 24" strokeWidth="1" />
        </g>
        <path
          d="M82 89Q158 110 233 79l5 24q-68 34-158 9Z"
          fill="url(#cinematic-ribbon-grad)"
          strokeWidth="2"
        />
        <path d="M84 106q82 22 152-10" fill="none" stroke="#6c1c17" strokeWidth="3.6" />
        <path
          d="M22 125q98 48 269-9"
          fill="none"
          stroke="#f7d688"
          strokeWidth="2.2"
          opacity="0.88"
        />
      </g>
    </svg>
  );
}

export default function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [exiting, setExiting] = useState(false);
  const completedRef = useRef(false);
  const reducedMotion =
    typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  const triggerExit = () => {
    if (completedRef.current) return;
    setExiting(true);
  };

  useEffect(() => {
    document.documentElement.classList.add('intro-active');
    const holdDuration = reducedMotion ? 900 : 2850;
    const holdTimer = window.setTimeout(() => {
      setExiting(true);
    }, holdDuration);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExiting(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(holdTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.documentElement.classList.remove('intro-active');
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!exiting) return;
    const exitDuration = reducedMotion ? 220 : 720;
    const doneTimer = window.setTimeout(() => {
      if (completedRef.current) return;
      completedRef.current = true;
      document.documentElement.classList.remove('intro-active');
      onComplete();
    }, exitDuration);

    return () => window.clearTimeout(doneTimer);
  }, [exiting, onComplete, reducedMotion]);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <m.div
          className="cinematic-intro"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio introduction"
          initial={{ opacity: 1 }}
          animate={
            exiting ? { opacity: 0, scale: reducedMotion ? 1 : 1.035 } : { opacity: 1, scale: 1 }
          }
          transition={{ duration: reducedMotion ? 0.2 : 0.7, ease: EASE_OUT_EXPO }}
        >
          {/* Ambient Cyan + Golden Radial Backdrop Glow */}
          <m.div
            className="cinematic-glow cinematic-glow-cyan"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.72 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: EASE_OUT_EXPO }}
          />
          <m.div
            className="cinematic-glow cinematic-glow-gold"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.65 }}
            animate={{ opacity: 0.9, scale: 1 }}
            transition={{ duration: 1.35, delay: 0.2, ease: EASE_OUT_EXPO }}
          />

          {/* Centered Circular Rings + Particles + Hat + Namaste */}
          <div className="cinematic-stage">
            <m.div
              className="cinematic-rings"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.15, ease: EASE_OUT_EXPO }}
            >
              <svg className="cinematic-ring-svg" viewBox="0 0 380 380">
                <defs>
                  <linearGradient id="ring-cyan-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.92" />
                    <stop offset="45%" stopColor="#67e8f9" stopOpacity="0.48" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.06" />
                  </linearGradient>
                  <linearGradient id="ring-gold-grad" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#f5c96b" stopOpacity="0.72" />
                    <stop offset="55%" stopColor="#fde68a" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#f5c96b" stopOpacity="0.04" />
                  </linearGradient>
                </defs>

                {/* Faint outer boundary */}
                <circle
                  cx="190"
                  cy="190"
                  r="172"
                  fill="none"
                  stroke="rgba(56, 189, 248, 0.14)"
                  strokeWidth="1"
                />

                {/* Primary Cyan Energy Ring */}
                <m.circle
                  cx="190"
                  cy="190"
                  r="158"
                  fill="none"
                  stroke="url(#ring-cyan-grad)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeDasharray="993"
                  initial={{ strokeDashoffset: 993 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.25, delay: 0.2, ease: EASE_OUT_EXPO }}
                  className="cinematic-ring-spin-cw"
                />

                {/* Inner Golden Orbital Ring */}
                <m.circle
                  cx="190"
                  cy="190"
                  r="138"
                  fill="none"
                  stroke="url(#ring-gold-grad)"
                  strokeWidth="1.15"
                  strokeDasharray="10 8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.85 }}
                  transition={{ duration: 0.9, delay: 0.45, ease: EASE_OUT_EXPO }}
                  className="cinematic-ring-spin-ccw"
                />

                {/* Subtle Cardinal Compass Ticks */}
                <g stroke="rgba(245, 201, 107, 0.4)" strokeWidth="1.2">
                  <line x1="190" y1="12" x2="190" y2="22" />
                  <line x1="190" y1="358" x2="190" y2="368" />
                  <line x1="12" y1="190" x2="22" y2="190" />
                  <line x1="358" y1="190" x2="368" y2="190" />
                </g>
              </svg>

              {/* Subtle Orbiting Particles */}
              {!reducedMotion &&
                RING_PARTICLES.map((p, index) => {
                  const rad = (p.angle * Math.PI) / 180;
                  const left = `${50 + Math.cos(rad) * p.pct}%`;
                  const top = `${50 + Math.sin(rad) * p.pct}%`;
                  const driftX = Math.cos(rad) * 5;
                  const driftY = Math.sin(rad) * 5;
                  return (
                    <m.span
                      key={index}
                      className={`cinematic-particle cinematic-particle-${p.tone}`}
                      style={{
                        width: p.size,
                        height: p.size,
                        left,
                        top,
                        marginLeft: -p.size / 2,
                        marginTop: -p.size / 2,
                      }}
                      initial={{ opacity: 0, scale: 0.4 }}
                      animate={{
                        opacity: [0, 0.85, 0.35, 0.85],
                        scale: [0.6, 1.15, 0.85, 1.1],
                        x: [0, driftX, 0],
                        y: [0, driftY, 0],
                      }}
                      transition={{
                        duration: 2.6,
                        delay: p.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  );
                })}
            </m.div>

            {/* Core Emblem: Floating Straw Hat directly above "नमस्ते" */}
            <div className="cinematic-core">
              <m.div
                className="cinematic-hat-wrap"
                initial={{ opacity: 0, y: -22, scale: 0.88 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.55, ease: EASE_OUT_EXPO }}
              >
                <m.div
                  className="cinematic-hat-float"
                  animate={
                    reducedMotion
                      ? undefined
                      : {
                          y: [0, -7, 0],
                          rotate: [-1.2, 1.2, -1.2],
                        }
                  }
                  transition={{
                    duration: 3.4,
                    delay: 1.1,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <StrawHatArtwork />
                </m.div>
              </m.div>

              <m.h1
                lang="hi"
                className="cinematic-namaste"
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.95, ease: EASE_OUT_EXPO }}
              >
                नमस्ते
              </m.h1>
            </div>
          </div>

          <m.button
            type="button"
            className="cinematic-skip"
            onClick={triggerExit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.72 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.8 }}
          >
            Skip intro
          </m.button>
        </m.div>
      </MotionConfig>
    </LazyMotion>
  );
}
