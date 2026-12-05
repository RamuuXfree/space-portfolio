type ProgressListener = (progress: number) => void;
type ParallaxListener = (offsetY: number) => void;

export const cosmicRuntime = {
  starDrift: 1,
  dustSpeed: 1,
  scrollProgress: 0,
  progressListeners: new Set<ProgressListener>(),
  parallaxListeners: new Set<ParallaxListener>(),
};

export function publishScrollProgress(progress: number) {
  cosmicRuntime.scrollProgress = progress;
  cosmicRuntime.progressListeners.forEach((fn) => fn(progress));
  const parallaxY = progress * -55;
  cosmicRuntime.parallaxListeners.forEach((fn) => fn(parallaxY));
}

export function subscribeScrollProgress(fn: ProgressListener) {
  cosmicRuntime.progressListeners.add(fn);
  fn(cosmicRuntime.scrollProgress);
  return () => {
    cosmicRuntime.progressListeners.delete(fn);
  };
}

export function subscribeNebulaParallax(fn: ParallaxListener) {
  cosmicRuntime.parallaxListeners.add(fn);
  fn(cosmicRuntime.scrollProgress * -55);
  return () => {
    cosmicRuntime.parallaxListeners.delete(fn);
  };
}
