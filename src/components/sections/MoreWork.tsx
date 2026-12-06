import { moreWorkSection } from '../../data/content';
import ProjectGrid from '../ui/ProjectGrid';
import SplitText from '../ui/SplitText';

export default function MoreWork() {
  return (
    <section
      id="more-work"
      aria-labelledby="more-work-heading"
      className="section-space relative border-t border-white/[0.06]"
    >
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="eyebrow-label">{moreWorkSection.eyebrow}</p>
          <h2
            id="more-work-heading"
            className="mt-3 font-display font-semibold tracking-tight text-white"
            style={{ fontSize: 'var(--text-2xl)' }}
          >
            <SplitText text={moreWorkSection.title} />
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
            {moreWorkSection.subtitle}
          </p>
        </div>

        <div className="mt-10">
          <ProjectGrid items={moreWorkSection.items} />
        </div>
      </div>
    </section>
  );
}
