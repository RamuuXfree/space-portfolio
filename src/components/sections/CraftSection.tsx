import { craftSection } from '../../data/content';
import CraftCard from '../ui/CraftCard';
import SplitText from '../ui/SplitText';

interface CraftSectionProps {
  onExploreProcess: () => void;
}

export default function CraftSection({ onExploreProcess }: CraftSectionProps) {
  return (
    <section
      id="approach"
      aria-labelledby="craft-heading"
      className="section-space relative border-t border-white/[0.06]"
    >
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="eyebrow-label">{craftSection.eyebrow}</p>
          <h2
            id="craft-heading"
            className="mt-3 font-display font-semibold tracking-tight text-white"
            style={{ fontSize: 'var(--text-3xl)' }}
          >
            <SplitText text={craftSection.title} />
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
            {craftSection.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {craftSection.cards.map((card, index) => (
            <CraftCard
              key={card.id}
              card={card}
              index={index}
              onExploreProcess={onExploreProcess}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
