import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BookOpen, Calendar, GraduationCap, MapPin, School } from 'lucide-react';
import { educationEntries, educationSection } from '../../data/content';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import SplitText from '../ui/SplitText';

function getAcademicIcon(id: string) {
  if (id.includes('btech')) {
    return GraduationCap;
  }
  if (id.includes('12th')) {
    return BookOpen;
  }
  return School;
}

export default function EducationSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.78', 'end 0.45'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="section-space relative border-t border-white/[0.06]"
    >
      <div className="container-shell">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Side: Eyebrow, Heading & Intro */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow-label">{educationSection.eyebrow}</p>

              <h2
                id="education-heading"
                className="mt-3 font-display font-semibold leading-[1.08] tracking-tight text-white"
                style={{ fontSize: 'var(--text-2xl)' }}
              >
                <SplitText text={educationSection.title} />
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                {educationSection.intro}
              </p>
            </div>
          </div>

          {/* Right Side: Vertical Academic Timeline */}
          <div ref={timelineRef} className="relative pl-8 sm:pl-11 lg:col-span-7">
            {/* Static track line */}
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-[13px] w-px bg-white/10 sm:left-[17px]"
            />

            {/* Animated scroll-progress highlight line */}
            {!reducedMotion && (
              <motion.div
                aria-hidden="true"
                style={{ scaleY: lineScaleY }}
                className="absolute top-3 bottom-3 left-[13px] w-px origin-top bg-gradient-to-b from-accent via-sky-300/70 to-accent-indigo/40 sm:left-[17px]"
              />
            )}

            <ol className="space-y-6">
              {educationEntries.map((entry, idx) => {
                const isCurrent = entry.status === 'pursuing';
                const Icon = getAcademicIcon(entry.id);

                return (
                  <motion.li
                    key={entry.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.52,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative"
                  >
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-6 -left-8 flex h-7 w-7 items-center justify-center rounded-full border sm:-left-11 sm:h-9 sm:w-9 ${
                        isCurrent
                          ? 'border-accent/60 bg-[#06111e] text-accent shadow-[0_0_20px_rgba(56,189,248,0.28)]'
                          : 'border-white/15 bg-[#060913] text-white/65'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </span>

                    {/* Education Card */}
                    <article
                      className={`glass-card p-6 sm:p-7 ${
                        isCurrent
                          ? 'border-accent/40 bg-white/[0.045] shadow-[0_16px_48px_rgba(0,0,0,0.48),0_0_32px_rgba(56,189,248,0.1)]'
                          : 'border-white/10'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-display text-xs font-medium tracking-wide text-accent">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{entry.period}</span>
                        </span>

                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-display text-[10px] font-medium tracking-[0.14em] uppercase ${
                            isCurrent
                              ? 'border-accent/40 bg-accent/12 text-accent'
                              : 'border-white/12 bg-white/[0.04] text-white/70'
                          }`}
                        >
                          {isCurrent ? 'Currently Pursuing' : 'Completed'}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-semibold text-white sm:text-xl">
                        {entry.qualification}
                      </h3>

                      <p className="mt-1.5 text-sm font-medium text-white/85 sm:text-base">
                        {entry.institution}
                      </p>

                      <p className="mt-2.5 flex items-center gap-1.5 text-xs text-white/60 sm:text-sm">
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0 text-accent/80"
                          aria-hidden="true"
                        />
                        <span>{entry.location}</span>
                      </p>
                    </article>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
