import { memo, useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface OrbitalPathsProps {
  mouseRef?: React.RefObject<{ x: number; y: number }>;
}

function OrbitalPaths({ mouseRef }: OrbitalPathsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !containerRef.current) return;
    const el = containerRef.current;
    let raf = 0;

    const applyTilt = () => {
      raf = 0;
      const mx = mouseRef?.current.x ?? 0.5;
      const my = mouseRef?.current.y ?? 0.5;
      const tiltX = (mx - 0.5) * 4;
      const tiltY = (my - 0.5) * 3;
      el.style.transform = `perspective(1000px) rotateX(${tiltY}deg) rotateY(${tiltX}deg)`;
    };

    const onMove = () => {
      if (raf) return;
      raf = requestAnimationFrame(applyTilt);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
    };
  }, [reduced, mouseRef]);

  if (reduced) return null;

  return (
    <div
      ref={containerRef}
      className="orbital-paths absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden transition-transform duration-300 ease-out"
      aria-hidden="true"
    >
      <div className="orbital-ring orbital-ring--1" />
      <div className="orbital-ring orbital-ring--2" />
      <div className="orbital-ring orbital-ring--3 hidden md:block" />
    </div>
  );
}

export default memo(OrbitalPaths);
