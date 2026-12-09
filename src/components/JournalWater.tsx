import { memo, useEffect, useRef } from 'react';

// Lightweight GPU-friendly water reflection canvas replacing the heavy per-pixel CPU loop.
export const JournalWater = memo(function JournalWater({
  harbor,
  active,
  paused,
}: {
  harbor: boolean;
  active: boolean;
  paused: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const phase = useRef(0);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !active) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const w = canvas.width;
    const h = canvas.height;
    let frame = 0;
    let last = 0;
    let visible = false;

    function paint(now: number) {
      if (!ctx || !visible || document.hidden) return;
      const moving = !motion.matches && !paused;
      if (!last || now - last >= 42) {
        phase.current += moving && last ? Math.min(now - last, 100) / 1000 : 0;
        last = now;
        const t = phase.current;

        const base = ctx.createLinearGradient(0, 0, 0, h);
        base.addColorStop(0, '#0c313d');
        base.addColorStop(1, '#08232d');
        ctx.fillStyle = base;
        ctx.fillRect(0, 0, w, h);

        const lampX = w * ((harbor ? 0.88 : 0.24) + 0.03 * Math.sin(t * 0.35));
        const lampY = h * (harbor ? 0.52 : 0.32);
        const glow = ctx.createRadialGradient(lampX, lampY, 6, lampX, lampY, w * 0.55);
        glow.addColorStop(0, harbor ? 'rgba(245, 200, 120, 0.22)' : 'rgba(103, 215, 224, 0.2)');
        glow.addColorStop(1, 'rgba(12, 49, 61, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        ctx.lineCap = 'round';
        for (let row = 0; row < 14; row++) {
          const depth = (row + 1) / 14;
          const y = h * (0.12 + 0.82 * depth);
          const amp = 1.2 + depth * 2.2;
          const speed = 0.6 + depth * 0.55;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 24) {
            const wy =
              y +
              Math.sin(x * 0.03 + t * speed + row * 0.8) * amp +
              Math.cos(x * 0.06 - t * 0.45 + row) * (amp * 0.4);
            if (x === 0) ctx.moveTo(x, wy);
            else ctx.lineTo(x, wy);
          }
          ctx.lineWidth = 0.7 + depth * 1.1;
          ctx.strokeStyle = harbor
            ? `rgba(245, 215, 155, ${0.04 + depth * 0.08})`
            : `rgba(145, 225, 232, ${0.04 + depth * 0.08})`;
          ctx.stroke();
        }
      }
      if (moving) frame = requestAnimationFrame(paint);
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
});
