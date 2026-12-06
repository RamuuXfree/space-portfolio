import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function CustomCursor() {
  const isDesktopPointer = useMediaQuery('(pointer: fine) and (min-width: 1024px)');
  const reducedMotion = useReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!isDesktopPointer || reducedMotion) {
      root.classList.remove('has-custom-cursor');
      return;
    }

    root.classList.add('has-custom-cursor');

    const pointer = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let isHovering = false;
    let isVisible = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      isVisible = true;
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      isHovering = Boolean(
        target?.closest('a, button, [role="button"], input, textarea, [data-cursor="grow"]'),
      );
    };

    const onLeave = () => {
      isVisible = false;
    };

    const tick = () => {
      ring.x += (pointer.x - ring.x) * 0.16;
      ring.y += (pointer.y - ring.y) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.opacity = isVisible ? '1' : '0';
        dotRef.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%) scale(${isHovering ? 1.5 : 1})`;
      }

      if (ringRef.current) {
        ringRef.current.style.opacity = isVisible ? '1' : '0';
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${isHovering ? 1.65 : 1})`;
        ringRef.current.style.borderColor = isHovering
          ? 'rgba(56, 189, 248, 0.75)'
          : 'rgba(255, 255, 255, 0.25)';
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      root.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [isDesktopPointer, reducedMotion]);

  if (!isDesktopPointer || reducedMotion) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[99999] h-2 w-2 rounded-full bg-accent opacity-0 transition-[background-color] duration-150 will-change-transform"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[99998] h-8 w-8 rounded-full border border-white/25 opacity-0 transition-[border-color] duration-200 will-change-transform"
      />
    </>
  );
}
