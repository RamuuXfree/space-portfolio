import { memo, useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cosmicRuntime } from '../../lib/cosmicRuntime';

interface StarFieldProps {
  count?: number;
  mouseRef?: React.RefObject<{ x: number; y: number }>;
}

interface Star {
  x: number;
  y: number;
  z: number;
  r: number;
  opacity: number;
  phase: number;
  driftX: number;
}

function StarField({ count = 160, mouseRef }: StarFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isMobile = false;
    let stars: Star[] = [];
    let t = 0;
    let raf = 0;
    let lastDraw = 0;
    let running = document.visibilityState === 'visible';

    const buildStars = () => {
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 0.85 + 0.15,
        r: Math.random() * 1.2 + 0.25,
        opacity: Math.random() * 0.55 + 0.2,
        phase: Math.random() * Math.PI * 2,
        driftX: (Math.random() - 0.5) * 0.04,
      }));
    };

    const renderFrame = (advance: boolean, stepMult: number) => {
      if (width === 0 || height === 0) return;

      const driftMult = cosmicRuntime.starDrift * stepMult;
      if (advance) t += 0.012 * stepMult;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#ebf5ff';

      const mx = mouseRef?.current.x ?? 0.5;
      const my = mouseRef?.current.y ?? 0.5;
      const parallaxX = (mx - 0.5) * 14;
      const parallaxY = (my - 0.5) * 10;
      const driftSpeed = 0.045 * driftMult;

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        if (advance) {
          star.y -= driftSpeed * star.z;
          star.x += star.driftX * star.z * stepMult;
          if (star.y < -6) {
            star.y = height + 6;
            star.x = Math.random() * width;
          }
          if (star.x < -4) star.x = width + 4;
          else if (star.x > width + 4) star.x = -4;
        }

        const twinkle = Math.sin(t * 1.2 + star.phase) * 0.15 + 0.85;
        const px = star.x + parallaxX * star.z;
        const py = star.y + parallaxY * star.z;
        const radius = star.r * star.z;
        ctx.globalAlpha = star.opacity * twinkle;

        if (radius < 0.72) {
          const d = radius * 2;
          ctx.fillRect(px - radius, py - radius, d, d);
        } else {
          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      if (!running) return;
      // Throttle mobile canvas to ~30fps while preserving exact drift velocity
      const minInterval = isMobile ? 31 : 0;
      if (!lastDraw || now - lastDraw >= minInterval) {
        const stepMult = isMobile ? 2 : 1;
        lastDraw = now;
        renderFrame(true, stepMult);
      }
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
      width = rect.width;
      height = rect.height;
      if (width === 0 || height === 0) return;
      isMobile = width <= 768;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
      renderFrame(false, 1);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    const onVisibility = () => {
      running = document.visibilityState === 'visible';
      if (running) {
        lastDraw = 0;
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
      className="absolute inset-0 w-full h-full pointer-events-none starfield-canvas"
      aria-hidden="true"
    />
  );
}

export default memo(StarField);
