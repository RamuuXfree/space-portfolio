import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigationLinks, personalInfo } from '../../data/content';

interface NavbarProps {
  activeSection: string;
  scrolled: boolean;
  onNavigate: (href: string) => void;
  onOpenContact: () => void;
}

export default function Navbar({
  activeSection,
  scrolled,
  onNavigate,
  onOpenContact,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="fixed top-0 left-0 right-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto flex h-14 max-w-[76rem] items-center justify-between rounded-full px-3 sm:px-5 transition-all duration-300 ${
            scrolled
              ? 'glass-panel bg-[#050811]/85 border-white/15'
              : 'glass-panel bg-[#050811]/55 border-white/10'
          }`}
        >
          {/* Left: Avatar / Monogram Logo linking to top */}
          <a
            href="#intro"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#intro');
            }}
            className="flex items-center gap-2.5 rounded-full pr-2 text-left transition-opacity hover:opacity-90"
            aria-label={`${personalInfo.fullName} — back to top`}
          >
            <img
              src={personalInfo.avatarSrc}
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 rounded-full border border-white/20 object-cover object-top"
            />
            <span className="font-display text-sm font-semibold tracking-tight text-white">
              {personalInfo.firstName}
              <span className="text-accent">.</span>
            </span>
          </a>

          {/* Center: Anchor links with active-section highlight */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
            {navigationLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative rounded-full px-3.5 py-1.5 font-display text-xs font-medium tracking-wide transition-colors ${
                    isActive ? 'text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full border border-white/15 bg-white/[0.08]"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Availability pill + Let's Talk CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            {personalInfo.availability.available && (
              <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-3 py-1 text-[11px] font-medium text-emerald-300">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="status-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>{personalInfo.availability.label}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact();
              }}
              className="btn-accent !px-3.5 !py-1.5 text-xs"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white md:hidden"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen animated menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#020305]/95 px-6 pt-24 pb-10 backdrop-blur-2xl md:hidden"
          >
            <nav className="flex flex-col gap-3" aria-label="Mobile navigation links">
              {navigationLinks.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + idx * 0.05, duration: 0.35 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`flex items-baseline justify-between border-b border-white/10 py-4 font-display text-3xl font-semibold tracking-tight ${
                      isActive ? 'text-accent' : 'text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="text-xs font-normal tracking-widest text-white/40">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="space-y-4">
              {personalInfo.availability.available && (
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-3.5 py-1.5 text-xs font-medium text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>{personalInfo.availability.label}</span>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenContact();
                }}
                className="btn-accent w-full py-3.5 text-sm"
              >
                <span>Start a conversation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
