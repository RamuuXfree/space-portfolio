import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef(false);
  const lastHoverRef = useRef(false);
  const pos = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const raf = useRef(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    let scaleCurrent = 1;
    let scaleTarget = 1;

    const tick = () => {
      raf.current = 0;

      const dx = pos.current.x - ring.current.x;
      const dy = pos.current.y - ring.current.y;
      ring.current.x += dx * 0.16;
      ring.current.y += dy * 0.16;

      scaleTarget = hoverRef.current ? 1.43 : 1;
      scaleCurrent += (scaleTarget - scaleCurrent) * 0.2;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x - 3}px, ${pos.current.y - 3}px, 0)`;
        if (hoverRef.current !== lastHoverRef.current) {
          dotRef.current.style.background = hoverRef.current ? '#7C6AE8' : 'rgba(255,255,255,0.9)';
        }
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x - 14}px, ${ring.current.y - 14}px, 0) scale(${scaleCurrent})`;
        if (hoverRef.current !== lastHoverRef.current) {
          ringRef.current.style.borderColor = hoverRef.current
            ? 'rgba(124,106,232,0.5)'
            : 'rgba(255,255,255,0.2)';
        }
      }

      lastHoverRef.current = hoverRef.current;

      const settled =
        Math.abs(dx) < 0.15 &&
        Math.abs(dy) < 0.15 &&
        Math.abs(scaleTarget - scaleCurrent) < 0.01;

      if (!settled && document.visibilityState === 'visible') {
        raf.current = requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!raf.current && document.visibilityState === 'visible') {
        raf.current = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: MouseEvent) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      schedule();
    };

    const onOver = (e: MouseEvent) => {
      const el = e.target as Element | null;
      const nextHover = !!el?.closest('a, button, [role="button"], input, textarea');
      if (nextHover !== hoverRef.current) {
        hoverRef.current = nextHover;
        schedule();
      }
    };

    const onVisibility = () => {
      if (document.visibilityState !== 'visible' && raf.current) {
        cancelAnimationFrame(raf.current);
        raf.current = 0;
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      document.removeEventListener('visibilitychange', onVisibility);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-[99999]"
        style={{
          transform: 'translate3d(-100px, -100px, 0)',
          boxShadow: '0 0 6px rgba(255,255,255,0.4)',
        }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-7 h-7 rounded-full pointer-events-none z-[99998]"
        style={{
          transform: 'translate3d(-100px, -100px, 0)',
          border: '1px solid rgba(255,255,255,0.2)',
          willChange: 'transform',
        }}
      />
    </>
  );
}
