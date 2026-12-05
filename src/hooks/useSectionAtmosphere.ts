import { useEffect, useRef, useState } from 'react';
import {
  SECTION_IDS,
  type SectionId,
  sectionAtmospheres,
} from '../data/sectionAtmosphere';
import { cosmicRuntime, publishScrollProgress } from '../lib/cosmicRuntime';

export function useSectionAtmosphere() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [navSolid, setNavSolid] = useState(false);
  const ratiosRef = useRef<Partial<Record<SectionId, number>>>({});
  const activeRef = useRef<SectionId>('home');
  const navSolidRef = useRef(false);
  const docHeightRef = useRef(0);
  const rafRef = useRef(0);

  useEffect(() => {
    const atmosphere = sectionAtmospheres[activeSection];
    cosmicRuntime.starDrift = atmosphere.starDrift;
    cosmicRuntime.dustSpeed = atmosphere.dustSpeed;
  }, [activeSection]);

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let retryId = 0;
    let ticking = false;

    const measureDocHeight = () => {
      docHeightRef.current = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
    };

    const runUpdate = () => {
      ticking = false;
      const docHeight = docHeightRef.current;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;

      publishScrollProgress(progress);

      const nextSolid = progress > 0.015 || activeRef.current !== 'home';
      if (nextSolid !== navSolidRef.current) {
        navSolidRef.current = nextSolid;
        setNavSolid(nextSolid);
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      rafRef.current = requestAnimationFrame(runUpdate);
    };

    const onResize = () => {
      measureDocHeight();
      onScroll();
    };

    const setupObserver = () => {
      const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
        Boolean,
      ) as HTMLElement[];

      if (elements.length === 0) {
        retryId = window.setTimeout(setupObserver, 100);
        return;
      }

      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            ratiosRef.current[entry.target.id as SectionId] = entry.intersectionRatio;
          });

          let best: SectionId = 'home';
          let bestRatio = 0;
          for (const id of SECTION_IDS) {
            const ratio = ratiosRef.current[id] ?? 0;
            if (ratio > bestRatio) {
              bestRatio = ratio;
              best = id;
            }
          }
          if (bestRatio > 0 && best !== activeRef.current) {
            activeRef.current = best;
            setActiveSection(best);
            const nextSolid = cosmicRuntime.scrollProgress > 0.015 || best !== 'home';
            if (nextSolid !== navSolidRef.current) {
              navSolidRef.current = nextSolid;
              setNavSolid(nextSolid);
            }
          }
        },
        { threshold: [0, 0.25, 0.5, 0.75], rootMargin: '-18% 0px -32% 0px' },
      );

      elements.forEach((el) => observer!.observe(el));

      // Retry briefly if lazy-loaded sections haven't mounted yet
      if (elements.length < SECTION_IDS.length) {
        retryId = window.setTimeout(setupObserver, 200);
      }
    };

    measureDocHeight();
    resizeObserver = new ResizeObserver(() => {
      measureDocHeight();
      onScroll();
    });
    resizeObserver.observe(document.body);

    setupObserver();
    runUpdate();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      clearTimeout(retryId);
      cancelAnimationFrame(rafRef.current);
      observer?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return { activeSection, navSolid };
}
