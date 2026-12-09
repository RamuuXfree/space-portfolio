import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Island, Compass } from './ChartArt';
import { stops } from '../data/chart';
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

const start = [32, 65];
const docks = stops.map((stop) => stop.dock);
const curves = docks.map(([x, y], i) => {
  const [px, py] = i ? docks[i - 1] : start;
  return `M${px} ${py} C${px + 65} ${py + 20} ${x - 85} ${y - 40} ${x} ${y}`;
});
export function VoyageMap({ progress }: { progress: number }) {
  const path = useRef<SVGPathElement>(null),
    boat = useRef<SVGGElement>(null);
  const leg = Math.max(0, Math.ceil(progress) - 1),
    fraction = progress - leg;
  useLayoutEffect(() => {
    const p = path.current!;
    const length = p.getTotalLength(),
      distance = length * fraction;
    const a = p.getPointAtLength(distance),
      b = p.getPointAtLength(Math.min(length, distance + 1)),
      c = p.getPointAtLength(Math.max(0, distance - 1));
    document
      .querySelector('.mini-chart')
      ?.setAttribute('viewBox', [a.x - 65, a.y - 40, 130, 80].join(' '));
    boat.current?.setAttribute(
      'transform',
      `translate(${a.x} ${a.y}) rotate(${(Math.atan2(b.y - c.y, b.x - c.x) * 180) / Math.PI})`,
    );
  }, [leg, fraction]);
  return (
    <nav id="map" className="atlas" aria-label="Voyage map">
      <div className="atlas-title">
        <h2>Explore the map</h2>
        <Compass />
      </div>
      <svg viewBox="0 0 500 548" className="geography" aria-label="Island destinations">
        <g id="voyage-geography">
          <g fill="none">
            {curves.map((d, i) => (
              <g key={d}>
                <path d={d} stroke="#907f62" strokeDasharray="3 6" />
                <path
                  d={d}
                  stroke="#9c3028"
                  strokeWidth="3"
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset={1 - Math.max(0, Math.min(1, progress - i))}
                />
              </g>
            ))}
            <path ref={path} d={curves[leg]} />
          </g>
          {stops.map((s, i) => {
            const [x, y] = docks[i];
            return (
              <g key={s.id} transform={`translate(${x} ${y})`}>
                <a href={'#' + s.id} aria-label={s.label}>
                  <rect x={-82} y={-63} width={164} height={110} fill="transparent" />
                  <g transform="translate(-48 -68)">
                    <Island index={i} />
                  </g>
                  <foreignObject x="-83" y="4" width="166" height="48">
                    <span className={'island-name ' + (progress === i + 1 ? 'docked' : '')}>
                      {s.label}
                    </span>
                  </foreignObject>
                </a>
              </g>
            );
          })}
          <text pointerEvents="none" x="358" y="483" fill="#9c3028">
            ✕
          </text>
          <g ref={boat} pointerEvents="none">
            <path
              d="M-27 -5Q-20 0 -10 -3M-29 5Q-19 0 -10 4"
              fill="none"
              stroke="#688a87"
              opacity={fraction === 0 || fraction === 1 ? 0 : 1}
            />
            <path d="M-13 -5Q0 -10 15 0Q0 10 -13 5Z" fill="#75452b" stroke="#382e26" />
            <path d="M-6 -7Q3 -3 7 0L-6 7Q-2 0 -6 -7Z" fill="#fff1cd" />
          </g>
        </g>
      </svg>
    </nav>
  );
}
