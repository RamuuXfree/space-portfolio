import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import {
  moreWorkSection,
  selectedWorkSection,
  type ProjectPreviewFrame as FrameData,
} from '../../data/content';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import ProjectPreviewFrame from '../ui/ProjectPreviewFrame';

interface OrbitCardItem {
  key: string;
  title: string;
  category: string;
  year: string;
  frame: FrameData;
}

interface OrbitingProjectCardsProps {
  active: boolean;
}

export default function OrbitingProjectCards({ active }: OrbitingProjectCardsProps) {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const [tabVisible, setTabVisible] = useState(() =>
    typeof document !== 'undefined' ? document.visibilityState === 'visible' : true,
  );

  useEffect(() => {
    const onVisibility = () => {
      setTabVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const orbitCards = useMemo<OrbitCardItem[]>(() => {
    const [hlt, localSathi, cms] = selectedWorkSection.projects;
    const realMore = moreWorkSection.items.filter((item) => !item.isTodo);

    const desktopPool: OrbitCardItem[] = [
      {
        key: `${hlt.id}-0`,
        title: hlt.title,
        category: hlt.categories[0] ?? 'EdTech',
        year: hlt.year,
        frame: hlt.previews[0],
      },
      {
        key: `${localSathi.id}-0`,
        title: localSathi.title,
        category: localSathi.categories[0] ?? 'Full Stack',
        year: localSathi.year,
        frame: localSathi.previews[0],
      },
      {
        key: `${cms.id}-0`,
        title: cms.title,
        category: cms.categories[0] ?? 'Web App',
        year: cms.year,
        frame: cms.previews[0],
      },
      {
        key: `${hlt.id}-1`,
        title: hlt.title,
        category: hlt.categories[1] ?? 'Open Source',
        year: hlt.year,
        frame: hlt.previews[1],
      },
      {
        key: `${localSathi.id}-1`,
        title: localSathi.title,
        category: localSathi.categories[1] ?? 'Marketplace',
        year: localSathi.year,
        frame: localSathi.previews[1],
      },
      ...(realMore[0]
        ? [
            {
              key: `${realMore[0].id}-0`,
              title: realMore[0].title,
              category: realMore[0].category,
              year: realMore[0].year,
              frame: {
                id: `${realMore[0].id}-orbit`,
                title: realMore[0].title,
                caption: realMore[0].summary,
                alt: `${realMore[0].title} preview`,
                accent: realMore[0].accent,
                layoutVariant: realMore[0].previewVariant,
                isPlaceholder: true,
              },
            },
          ]
        : [
            {
              key: `${cms.id}-1`,
              title: cms.title,
              category: cms.categories[1] ?? 'Institutional',
              year: cms.year,
              frame: cms.previews[1],
            },
          ]),
    ];

    return isMobile ? desktopPool.slice(0, 4) : desktopPool;
  }, [isMobile]);

  const total = orbitCards.length;
  const isAnimating = active && tabVisible;

  return (
    <div
      aria-hidden="true"
      className="orbit-scene pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden opacity-[0.44] sm:opacity-[0.55]"
      style={{
        maskImage: 'radial-gradient(ellipse 92% 82% at 50% 50%, black 45%, transparent 96%)',
        WebkitMaskImage: 'radial-gradient(ellipse 92% 82% at 50% 50%, black 45%, transparent 96%)',
      }}
    >
      <div
        className={`orbit-ring-3d h-72 w-72 sm:h-96 sm:w-96 ${
          isMobile ? 'orbit-ring-3d--mobile' : ''
        }`}
        style={
          {
            animationPlayState: isAnimating ? 'running' : 'paused',
            '--orbit-radius': isMobile ? '178px' : 'clamp(330px, 34vw, 520px)',
          } as CSSProperties
        }
      >
        {orbitCards.map((card, index) => {
          const angle = (360 / total) * index;
          return (
            <div
              key={card.key}
              className="orbit-card-3d h-28 w-44 sm:h-40 sm:w-64 md:h-44 md:w-72"
              style={{ '--card-angle': angle } as CSSProperties}
            >
              <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-sky-400/25 bg-[#060b16]/80 p-2 shadow-[0_12px_36px_rgba(0,0,0,0.55),0_0_24px_rgba(56,189,248,0.14)] backdrop-blur-md">
                <div className="mb-1.5 flex items-center justify-between px-1 text-[10px]">
                  <span className="truncate font-display font-medium tracking-wider uppercase text-accent/90">
                    {card.category}
                  </span>
                  <span className="shrink-0 font-display text-white/45">{card.year}</span>
                </div>
                <div className="min-h-0 flex-1 overflow-hidden rounded-xl">
                  <ProjectPreviewFrame frame={card.frame} projectTitle={card.title} compact />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
