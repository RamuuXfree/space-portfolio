import { useEffect, useRef, useState } from 'react';

import { personalInfo } from '../data/content';

const reduce = () =>
  typeof window === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches;
function introEligible() {
  try {
    return (
      !reduce() &&
      !location.hash &&
      !scrollY &&
      location.pathname === '/' &&
      !sessionStorage.getItem('voyage-greeting') &&
      (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming)?.type ===
        'navigate'
    );
  } catch {
    return false;
  }
}
export function Ocean({
  paused,
  setPaused,
}: {
  paused: boolean;
  setPaused: (value: boolean) => void;
}) {
  const [intro, setIntro] = useState(introEligible);
  const video = useRef<HTMLVideoElement>(null),
    hero = useRef<HTMLHeadingElement>(null),
    skip = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!intro) return;
    try {
      sessionStorage.setItem('voyage-greeting', '1');
    } catch {
      /* storage unavailable */
    }
    skip.current?.focus({ preventScroll: true });
    const finish = () => setIntro(false),
      escape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') finish();
      };
    const timer = setTimeout(finish, 3200);
    window.addEventListener('keydown', escape);
    window.addEventListener('scroll', finish, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', escape);
      window.removeEventListener('scroll', finish);
    };
  }, [intro]);
  useEffect(() => {
    const el = video.current!;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !paused) el.play().catch(() => setPaused(true));
      else el.pause();
    });
    io.observe(el);
    return () => {
      io.disconnect();
    };
  }, [paused, setPaused]);
  function finish() {
    setIntro(false);
    requestAnimationFrame(() => hero.current?.focus({ preventScroll: true }));
  }
  return (
    <section id="intro" className={'ocean ' + (intro ? 'greeting' : 'identity')}>
      <video
        ref={video}
        autoPlay={!paused}
        muted
        playsInline
        loop
        preload="auto"
        poster="/media/sea-poster.jpg"
        src="/media/Portfolio_Sea_Voyage.mp4"
      />
      <div className="ocean-copy">
        <img width="200" height="111" src="/straw-hat.svg" alt="" />
        {intro ? (
          <>
            <p className="hello">namste guys</p>
            <button ref={skip} onClick={finish}>
              Skip intro
            </button>
          </>
        ) : (
          <>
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
          </>
        )}
      </div>
      {!intro && (
        <button className="pause" onClick={() => setPaused(!paused)}>
          {paused ? 'Play ocean' : 'Pause ocean'}
        </button>
      )}
    </section>
  );
}
