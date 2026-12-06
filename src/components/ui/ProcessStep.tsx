import type { ProcessStepItem } from '../../data/content';

interface ProcessStepProps {
  step: ProcessStepItem;
  isActive: boolean;
}

export default function ProcessStep({ step, isActive }: ProcessStepProps) {
  return (
    <article
      className={`glass-card p-6 sm:p-8 transition-all duration-300 ${
        isActive
          ? 'border-accent/45 bg-white/[0.05] shadow-[0_0_40px_rgba(56,189,248,0.12)]'
          : 'border-white/10 opacity-70'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span
            className={`font-display text-sm font-semibold tabular-nums transition-colors ${
              isActive ? 'text-accent' : 'text-white/45'
            }`}
          >
            {step.number}
          </span>
          <span className="h-px w-5 bg-white/15" aria-hidden="true" />
          <span className="font-display text-xs tracking-[0.2em] uppercase text-white/75">
            {step.label}
          </span>
        </div>

        {isActive && (
          <span className="rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-display text-[10px] tracking-widest uppercase text-accent">
            Active Stage
          </span>
        )}
      </div>

      <h3 className="mt-4 font-display text-xl font-semibold text-white sm:text-2xl">
        {step.title}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
        {step.description}
      </p>

      <div className="mt-5 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3">
        <span className="font-display text-[10px] font-semibold tracking-[0.2em] uppercase text-accent">
          You Get
        </span>
        <p className="mt-1 text-xs font-medium text-white/85 sm:text-sm">{step.deliverable}</p>
      </div>
    </article>
  );
}
