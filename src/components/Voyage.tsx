import { memo, useEffect, useRef } from 'react';

import { personalInfo } from '../data/content';

export const Ocean = memo(function Ocean({
  paused,
  setPaused,
}: {
  paused: boolean;
  setPaused: (value: boolean) => void;
}) {
  const hero = useRef<HTMLHeadingElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = true;

    function sync() {
      if (!el) return;
      if (visible && !paused && !motion.matches && !document.hidden) {
        el.play().catch(() => {});
      } else {
        el.pause();
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.01 },
    );

    observer.observe(el);
    sync();
    document.addEventListener('visibilitychange', sync);
    motion.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      motion.removeEventListener('change', sync);
    };
  }, [paused]);

  return (
    <section id="intro" className="ocean identity">
      <video
        ref={video}
        autoPlay={!paused}
        muted
        playsInline
        loop
        preload="auto"
        src="/media/hero-bg.mp4"
        aria-hidden="true"
      />
      <div className="ocean-copy">
        <img width="200" height="111" src="/straw-hat.svg" alt="" decoding="async" />
        <h1 tabIndex={-1} ref={hero}>
          {personalInfo.fullName}
        </h1>
        <p>{personalInfo.role}</p>
        <div className="hero-actions">
          <a className="button light" href="#map">
            Explore the map ↓
          </a>
          <a className="button outline" href="#projects">
            View projects ↗
          </a>
        </div>
      </div>
      <button className="pause" onClick={() => setPaused(!paused)}>
        {paused ? 'Play ocean' : 'Pause ocean'}
      </button>
    </section>
  );
});
