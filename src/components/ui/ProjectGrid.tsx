import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { CompactProjectItem } from '../../data/content';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import ProjectPreviewFrame from './ProjectPreviewFrame';

interface ProjectGridProps {
  items: CompactProjectItem[];
}

export default function ProjectGrid({ items }: ProjectGridProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item, idx) => (
        <motion.article
          key={item.id}
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
          className={`glass-card group flex flex-col overflow-hidden ${
            item.isTodo ? 'border-dashed border-white/15' : ''
          }`}
        >
          {/* Thumbnail with zoom + overlay on hover */}
          <div className="relative h-44 w-full overflow-hidden border-b border-white/[0.08]">
            <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
              <ProjectPreviewFrame
                frame={{
                  id: `${item.id}-thumb`,
                  title: item.title,
                  caption: item.summary,
                  alt: `${item.title} preview`,
                  accent: item.accent,
                  layoutVariant: item.previewVariant,
                  isPlaceholder: true,
                }}
                projectTitle={item.category}
                compact
              />
            </div>

            <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-[#020305]/90 via-[#020305]/25 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="font-display text-xs font-medium tracking-wider uppercase text-accent">
                {item.isTodo ? 'Reserved slot in content.ts' : 'Inspect project'}
              </span>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-white/50">
                <span className="font-display tracking-wider uppercase text-accent/85">
                  {item.category}
                </span>
                <span className="tabular-nums">{item.year}</span>
              </div>

              <h3 className="mt-2.5 font-display text-lg font-semibold text-white">{item.title}</h3>

              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {item.summary}
              </p>
            </div>

            <div className="mt-5 border-t border-white/[0.07] pt-3.5">
              {item.url || item.githubUrl ? (
                <a
                  href={item.url || item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-underline font-display text-xs font-medium text-white/80 hover:text-accent"
                >
                  <span>View project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="text-xs text-amber-200/75">{item.todoNote}</span>
              )}
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
