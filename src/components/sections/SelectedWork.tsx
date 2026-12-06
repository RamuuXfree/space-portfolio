import { selectedWorkSection, type ProjectItem } from '../../data/content';
import ProjectRow from '../ui/ProjectRow';
import SplitText from '../ui/SplitText';

interface SelectedWorkProps {
  onOpenPreview: (project: ProjectItem, initialFrame?: number) => void;
}

export default function SelectedWork({ onOpenPreview }: SelectedWorkProps) {
  return (
    <section
      id="works"
      aria-labelledby="selected-work-heading"
      className="section-space relative border-t border-white/[0.06]"
    >
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="eyebrow-label">{selectedWorkSection.eyebrow}</p>
          <h2
            id="selected-work-heading"
            className="mt-3 font-display font-semibold tracking-tight text-white"
            style={{ fontSize: 'var(--text-3xl)' }}
          >
            <SplitText text={selectedWorkSection.title} />
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
            {selectedWorkSection.subtitle}
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {selectedWorkSection.projects.map((project, index) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={index}
              onOpenPreview={onOpenPreview}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
