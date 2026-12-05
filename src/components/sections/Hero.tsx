import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { personalInfo } from '../../data/personal';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import HeroPortrait from './HeroPortrait';

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex flex-col justify-between overflow-x-clip"
    >
      <div className="w-full max-w-[68rem] mx-auto px-6 sm:px-8 flex-1 flex items-center pt-24 pb-8 md:pt-28 md:pb-10">
        <div className="w-full grid grid-cols-1 md:grid-cols-[minmax(0,55%)_minmax(0,45%)] items-center gap-12 md:gap-8 lg:gap-12 xl:gap-16">
          <div className="text-left">
            <motion.div
              className="flex items-center gap-3 mb-4 md:mb-5"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: easeOutExpo }}
            >
              <span
                className="h-px w-6 bg-gradient-to-r from-cosmic-blue/85 to-cosmic-violet/40"
                aria-hidden="true"
              />
              <p className="font-secondary text-[11px] tracking-[0.28em] uppercase text-white/50">
                HI, I&apos;M
              </p>
            </motion.div>

            <div className="relative mb-3.5 md:mb-4">
              <motion.div
                className="hero-name-glow"
                aria-hidden="true"
                initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.14, ease: easeOutExpo }}
              />
              <motion.h1
                className="hero-name font-heading font-medium leading-[1.06] tracking-[-0.03em]"
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.16, ease: easeOutExpo }}
              >
                <span className="hero-name-text">{personalInfo.fullName}</span>
              </motion.h1>
            </div>

            <motion.p
              className="font-secondary text-[0.875rem] sm:text-[0.95rem] lg:text-[1.025rem] font-normal tracking-[0.03em] text-white/75 mb-4 md:mb-5"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.28, ease: easeOutExpo }}
            >
              {personalInfo.tagline}
            </motion.p>

            <motion.p
              className="font-body text-white/[0.54] text-[0.9rem] sm:text-[0.9375rem] lg:text-[0.975rem] leading-[1.7] max-w-[31rem] mb-7 md:mb-9"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.38, ease: easeOutExpo }}
            >
              {personalInfo.description}
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center gap-3.5"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.48, ease: easeOutExpo }}
            >
              <motion.button
                className="btn-primary group text-white gap-2"
                whileHover={reducedMotion ? undefined : { y: -2, scale: 1.015 }}
                whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                transition={{ duration: 0.22, ease: easeOutExpo }}
                onClick={() => scrollTo('project')}
              >
                View Projects
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </motion.button>
              <motion.button
                className="btn-outline"
                whileHover={reducedMotion ? undefined : { y: -2, scale: 1.015 }}
                whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                transition={{ duration: 0.22, ease: easeOutExpo }}
                onClick={() => scrollTo('contact')}
              >
                Contact
              </motion.button>
            </motion.div>
          </div>

          <div className="flex justify-center md:justify-end">
            <HeroPortrait reducedMotion={reducedMotion} />
          </div>
        </div>
      </div>

      <motion.button
        className="mx-auto mb-6 md:mb-8 flex flex-col items-center gap-1.5 text-white/25 hover:text-white/50 transition-colors"
        animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
        transition={
          reducedMotion
            ? undefined
            : { duration: 4, repeat: Infinity, ease: 'easeInOut' }
        }
        onClick={() => scrollTo('about')}
        aria-label="Scroll to about"
      >
        <span className="font-secondary text-[9px] tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown size={13} />
      </motion.button>
    </section>
  );
}
