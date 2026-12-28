import React, {useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import {Menu, X} from 'lucide-react';
import {CLINIC_INFO, NAV_LINKS} from '../data/clinicData';
import {BrandMark} from './BrandMark';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Header({activeSection, onNavigate}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#20343D]/8 shadow-[0_6px_24px_-16px_rgba(32,52,61,0.22)]'
          : 'bg-white/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[72px] items-center justify-between gap-8">
          {/* Zone 1: Brand Logo & Single-Line Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="flex items-center gap-2.5 text-[#20343D] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B] focus-visible:ring-offset-2 rounded-lg"
            aria-label={`${CLINIC_INFO.name} Home`}
          >
            <BrandMark />
            <span className="font-display text-[17px] font-bold tracking-tight whitespace-nowrap shrink-0">
              {CLINIC_INFO.name}
            </span>
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B] focus-visible:ring-offset-2 rounded ${
                    isActive
                      ? 'text-[#087E8B]'
                      : 'text-[#20343D]/75 hover:text-[#087E8B]'
                  }`}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={
                        prefersReducedMotion
                          ? {duration: 0}
                          : {type: 'spring', stiffness: 420, damping: 34}
                      }
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#087E8B]"
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#appointment"
              onClick={(e) => handleLinkClick(e, 'appointment')}
              className="hidden sm:inline-flex items-center justify-center rounded-xl bg-[#087E8B] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#06636E] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B] focus-visible:ring-offset-2"
            >
              Book Appointment
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex lg:hidden items-center justify-center w-11 h-11 rounded-xl border border-[#20343D]/12 text-[#20343D] transition-colors hover:bg-[#F2FAFA] hover:text-[#087E8B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B]"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile Navigation"
            initial={
              prefersReducedMotion
                ? {opacity: 0}
                : {opacity: 0, y: -8}
            }
            animate={{opacity: 1, y: 0}}
            exit={
              prefersReducedMotion
                ? {opacity: 0}
                : {opacity: 0, y: -8}
            }
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="lg:hidden border-t border-[#20343D]/8 bg-white shadow-lg"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className={`flex items-center justify-between min-h-[44px] px-3 rounded-lg text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F2FAFA] text-[#087E8B]'
                        : 'text-[#20343D] hover:bg-[#F2FAFA] hover:text-[#087E8B]'
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                );
              })}
              <a
                href="#appointment"
                onClick={(e) => handleLinkClick(e, 'appointment')}
                className="mt-2 flex items-center justify-center min-h-[46px] rounded-xl bg-[#087E8B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#06636E]"
              >
                Book Appointment
              </a>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
