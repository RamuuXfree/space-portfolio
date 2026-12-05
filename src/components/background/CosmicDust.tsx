import { memo, useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cosmicRuntime } from '../../lib/cosmicRuntime';

interface CosmicDustProps {
  count?: number;
  mouseRef?: React.RefObject<{ x: number; y: number }>;
}

function CosmicDust({ count = 50, mouseRef }: CosmicDustProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let running = document.visibilityState === 'visible';

    const particles = Array.from({ length: count }, () => ({
      x: 0,
      y: 0,
      z: Math.random() * 0.6 + 0.4,
      size: Math.random() * 0.7 + 0.2,
      drift: (Math.random() - 0.5) * 0.06,
      rise: Math.random() * 0.03 + 0.015,
    }));

    const renderFrame = (advance: boolean) => {
      if (w === 0 || h === 0) return;

      const speed = cosmicRuntime.dustSpeed;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#b4c3e6';

      const px = ((mouseRef?.current.x ?? 0.5) - 0.5) * 10;
      const py = ((mouseRef?.current.y ?? 0.5) - 0.5) * 6;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const x = p.x + px * p.z;
        const y = p.y + py * p.z;
        const radius = p.size * p.z;

        ctx.globalAlpha = 0.06 + p.z * 0.1;
        const d = Math.max(0.8, radius * 2);
        ctx.fillRect(x - radius, y - radius, d, d);

        if (advance) {
          p.x += p.drift * speed;
          p.y -= p.rise * p.z * speed;
          if (p.y < 0) {
            p.y = h;
            p.x = Math.random() * w;
          }
          if (p.x < 0 || p.x > w) p.drift *= -1;
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      if (!running) return;
      renderFrame(true);
      raf = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (reduced || !running || raf) return;
      raf = requestAnimationFrame(loop);
    };

    const stopLoop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      if (w === 0 || h === 0) return;
      const maxDpr = w <= 768 ? 1.5 : 2;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (let i = 0; i < particles.length; i++) {
        particles[i].x = Math.random() * w;
        particles[i].y = Math.random() * h;
      }
      renderFrame(false);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    const onVisibility = () => {
      running = document.visibilityState === 'visible';
      if (running) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    if (!reduced && running) {
      startLoop();
    }

    return () => {
      stopLoop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [count, reduced, mouseRef]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-50"
      aria-hidden="true"
    />
  );
}

export default memo(CosmicDust);
