interface ScrollProgressProps {
  progress: number;
}

export default function ScrollProgress({ progress }: ScrollProgressProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 z-[10000] h-[2px] bg-white/[0.04]"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-accent via-sky-300 to-accent-indigo shadow-[0_0_12px_rgba(56,189,248,0.55)]"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
