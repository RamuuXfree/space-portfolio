import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import type { ProjectItem } from '../../data/content';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import ProjectPreviewFrame from './ProjectPreviewFrame';

interface ProjectRowProps {
  project: ProjectItem;
  index: number;
  onOpenPreview: (project: ProjectItem, initialFrame?: number) => void;
}

export default function ProjectRow({ project, index, onOpenPreview }: ProjectRowProps) {
  const reversed = index % 2 === 1;
  const reducedMotion = useReducedMotion();
  const stackRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !stackRef.current) return;
    const rect = stackRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 16, y: ny * 12 });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card overflow-hidden p-6 sm:p-8 lg:p-10"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Info Column */}
        <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-xs font-medium tracking-[0.18em] uppercase text-accent">
              {project.year}
            </span>
            <span className="text-white/30" aria-hidden="true">
              ·
            </span>
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-white/70"
              >
                {cat}
              </span>
            ))}
          </div>

          <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {project.title}
          </h3>

          <p className="mt-1.5 font-display text-xs tracking-wide uppercase text-white/50">
            {project.role}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
            {project.shortDescription}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span key={tech} className="chip-tag">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenPreview(project, 0)}
              className="btn-accent !py-2.5 !px-5 text-xs sm:text-sm"
            >
              <span>View case study</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost !py-2.5 !px-4 text-xs"
              aria-label={`${project.title} GitHub repository`}
            >
              <FiGithub className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost !py-2.5 !px-4 text-xs"
                aria-label={`${project.title} live website`}
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live</span>
              </a>
            ) : (
              project.liveTodo && (
                <span className="rounded-full border border-dashed border-white/15 px-3 py-2 text-[11px] text-white/45">
                  Live URL: TODO
                </span>
              )
            )}
          </div>
        </div>

        {/* 3-Image Preview Stack with Hover Parallax */}
        <div
          ref={stackRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`group relative lg:col-span-7 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
            {/* Primary Frame */}
            <button
              type="button"
              onClick={() => onOpenPreview(project, 0)}
              aria-label={`Inspect ${project.title} — ${project.previews[0].title} (1 of 3)`}
              className="relative h-56 w-full overflow-hidden rounded-2xl border border-white/10 text-left transition-transform duration-300 hover:border-accent/50 sm:col-span-8 sm:h-72"
              style={
                reducedMotion
                  ? undefined
                  : {
                      transform: `translate3d(${parallax.x * 0.45}px, ${parallax.y * 0.45}px, 0)`,
                    }
              }
            >
              <ProjectPreviewFrame frame={project.previews[0]} projectTitle={project.title} />
            </button>

            {/* Stacked Secondary Frames */}
            <div className="grid grid-cols-2 gap-3 sm:col-span-4 sm:grid-cols-1">
              {project.previews.slice(1).map((frame, subIdx) => (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => onOpenPreview(project, subIdx + 1)}
                  aria-label={`Inspect ${project.title} — ${frame.title} (${subIdx + 2} of 3)`}
                  className="relative h-28 w-full overflow-hidden rounded-2xl border border-white/10 text-left transition-transform duration-300 hover:border-accent/50 sm:h-[8.6rem]"
                  style={
                    reducedMotion
                      ? undefined
                      : {
                          transform: `translate3d(${parallax.x * (subIdx === 0 ? 0.8 : 1.1)}px, ${parallax.y * (subIdx === 0 ? 0.8 : 1.1)}px, 0)`,
                        }
                  }
                >
                  <ProjectPreviewFrame frame={frame} projectTitle={project.title} compact />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
