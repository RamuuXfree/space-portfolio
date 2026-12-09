import { useEffect, useState } from 'react';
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
import { Ocean, VoyageMap } from './components/Voyage';
import ContactForm from './components/ContactForm';
import SeaSurface from './components/SeaSurface';
import PortfolioNotes from './components/PortfolioNotes';

const projects = [
  selectedWorkSection.projects[0],
  selectedWorkSection.projects[2],
  selectedWorkSection.projects[1],
];
const aliases: Record<string, string[]> = {
  skills: ['approach', 'drawer-skills'],
  projects: ['works', 'more-work', 'project'],
};
function ProjectList() {
  return projects.map((p, i) => (
    <article className="project" id={p.id} key={p.id}>
      <img
        className="project-shot"
        src={`/media/${p.id}.jpg`}
        width="1280"
        height="820"
        loading="lazy"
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
}

function Portfolio() {
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(
    () => typeof window === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const current = stops[Math.floor(progress) - 1]?.id;
  useEffect(() => {
    function update() {
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
      let next = 0;
      for (const [i, s] of stops.entries()) {
        const section = document.getElementById(s.id)!;
        const top = section.getBoundingClientRect().top - offset;
        const travel = parseFloat(getComputedStyle(section).marginTop);
        if (top <= 1) next = i + 1;
        else if (top < travel) next = i + 1 - top / travel;
      }
      setProgress(next);
    }
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  const sections = {
    about: (
      <div className="bio">
        <img
          width="200"
          height="248"
          src={personalInfo.portraitSrc}
          alt={personalInfo.portraitAlt}
          loading="lazy"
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
  };
  return (
    <div className="voyage">
      <SeaSurface paused={paused} />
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
        <Ocean paused={paused} setPaused={setPaused} />
        <div className="journey">
          <VoyageMap progress={progress} />
          <div className="log">
            <div className="mobile-course">
              <a href="#map">Map ↑</a>
              <svg className="mini-chart" aria-hidden="true" viewBox="0 0 130 80">
                <use href="#voyage-geography" />
              </svg>
              <span>{stops[Math.min(5, Math.max(0, Math.ceil(progress) - 1))].label}</span>
            </div>
            {stops.map((s, i) => (
              <section key={s.id} id={s.id} className="entry" tabIndex={-1}>
                {aliases[s.id]?.map((a) => (
                  <span className="alias" id={a} key={a} />
                ))}
                <small className="marker">{i === 5 ? '×' : String(i + 1).padStart(2, '0')}</small>
                <h2>{s.label}</h2>
                {sections[s.id]}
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
  if (readingOnly) return <Portfolio />;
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
