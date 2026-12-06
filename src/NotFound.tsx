import { ArrowLeft } from 'lucide-react';
import { personalInfo } from './data/content';

export default function NotFound() {
  return (
    <main className="cosmic-nebula-bg relative flex min-h-[100dvh] flex-col items-center justify-center px-6 text-center">
      <div className="cosmic-grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 max-w-md space-y-5">
        <p className="eyebrow-label">404 · LOST IN ORBIT</p>
        <h1
          className="font-display font-bold tracking-tight text-white"
          style={{ fontSize: 'var(--text-3xl)' }}
        >
          Page not found
        </h1>
        <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
          The coordinates you entered don&apos;t map to a section in {personalInfo.fullName}&apos;s
          portfolio.
        </p>
        <a href="/" className="btn-accent">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return home</span>
        </a>
      </div>
    </main>
  );
}
