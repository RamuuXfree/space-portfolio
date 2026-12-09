import { useEffect, useRef } from 'react';

// The two journals use the same water surface with different reflected light.
export function JournalWater({
  harbor,
  active,
  paused,
}: {
  harbor: boolean;
  active: boolean;
  paused: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null),
    phase = useRef(0);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext('2d');
    if (!ctx || !active) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const w = canvas.width,
      h = canvas.height;
    const pixels = ctx.createImageData(w, h);
    let frame = 0,
      last = 0,
      visible = false;
    function paint(now: number) {
      if (!ctx || !visible || document.hidden) return;
      if (!last || now - last >= 65) {
        const moving = !motion.matches && !paused;
        phase.current += moving && last ? Math.min(now - last, 120) / 1000 : 0;
        last = now;
        const t = phase.current;
        // Shade the slope of intersecting waves. Narrow high crests reflect the light;
        // broad troughs keep the surrounding water dark.
        const lamp = w * ((harbor ? 0.91 : 0.24) + 0.035 * Math.sin(t * 0.22));
        const lampHeight = h * (harbor ? 0.56 : 0.31);
        for (let y = 0; y < h; y++) {
          const v = y / h,
            depth = Math.log1p(3 * v) * 32;
          const drift = Math.sin(depth * 0.23 - t * 0.43);
          for (let x = 0; x < w; x++) {
            const swell = Math.sin(
              depth * 1.7 + x * 0.025 - t * 0.84 + Math.sin(x * 0.027 + t * 0.23),
            );
            const crossing = Math.sin(depth * 2.53 - x * 0.054 + t * 0.72 + 0.83 * swell);
            const ripple = Math.sin(depth * 5.15 + x * 0.11 - t * 1.22 + 1.65 * crossing);
            const slope = 0.53 * swell + 0.29 * crossing + 0.18 * ripple;
            const dx = (x - lamp - 9 * drift) / (34 + v * 42),
              dy = (y - lampHeight) / (h * 0.43);
            const glow = 1 / (1 + dx * dx + dy * dy);
            const glint = Math.max(0, (slope - 0.48) * 2);
            const shine = glow * (0.23 + 0.92 * glint * glint) + glint * 0.09;
            const shade = 7 * slope;
            const k = (y * w + x) * 4;
            pixels.data[k] = 12 + shade + shine * (harbor ? 143 : 67);
            pixels.data[k + 1] = 49 + shade * 1.4 + shine * (harbor ? 101 : 133);
            pixels.data[k + 2] = 61 + shade * 1.5 + shine * (harbor ? 51 : 117);
            pixels.data[k + 3] = 255;
          }
        }
        ctx.putImageData(pixels, 0, 0);
      }
      if (!paused && !motion.matches) frame = requestAnimationFrame(paint);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      last = 0;
      paint(performance.now());
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(canvas);
    motion.addEventListener('change', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener('change', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [harbor, active, paused]);
  return <canvas ref={ref} className="journal-water" width={320} height={280} aria-hidden="true" />;
}
