import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { APPLE_EASE } from '../lib/motion';

interface NavbarProps {
  onOpenAccess: () => void;
}

const NAV_LINKS = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'DPDP Coverage', href: '#dpdp-coverage' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onOpenAccess }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 h-16 border-b transition-[background-color,border-color,backdrop-filter] duration-200 ${
        scrolled
          ? 'border-black/[0.08] bg-[#F5F5F7]/85 backdrop-blur-md'
          : 'border-transparent bg-[#F5F5F7]/0'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1160px] items-center justify-between px-6 sm:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#337973]"
        >
          <img
            src="/brand/app-icon.svg"
            alt="DPDP Vault"
            className="h-8 w-8 rounded-lg shadow-sm"
          />
          <span className="flex items-baseline gap-1.5">
            <span className="text-[15px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
              DPDP Vault
            </span>
            <span className="hidden text-[12px] font-normal text-[#6E6E73] sm:inline">
              by VIGAM Labs
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] font-medium text-[#52555A] transition-colors duration-200 hover:text-[#1D1D1F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenAccess}
            className="hidden rounded-full bg-[#337973] px-4 py-1.5 text-[13.5px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#28625D] active:scale-[0.98] sm:inline-flex"
          >
            Book a walkthrough
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#1D1D1F] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" strokeWidth={1.75} /> : <Menu className="h-4 w-4" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: APPLE_EASE }}
            className="border-b border-black/[0.08] bg-[#F5F5F7]/95 px-6 py-4 backdrop-blur-md md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-1.5 text-[15px] font-medium text-[#1D1D1F] hover:bg-black/[0.04]"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 border-t border-black/[0.06] pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAccess();
                  }}
                  className="w-full rounded-full bg-[#337973] px-4 py-2 text-[13.5px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#28625D] active:scale-[0.98]"
                >
                  Book a walkthrough
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
