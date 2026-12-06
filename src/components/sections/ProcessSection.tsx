import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { processSection } from '../../data/content';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import ProcessStep from '../ui/ProcessStep';
import SplitText from '../ui/SplitText';

gsap.registerPlugin(ScrollTrigger);

interface ProcessSectionProps {
  onOpenContact: () => void;
}

export default function ProcessSection({ onOpenContact }: ProcessSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const els = stepRefs.current.filter(Boolean) as HTMLDivElement[];
    if (els.length === 0 || reducedMotion) return;

    const ctx = gsap.context(() => {
      els.forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const displayIndex = reducedMotion ? 0 : activeIndex;

  return (
    <section
      id="process"
      ref={containerRef}
      aria-labelledby="process-heading"
      className="section-space relative border-t border-white/[0.06]"
    >
      <div className="container-shell">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow-label">{processSection.eyebrow}</p>
              <h2
                id="process-heading"
                className="mt-3 font-display font-semibold leading-[1.08] tracking-tight text-white"
                style={{ fontSize: 'var(--text-2xl)' }}
              >
                <SplitText text={processSection.title} />
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                {processSection.subtitle}
              </p>

              {/* Step progress indicator pills */}
              <div className="mt-8 hidden lg:flex flex-col gap-2" aria-hidden="true">
                {processSection.steps.map((step, idx) => {
                  const active = idx === displayIndex;
                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => {
                        stepRefs.current[idx]?.scrollIntoView({
                          behavior: 'smooth',
                          block: 'center',
                        });
                      }}
                      className={`flex items-center gap-3 rounded-xl px-3.5 py-2 text-left transition-all ${
                        active
                          ? 'bg-accent/10 text-white border border-accent/30'
                          : 'text-white/45 hover:text-white/75 border border-transparent'
                      }`}
                    >
                      <span className="font-display text-xs tabular-nums text-accent">
                        {step.number}
                      </span>
                      <span className="font-display text-xs tracking-[0.16em] uppercase">
                        {step.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Scrolling Steps Column */}
          <div className="space-y-6 lg:col-span-7">
            {processSection.steps.map((step, idx) => (
              <div
                key={step.number}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
              >
                <ProcessStep step={step} isActive={idx === displayIndex} />
              </div>
            ))}
          </div>
        </div>

        {/* Pull-quote + CTA */}
        <div className="mt-16 rounded-3xl border border-white/10 bg-white/[0.02] p-8 sm:mt-20 sm:p-12">
          <blockquote
            className="max-w-4xl font-display font-medium leading-snug tracking-tight text-white"
            style={{ fontSize: 'var(--text-xl)' }}
          >
            &ldquo;{processSection.pullQuote}&rdquo;
          </blockquote>
          <div className="mt-6">
            <button
              type="button"
              onClick={onOpenContact}
              className="hover-underline font-display text-sm font-medium text-accent"
            >
              <span>{processSection.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
