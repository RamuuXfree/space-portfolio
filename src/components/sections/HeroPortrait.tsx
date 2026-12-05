import { memo } from 'react';
import { motion } from 'framer-motion';
import portraitImg from '../../assets/ramoo-portrait.jpg';
import portraitWebp from '../../assets/ramoo-portrait.webp';

interface HeroPortraitProps {
  reducedMotion: boolean;
}

function HeroPortrait({ reducedMotion }: HeroPortraitProps) {
  return (
    <motion.div
      className="relative w-[236px] sm:w-[290px] md:w-[275px] lg:w-[335px] xl:w-[365px] py-3 md:py-0 md:pr-3"
      initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={`hero-portrait-stage ${reducedMotion ? '' : 'hero-portrait-stage--float'}`}>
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
            <picture className="block w-full h-full">
              <source srcSet={portraitWebp} type="image/webp" />
              <img
                src={portraitImg}
                alt="Ramoo Kachhee"
                width={1024}
                height={1024}
                className="w-full h-full object-cover object-[50%_18%] select-none"
                decoding="async"
                fetchPriority="high"
              />
            </picture>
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
      </div>
    </motion.div>
  );
}

export default memo(HeroPortrait);
