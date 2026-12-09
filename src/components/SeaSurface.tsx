import { useEffect, useRef } from 'react';

export default function SeaSurface({ paused }: { paused: boolean }) {
  const surface = useRef<HTMLCanvasElement>(null);
  const phase = useRef(0);
  useEffect(() => {
    const canvas = surface.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0,
      last = 0;
    function paint(now: number) {
      if (!ctx) return;
      cancelAnimationFrame(frame);
      const moving = !paused && !motion.matches && !document.hidden;
      const mobile = innerWidth <= 800;
      if (now - last >= (mobile ? 65 : 42) || !last || !moving) {
        phase.current += moving && last ? Math.min(now - last, 100) / 1000 : 0;
        last = now;
        const t = phase.current,
          w = canvas.width,
          h = canvas.height;
        ctx.clearRect(0, 0, w, h);
        const rows = mobile ? 18 : 34;
        for (let row = 0; row < rows; row++) {
          const depth = (row + 1) / rows;
          const y = h * (0.57 + 0.46 * depth * depth);
          const amp = 0.35 + 4 * depth * depth;
          const wavelength = 21 + depth * 58;
          const crest = (x: number) =>
            y +
            amp *
              (Math.sin(x / wavelength + t * (0.32 + depth) + row * 0.55) +
                0.36 * Math.sin(x / 27 - t * 0.59 + row));
          for (let x = -35; x < w; x += mobile ? 96 : 72) {
            const left = x + 22 * Math.sin(row * 2.3 + x + t * 0.18);
            const gleam = Math.exp(-Math.pow((left - w * 0.75) / (70 + 100 * depth), 2));
            ctx.beginPath();
            for (let dx = 0; dx <= 28 + depth * 20; dx += 4) {
              if (!dx) ctx.moveTo(left, crest(left));
              else ctx.lineTo(left + dx, crest(left + dx));
            }
            ctx.lineWidth = 0.5 + depth * 1.7;
            ctx.strokeStyle = 'rgba(211,239,236,' + (0.09 + gleam * 0.35 + depth * 0.13) + ')';
            ctx.stroke();
          }
        }
      }
      if (moving) frame = requestAnimationFrame(paint);
    }
    function resume() {
      last = 0;
      paint(performance.now());
    }
    resume();
    document.addEventListener('visibilitychange', resume);
    motion.addEventListener('change', resume);
    window.addEventListener('resize', resume);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', resume);
      motion.removeEventListener('change', resume);
      window.removeEventListener('resize', resume);
    };
  }, [paused]);
  return (
    <div className="sea-surface" aria-hidden="true">
      <canvas ref={surface} width={800} height={500} />
    </div>
  );
}
