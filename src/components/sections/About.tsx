import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { FaXTwitter } from 'react-icons/fa6';
import { personalInfo, socialLinks } from '../../data/content';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import AboutDrawer from '../ui/AboutDrawer';
import SplitText from '../ui/SplitText';

function renderSocialIcon(id: string) {
  switch (id) {
    case 'github':
      return <FiGithub className="h-4 w-4" aria-hidden="true" />;
    case 'linkedin':
      return <FiLinkedin className="h-4 w-4" aria-hidden="true" />;
    case 'x':
      return <FaXTwitter className="h-4 w-4" aria-hidden="true" />;
    default:
      return <Mail className="h-4 w-4" aria-hidden="true" />;
  }
}

export default function About() {
  const reducedMotion = useReducedMotion();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-space relative border-t border-white/[0.06]"
    >
      <div className="container-shell">
        <div className="glass-card overflow-hidden p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Portrait Column */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4"
            >
              <div className="relative mx-auto aspect-[4/5] max-w-[18rem] overflow-hidden rounded-2xl border border-white/15 bg-[#060913] p-2 shadow-2xl">
                <img
                  src={personalInfo.portraitSrc}
                  alt={personalInfo.portraitAlt}
                  width={360}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-xl object-cover object-[50%_18%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-accent/20"
                />
              </div>
            </motion.div>

            {/* Bio & Socials Column */}
            <div className="lg:col-span-8">
              <p className="eyebrow-label">ABOUT</p>
              <h2
                id="about-heading"
                className="mt-3 font-display font-semibold tracking-tight text-white"
                style={{ fontSize: 'var(--text-2xl)' }}
              >
                <SplitText text={personalInfo.fullName} />
              </h2>
              <p className="mt-1.5 font-display text-sm font-medium text-accent sm:text-base">
                {personalInfo.role}
              </p>

              <div className="mt-6 space-y-4">
                {personalInfo.aboutBio.map((line, i) => (
                  <p
                    key={i}
                    className="text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base"
                  >
                    {line}
                  </p>
                ))}
              </div>

              {/* Social Links */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {socialLinks.map((social) =>
                  social.url ? (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} (${social.handle}) — opens in new tab`}
                      className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-medium text-white/80 transition-colors hover:border-accent/50 hover:bg-accent/10 hover:text-white"
                    >
                      {renderSocialIcon(social.id)}
                      <span>{social.label}</span>
                    </a>
                  ) : (
                    <span
                      key={social.id}
                      title={social.handle}
                      className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/15 bg-white/[0.015] px-4 py-2 text-xs text-white/45"
                    >
                      {renderSocialIcon(social.id)}
                      <span>{social.label} (TODO)</span>
                    </span>
                  ),
                )}
              </div>

              <div className="mt-8">
                <button type="button" onClick={() => setDrawerOpen(true)} className="btn-accent">
                  <span>Learn more about me</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AboutDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </section>
  );
}
