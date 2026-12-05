import { useEffect, useRef } from 'react';

export function useMousePositionRef() {
  const pos = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    let w = window.innerWidth || 1;
    let h = window.innerHeight || 1;

    const onResize = () => {
      w = window.innerWidth || 1;
      h = window.innerHeight || 1;
    };

    const onMove = (e: MouseEvent) => {
      pos.current.x = e.clientX / w;
      pos.current.y = e.clientY / h;
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return pos;
}
