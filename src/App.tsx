import { memo, useCallback, useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { ArrowUpRight, Map as MapIcon } from 'lucide-react';
import {
  educationEntries,
  experienceEntries,
  personalInfo,
  selectedWorkSection,
  skillGroups,
  socialLinks,
} from './data/content';
import { stops, social } from './data/chart';
import { Compass } from './components/ChartArt';
import DockingChart from './components/DockingChart';
import type { Passage } from './components/archipelago';
import { Ocean } from './components/Voyage';
import ContactForm from './components/ContactForm';
import type { Scene } from './components/SceneVideo';
import { prefersStillArtwork, watchMediaPreferences } from './data/mediaPreferences';
import SeaSurface from './components/SeaSurface';
import PortfolioNotes from './components/PortfolioNotes';
import CinematicIntro from './components/CinematicIntro';

const projects = [
  selectedWorkSection.projects[0],
  selectedWorkSection.projects[2],
  selectedWorkSection.projects[1],
];
const aliases: Record<string, string[]> = {
  skills: ['approach', 'drawer-skills'],
  projects: ['works', 'more-work', 'project'],
};

const stopVideos: Partial<Record<(typeof stops)[number]['id'], Scene>> = {
  education: 'lone-samurai-at-sunset',
  projects: 'katana-edge-warrior',
  contact: 'contact-background',
};

const pageUnfoldMs = 1700;

const ProjectList = memo(function ProjectList() {
  return projects.map((p, i) => (
    <article className="project" id={p.id} key={p.id}>
      <img
        className="project-shot"
        src={`/media/${p.id}.jpg`}
        width="1280"
        height="820"
        loading="lazy"
        decoding="async"
        alt={p.title + ' homepage'}
      />
      <small>
        {p.year} · {p.categories.slice(0, 2).join(' / ')}
      </small>
      <h3>{p.title}</h3>
      <b>{p.role}</b>
      <p>{p.overview}</p>
      <ul>
        {p.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <p className="stack">{p.technologies.join(' · ')}</p>
      <div className="actions">
        <a href={p.githubUrl}>Repository ↗</a>
        {p.liveUrl ? <a href={p.liveUrl}>Live site ↗</a> : <span>Live demo coming soon</span>}
      </div>
      {i === 0 &&
        experienceEntries.map((e) => (
          <aside id="experience" key={e.id}>
            <span id="drawer-experience" />
            <h4>Experience</h4>
            <p>
              {e.role} · {e.organization} · {e.period}
            </p>
            <ul>
              {e.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </aside>
        ))}
    </article>
  ));
});

function Portfolio({ readingOnly = false }: { readingOnly?: boolean }) {
  const [showIntro, setShowIntro] = useState(() => !readingOnly);
  const [passage, setPassage] = useState<Passage>({ progress: 0, leaf: 0, index: 0 });
  const [dimensional, setDimensional] = useState(false);
  const { progress } = passage;
  const paused = useSyncExternalStore(watchMediaPreferences, prefersStillArtwork, () => true);
  const [view, setView] = useState({ hero: readingOnly, near: false, map: false });
  const current = stops[Math.floor(progress) - 1]?.id;

  const handleIntroComplete = useCallback(() => setShowIntro(false), []);
  const handleChartReady = useCallback((value: boolean) => setDimensional(value), []);

  useEffect(() => {
    const chart = document.querySelector<HTMLElement>('.harbor-chart')!;
    const journey = document.querySelector<HTMLElement>('.dock-journey')!;
    const header = document.querySelector<HTMLElement>('.voyage header')!;
    const stopSections = stops.map((stop) => document.getElementById(stop.id)!);

    let cachedOffset = 76;
    let cachedGaps = stopSections.map(() => 370);
    let lastNavHeight = -1;
    let lastChartHeight = -1;
    let pendingRaf = 0;
    let unfoldRaf = 0;
    let lastPaint = 0;
    let target: Passage = { progress: 0, leaf: 0, index: 0 };
    let displayed: Passage | undefined;

    function paintPassage(now: number) {
      unfoldRaf = 0;
      const start = displayed?.index === target.index ? displayed.leaf : 0;
      // The scroll position sets the limit. A flick can move the boat straight
      // to a dock, while the sheet still has time to unfold from that island.
      const leaf =
        dimensional && displayed
          ? Math.min(target.leaf, start + Math.max(0, now - lastPaint) / pageUnfoldMs)
          : target.leaf;
      lastPaint = now;
      if (
        displayed?.index !== target.index ||
        displayed.progress !== target.progress ||
        displayed.leaf !== leaf
      ) {
        displayed = { ...target, leaf };
        setPassage(displayed);
      }
      if (leaf < target.leaf) unfoldRaf = requestAnimationFrame(paintPassage);
    }

    function measure() {
      const navHeight = header.offsetHeight;
      if (navHeight !== lastNavHeight) {
        lastNavHeight = navHeight;
        document.documentElement.style.setProperty('--voyage-nav-height', navHeight + 'px');
      }
      const chartHeight = chart.offsetHeight;
      if (chartHeight !== lastChartHeight) {
        lastChartHeight = chartHeight;
        document.documentElement.style.setProperty('--flat-map-height', chartHeight + 'px');
      }
      cachedOffset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 76;
      cachedGaps = stopSections.map(
        (section) => parseFloat(getComputedStyle(section).marginTop) || 0,
      );
      // Sail to the first dock as the stacked chart enters the viewport.
      if (matchMedia('(max-width: 800px)').matches) cachedGaps[0] = chartHeight / 2;
      update();
    }

    function update() {
      pendingRaf = 0;
      const bounds = journey.getBoundingClientRect();
      // Anchor offsets can leave a strip of the hero above the map on phones.
      const hero = bounds.top > innerHeight / 2;
      const map = bounds.top < innerHeight && bounds.bottom > 0;
      const near = map || (scrollY > 0 && bounds.top < innerHeight + 240 && bounds.bottom > 0);
      setView((last) =>
        last.hero === hero && last.map === map && last.near === near ? last : { hero, map, near },
      );
      let state: Passage = { progress: 0, leaf: 0, index: 0 };
      for (let i = 0; i < stopSections.length; i++) {
        const rect = stopSections[i].getBoundingClientRect();
        const delta = cachedOffset - rect.top;
        const gap = cachedGaps[i];
        const opening = gap * 0.3,
          travel = gap * 0.48,
          closing = gap * 0.22;
        if (delta < -opening - travel) break;
        const nextProgress =
          i + (travel > 0 ? Math.max(0, Math.min(1, (delta + opening + travel) / travel)) : 1);
        let leaf = 0;
        if (nextProgress === i + 1) {
          leaf = opening > 0 ? Math.min(1, (delta + opening + 1) / opening) : 1;
        }
        if (i < stopSections.length - 1 && delta > rect.height) {
          leaf = closing > 0 ? Math.max(0, 1 - (delta - rect.height) / closing) : 0;
        }
        state = { index: i, progress: nextProgress, leaf };
      }
      target = state;
      if (!unfoldRaf) {
        lastPaint = performance.now();
        paintPassage(lastPaint);
      }
    }

    function scheduleUpdate() {
      if (pendingRaf) return;
      pendingRaf = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(measure);
    const viewport = window.visualViewport;
    function keyboardLayout() {
      const editing = document.activeElement?.matches('#contact input,#contact textarea');
      document.documentElement.toggleAttribute(
        'data-contact-keyboard',
        Boolean(editing && viewport && innerHeight - viewport.height > 120),
      );
    }
    viewport?.addEventListener('resize', keyboardLayout);
    document.addEventListener('focusin', keyboardLayout);
    observer.observe(document.body);
    observer.observe(header);
    observer.observe(chart);
    // Fragment navigation is applied after React mounts its anchor targets.
    const initialMeasure = requestAnimationFrame(measure);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      cancelAnimationFrame(initialMeasure);
      cancelAnimationFrame(pendingRaf);
      cancelAnimationFrame(unfoldRaf);
      viewport?.removeEventListener('resize', keyboardLayout);
      document.removeEventListener('focusin', keyboardLayout);
      document.documentElement.removeAttribute('data-contact-keyboard');
      observer.disconnect();
      document.documentElement.style.removeProperty('--voyage-nav-height');
      document.documentElement.style.removeProperty('--flat-map-height');
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', measure);
    };
  }, [dimensional]);

  const sections = useMemo(
    () => ({
      about: (
        <div className="bio">
          <img
            width="200"
            height="248"
            src={personalInfo.portraitSrc}
            alt={personalInfo.portraitAlt}
            loading="lazy"
            decoding="async"
          />
          <div>
            <h3>{personalInfo.fullName}</h3>
            {personalInfo.aboutBio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      ),
      education: (
        <ol className="timeline">
          {[...educationEntries].reverse().map((e) => (
            <li key={e.id}>
              <small>
                {e.period} · {e.status}
              </small>
              <h3>{e.qualification}</h3>
              <p>
                {e.institution}
                <br />
                {e.location}
              </p>
            </li>
          ))}
        </ol>
      ),
      skills: (
        <dl className="skills">
          {skillGroups.map((g) => (
            <div key={g.id}>
              <dt>{g.title}</dt>
              <dd>
                {g.skills.map((skill) => {
                  const project = projects.find((p) => p.technologies.includes(skill));
                  return project ? (
                    <a key={skill} href={'#' + project.id}>
                      {skill} ↗
                    </a>
                  ) : (
                    <span key={skill}>{skill}</span>
                  );
                })}
              </dd>
            </div>
          ))}
        </dl>
      ),
      projects: <ProjectList />,
      social: (
        <div className="postcard">
          <Compass size={66} />
          <div>
            <h3>{social.handle}</h3>
            <a href={social.url}>Open {social.label} ↗</a>
          </div>
        </div>
      ),
      contact: (
        <div className="contact-grid">
          <div className="channels">
            {socialLinks
              .filter((s) => s.url)
              .map((s) => (
                <a href={s.url} key={s.id}>
                  {s.id === 'email' ? s.handle : s.label + ' · ' + s.handle} ↗
                </a>
              ))}
          </div>
          <ContactForm />
        </div>
      ),
    }),
    [],
  );

  return (
    <div className="voyage">
      {showIntro && <CinematicIntro onComplete={handleIntroComplete} />}
      <SeaSurface
        paused={paused}
        scene={(current && stopVideos[current]) || 'drifting-away'}
        near={view.near || (!showIntro && view.hero)}
        visible={view.map}
      />
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <header>
        <div className="nav-inner">
          <a className="brand" href="#intro">
            <Compass size={32} /> Ramoo Kachhee
          </a>
          <nav aria-label="Main navigation">
            <a href="#map">
              <MapIcon size={16} /> Map
            </a>
            <span className="current">{stops.find((s) => s.id === current)?.label}</span>
            <a href="#projects">Projects</a>
            <a href="#contact">
              Contact <ArrowUpRight size={15} />
            </a>
          </nav>
        </div>
      </header>
      <main id="main-content">
        <Ocean visible={view.hero} paused={paused} />
        <div className={'journey dock-journey ' + (dimensional ? 'enhanced' : 'accessible')}>
          <div className="paper-flight" aria-hidden="true" />
          <DockingChart
            passage={passage}
            paused={paused}
            enabled={dimensional}
            introReady={!showIntro}
            onReady={handleChartReady}
          />
          <div className="log">
            {stops.map((s, i) => (
              <section
                key={s.id}
                id={s.id}
                className="entry"
                tabIndex={-1}
                data-open={!dimensional || (passage.index === i && passage.leaf >= 0.999)}
                data-fold={passage.index === i ? passage.leaf : 0}
                style={{ '--leaf': passage.index === i ? passage.leaf : 0 } as React.CSSProperties}
              >
                {aliases[s.id]?.map((a) => (
                  <span className="alias" id={a} key={a} />
                ))}
                <div
                  className="journal-content"
                  inert={dimensional && !(passage.index === i && passage.leaf >= 0.999)}
                >
                  <small className="marker">{i === 5 ? '×' : String(i + 1).padStart(2, '0')}</small>
                  <h2>{s.label}</h2>
                  {sections[s.id]}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <footer>
        <span>Ramoo Kachhee · Bhopal, India</span>
        <PortfolioNotes />
        <a href="#map">Back to map ↑</a>
      </footer>
    </div>
  );
}

export default function App({ readingOnly = false }: { readingOnly?: boolean } = {}) {
  if (readingOnly) return <Portfolio readingOnly />;
  if (location.pathname === '/contact' && !location.hash)
    return (
      <main className="standalone">
        <h1>Contact</h1>
        <ContactForm />
        <a href="/#map">Return to map</a>
      </main>
    );
  if (!['/', '/index.html', '/contact'].includes(location.pathname))
    return (
      <main className="standalone">
        <h1>Page not found</h1>
        <a href="/#map">Return to map</a>
      </main>
    );
  return <Portfolio />;
}
