import { useEffect, useState } from 'react';
import { ArrowUpRight, Map as MapIcon, Navigation } from 'lucide-react';
import {
  educationEntries,
  experienceEntries,
  personalInfo,
  selectedWorkSection,
  skillGroups,
  socialLinks,
} from './data/content';
import { stops, social } from './data/chart';
import { Compass, Island } from './components/ChartArt';
import ContactForm from './components/ContactForm';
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
function firstVoyage() {
  try {
    const first =
      !sessionStorage.getItem('chart-opened') && !location.hash && location.pathname === '/';
    sessionStorage.setItem('chart-opened', '1');
    return first;
  } catch {
    return false;
  }
}
const opening = firstVoyage();

function Chart() {
  return (
    <nav id="map" className="chart" aria-labelledby="chart-title">
      <div className="chart-heading">
        <div>
          <small>Portfolio chart</small>
          <h2 id="chart-title">Explore the map</h2>
        </div>
        <div className="north">
          <span>N</span>
          <Compass size={56} />
        </div>
      </div>
      <div className="plot">
        <svg
          className="course"
          viewBox="0 0 1200 192"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            pathLength="1"
            d="M100 92 C180 100 225 45 300 54 S420 98 500 92 S625 45 700 54 S820 100 900 92 S1025 45 1100 54"
          />
        </svg>
        <ol>
          {stops.map((stop, i) => (
            <li key={stop.id}>
              <a href={'#' + stop.id}>
                <Island index={i} />
                <span className="stop-title">
                  <em>{String(i + 1).padStart(2, '0')}</em>
                  {stop.label}
                </span>
                <span className="preview">{stop.preview}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <div className="map-key">
        <span className="sample" /> Voyage route <span className="cross">×</span> Final port
      </div>
    </nav>
  );
}

function ProjectList() {
  return projects.map((p, i) => (
    <article className="project" id={p.id} key={p.id}>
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
  const [current, setCurrent] = useState('');
  useEffect(() => {
    function update() {
      const id = stops
        .filter(
          (s) =>
            (document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity) <
            Math.max(120, innerHeight * 0.3),
        )
        .at(-1)?.id;
      setCurrent(id ?? '');
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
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
    <div className={opening ? 'opening' : ''}>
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
        <div className="waters">
          <section id="intro" className="hero">
            <img
              src="/straw-hat.svg"
              className="hat"
              alt="Woven straw hat with a crimson band"
              width="236"
              height="131"
            />
            <h1>{personalInfo.fullName}</h1>
            <p>{personalInfo.role}</p>
            <div className="hero-actions">
              <a className="button light" href="#map">
                <Navigation size={15} /> Explore the map
              </a>
              <a className="button outline" href="#projects">
                View projects <ArrowUpRight size={15} />
              </a>
            </div>
          </section>
          <Chart />
        </div>
        <div className="log">
          {stops.map((s, i) => (
            <section key={s.id} id={s.id} className="entry">
              {aliases[s.id]?.map((a) => (
                <span className="alias" id={a} key={a} />
              ))}
              <small className="marker">{i === 5 ? '×' : String(i + 1).padStart(2, '0')}</small>
              <h2>{s.label}</h2>
              {sections[s.id]}
            </section>
          ))}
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
export default function App() {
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
