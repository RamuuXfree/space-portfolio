import { motion } from 'framer-motion';
import portraitImg from '../../assets/ramoo-portrait.jpg';

interface HeroPortraitProps {
  reducedMotion: boolean;
}

export default function HeroPortrait({ reducedMotion }: HeroPortraitProps) {
  return (
    <motion.div
      className="relative w-[236px] sm:w-[290px] md:w-[275px] lg:w-[335px] xl:w-[365px] py-3 md:py-0 md:pr-3"
      initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="hero-portrait-stage"
        animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
        transition={
          reducedMotion
            ? undefined
            : { duration: 7, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <div className="hero-portrait-ambient" aria-hidden="true" />
        <div className="hero-portrait-offset-outline" aria-hidden="true" />
        <div className="hero-portrait-glass-back" aria-hidden="true" />
        <div className="hero-portrait-gold-backlight" aria-hidden="true" />

        <div className="hero-portrait-corner-glow hero-portrait-corner-glow--tl" aria-hidden="true" />
        <div className="hero-portrait-corner-glow hero-portrait-corner-glow--tr" aria-hidden="true" />
        <div className="hero-portrait-corner-glow hero-portrait-corner-glow--br" aria-hidden="true" />
        <div className="hero-portrait-corner-glow hero-portrait-corner-glow--bl" aria-hidden="true" />

        <div className="hero-portrait-frame">
          <div className="hero-portrait-viewport">
            <img
              src={portraitImg}
              alt="Ramoo Kachhee"
              className="w-full h-full object-cover object-[50%_18%] select-none"
              decoding="async"
              fetchPriority="high"
            />
            <div className="hero-portrait-rim-reflection" aria-hidden="true" />
          </div>
        </div>

        <span className="hero-portrait-bracket hero-portrait-bracket--tl" aria-hidden="true" />
        <span className="hero-portrait-bracket hero-portrait-bracket--tr" aria-hidden="true" />
        <span className="hero-portrait-bracket hero-portrait-bracket--br" aria-hidden="true" />
        <span className="hero-portrait-bracket hero-portrait-bracket--bl" aria-hidden="true" />

        <span className="hero-portrait-corner-node hero-portrait-corner-node--tl" aria-hidden="true" />
        <span className="hero-portrait-corner-node hero-portrait-corner-node--tr" aria-hidden="true" />
        <span className="hero-portrait-corner-node hero-portrait-corner-node--br" aria-hidden="true" />
        <span className="hero-portrait-corner-node hero-portrait-corner-node--bl" aria-hidden="true" />
      </motion.div>
    </motion.div>
  );
}
