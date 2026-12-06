import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, FileText, GraduationCap, MapPin, Sparkles, X } from 'lucide-react';
import { educationEntries, experienceEntries, personalInfo, skillGroups } from '../../data/content';

interface AboutDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function AboutDrawer({ open, onClose }: AboutDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="about-drawer-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[95] flex justify-end bg-[#020305]/80 backdrop-blur-md"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-white/12 bg-[#050812] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="eyebrow-label">BACKGROUND &amp; CREDENTIALS</p>
                <h3
                  id="about-drawer-title"
                  className="mt-2 font-display text-2xl font-semibold text-white"
                >
                  {personalInfo.fullName}
                </h3>
                <p className="mt-1 text-sm text-white/60">
                  {personalInfo.role} · {personalInfo.location}
                </p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close background drawer"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-accent hover:text-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-7 space-y-9">
              {/* Experience */}
              <section aria-labelledby="drawer-experience">
                <div className="flex items-center gap-2 text-accent">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <h4
                    id="drawer-experience"
                    className="font-display text-xs font-semibold tracking-[0.2em] uppercase"
                  >
                    Experience
                  </h4>
                </div>

                <div className="mt-4 space-y-4">
                  {experienceEntries.map((exp) => (
                    <div
                      key={exp.id}
                      className="rounded-2xl border border-white/10 bg-white/[0.025] p-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <h5 className="font-display text-lg font-semibold text-white">
                            {exp.organization}
                          </h5>
                          <p className="text-xs font-medium text-accent">{exp.role}</p>
                        </div>
                        <span className="font-display text-xs text-white/50">{exp.period}</span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-white/70">{exp.overview}</p>

                      <ul className="mt-3 space-y-1.5">
                        {exp.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-xs text-white/65 sm:text-sm"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      {exp.url && (
                        <a
                          href={exp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 font-display text-xs font-medium text-accent hover:underline"
                        >
                          <span>Visit {exp.organization}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Education */}
              <section aria-labelledby="drawer-education">
                <div className="flex items-center gap-2 text-accent">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <h4
                    id="drawer-education"
                    className="font-display text-xs font-semibold tracking-[0.2em] uppercase"
                  >
                    Education
                  </h4>
                </div>

                <div className="mt-4 space-y-3">
                  {educationEntries.map((edu) => (
                    <div
                      key={edu.id}
                      className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-xs font-medium text-accent">
                          {edu.period}
                        </span>
                        <span className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-white/70">
                          {edu.status}
                        </span>
                      </div>
                      <h5 className="mt-2 font-display text-base font-semibold text-white">
                        {edu.institution}
                      </h5>
                      <p className="mt-1 text-sm text-white/75">{edu.qualification}</p>
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-white/50">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{edu.location}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Skills Matrix */}
              <section aria-labelledby="drawer-skills">
                <h4
                  id="drawer-skills"
                  className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-accent"
                >
                  Technical Stack
                </h4>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {skillGroups.map((group) => (
                    <div
                      key={group.id}
                      className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                    >
                      <h5 className="font-display text-sm font-medium text-white">{group.title}</h5>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {group.skills.map((skill) => (
                          <span key={skill} className="chip-tag">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Resume Link / TODO */}
              <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.015] p-4">
                {personalInfo.resumeUrl ? (
                  <a
                    href={personalInfo.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost w-full justify-center text-xs"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume (PDF)</span>
                  </a>
                ) : (
                  <p className="flex items-center gap-2 text-xs text-white/55">
                    <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>Resume PDF: TODO — Add resumeUrl in src/data/content.ts</span>
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
