import type { ProjectPreviewFrame as FrameData } from '../../data/content';

interface ProjectPreviewFrameProps {
  frame: FrameData;
  projectTitle: string;
  compact?: boolean;
  eager?: boolean;
  showCaptionBadge?: boolean;
}

export default function ProjectPreviewFrame({
  frame,
  projectTitle,
  compact = false,
  eager = false,
  showCaptionBadge = false,
}: ProjectPreviewFrameProps) {
  if (frame.imageSrc) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#070b14]">
        <img
          src={frame.imageSrc}
          alt={frame.alt}
          width={960}
          height={600}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#060913] p-3.5 sm:p-4 text-left select-none"
      aria-label={frame.alt}
    >
      {/* Ambient radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 82% 18%, ${frame.accent}24, transparent 58%)`,
        }}
      />

      {/* Simulated browser window bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/10" />
        </div>
        <span className="truncate pl-3 font-display text-[10px] tracking-[0.16em] uppercase text-white/45">
          {projectTitle}
        </span>
      </div>

      {/* Layout mockup body by variant */}
      <div className="relative z-10 my-auto py-2.5">
        {frame.layoutVariant === 'learning' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="h-2.5 w-28 rounded-full bg-white/20" />
              <div
                className="h-4 w-16 rounded-full border border-white/15"
                style={{ backgroundColor: `${frame.accent}26` }}
              />
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="col-span-2 space-y-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] p-2.5">
                <div className="h-2 w-3/4 rounded-full bg-white/20" />
                <div className="h-1.5 w-full rounded-full bg-white/10" />
                <div className="h-1.5 w-5/6 rounded-full bg-white/10" />
              </div>
              <div className="space-y-1.5 rounded-lg border border-white/[0.08] bg-white/[0.02] p-2.5">
                <div
                  className="h-2 w-full rounded-full"
                  style={{ backgroundColor: `${frame.accent}55` }}
                />
                <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
              </div>
            </div>
          </div>
        )}

        {frame.layoutVariant === 'dashboard' && (
          <div className="grid grid-cols-4 gap-2">
            <div className="col-span-1 space-y-1.5 rounded-lg border border-white/[0.07] bg-white/[0.02] p-2">
              <div className="h-2 w-full rounded-full bg-white/15" />
              <div className="h-1.5 w-4/5 rounded-full bg-white/10" />
              <div className="h-1.5 w-3/4 rounded-full bg-white/10" />
            </div>
            <div className="col-span-3 space-y-2 rounded-lg border border-white/[0.08] bg-white/[0.03] p-2.5">
              <div className="grid grid-cols-3 gap-1.5">
                <div className="h-7 rounded bg-white/[0.05]" />
                <div className="h-7 rounded" style={{ backgroundColor: `${frame.accent}22` }} />
                <div className="h-7 rounded bg-white/[0.05]" />
              </div>
              <div className="h-2 w-2/3 rounded-full bg-white/15" />
            </div>
          </div>
        )}

        {frame.layoutVariant === 'cards' && (
          <div className="grid grid-cols-2 gap-2">
            {[0, 1].map((idx) => (
              <div
                key={idx}
                className="space-y-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] p-2.5"
              >
                <div
                  className="h-2 w-10 rounded-full"
                  style={{
                    backgroundColor: idx === 0 ? `${frame.accent}70` : 'rgba(255,255,255,0.2)',
                  }}
                />
                <div className="h-2 w-4/5 rounded-full bg-white/20" />
                <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
              </div>
            ))}
          </div>
        )}

        {frame.layoutVariant === 'mobile' && (
          <div className="flex items-center justify-center gap-3">
            <div className="w-24 space-y-1.5 rounded-xl border border-white/15 bg-white/[0.03] p-2">
              <div className="mx-auto h-1 w-6 rounded-full bg-white/20" />
              <div className="h-6 rounded-md" style={{ backgroundColor: `${frame.accent}24` }} />
              <div className="h-1.5 w-full rounded-full bg-white/10" />
            </div>
            <div className="flex-1 space-y-1.5">
              <div className="h-2 w-3/4 rounded-full bg-white/20" />
              <div className="h-1.5 w-full rounded-full bg-white/10" />
              <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
            </div>
          </div>
        )}

        {frame.layoutVariant === 'system' && (
          <div className="space-y-1.5 rounded-lg border border-white/[0.08] bg-white/[0.025] p-2.5">
            <div className="grid grid-cols-4 gap-2 border-b border-white/[0.06] pb-1.5">
              <div className="h-1.5 rounded-full bg-white/25" />
              <div className="h-1.5 rounded-full bg-white/20" />
              <div className="h-1.5 rounded-full bg-white/20" />
              <div
                className="h-1.5 rounded-full"
                style={{ backgroundColor: `${frame.accent}66` }}
              />
            </div>
            <div className="grid grid-cols-4 gap-2 pt-0.5">
              <div className="h-1.5 rounded-full bg-white/10" />
              <div className="h-1.5 rounded-full bg-white/10" />
              <div className="h-1.5 rounded-full bg-white/10" />
              <div className="h-1.5 rounded-full bg-white/15" />
            </div>
          </div>
        )}

        {frame.layoutVariant === 'code' && (
          <div className="space-y-1.5 rounded-lg border border-white/[0.08] bg-[#04070e] p-2.5 font-mono">
            <div className="flex items-center gap-2">
              <span
                className="h-1.5 w-8 rounded-full"
                style={{ backgroundColor: `${frame.accent}85` }}
              />
              <span className="h-1.5 w-20 rounded-full bg-white/20" />
            </div>
            <div className="flex items-center gap-2 pl-3">
              <span className="h-1.5 w-14 rounded-full bg-white/15" />
              <span className="h-1.5 w-12 rounded-full bg-indigo-400/40" />
            </div>
            <div className="flex items-center gap-2 pl-3">
              <span className="h-1.5 w-24 rounded-full bg-white/10" />
            </div>
          </div>
        )}
      </div>

      {/* Footer label */}
      <div className="relative z-10 flex items-center justify-between gap-2 pt-1">
        <span
          className={`truncate font-display font-medium text-white/85 ${compact ? 'text-[11px]' : 'text-xs'}`}
        >
          {frame.title}
        </span>
        {showCaptionBadge && frame.isPlaceholder && (
          <span className="shrink-0 rounded-full border border-amber-300/25 bg-amber-300/10 px-2 py-0.5 text-[9px] tracking-wider uppercase text-amber-200/85">
            Preview Placeholder
          </span>
        )}
      </div>
    </div>
  );
}
