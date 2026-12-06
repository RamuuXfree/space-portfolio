import { ArrowUpRight } from 'lucide-react';
import { footerContent, personalInfo } from '../../data/content';

export type LegalTab = 'privacy' | 'terms' | 'cookie';

interface FooterProps {
  onOpenContact: () => void;
  onOpenLegal: (tab: LegalTab) => void;
}

export default function Footer({ onOpenContact, onOpenLegal }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#020305] py-14 sm:py-20">
      <div className="container-shell">
        {/* Closing CTA */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/[0.08] pb-12 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow-label">GET IN TOUCH</p>
            <h2
              className="mt-3 font-display font-semibold tracking-tight text-white"
              style={{ fontSize: 'var(--text-2xl)' }}
            >
              {footerContent.ctaPrompt}{' '}
              <button
                type="button"
                onClick={onOpenContact}
                className="hover-underline inline-flex items-center gap-2 text-accent"
              >
                <span>{footerContent.ctaButton}</span>
                <ArrowUpRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </h2>
          </div>

          <a
            href={`mailto:${personalInfo.email}`}
            className="text-sm font-medium text-white/65 transition-colors hover:text-white"
          >
            {personalInfo.email}
          </a>
        </div>

        {/* Bottom Meta Row */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>
            © {year} {personalInfo.fullName}. All rights reserved.
          </p>

          <nav aria-label="Legal and privacy" className="flex items-center gap-5">
            {footerContent.legalLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onOpenLegal(link.id)}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <p className="text-white/60">{footerContent.techCredit}</p>
        </div>
      </div>
    </footer>
  );
}
