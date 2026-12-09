import { memo, useEffect, useRef } from 'react';

export default memo(function SeaSurface({ paused }: { paused: boolean }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    function sync() {
      if (!el) return;
      if (!paused && !motion.matches && !document.hidden) {
        el.play().catch(() => {});
      } else {
        el.pause();
      }
    }
    sync();
    document.addEventListener('visibilitychange', sync);
    motion.addEventListener('change', sync);
    return () => {
      document.removeEventListener('visibilitychange', sync);
      motion.removeEventListener('change', sync);
    };
  }, [paused]);

  return (
    <div className="sea-surface" aria-hidden="true">
      <video
        ref={video}
        autoPlay={!paused}
        muted
        playsInline
        loop
        preload="auto"
        src="/media/shipwreck-bg.mp4"
      />
    </div>
  );
});
