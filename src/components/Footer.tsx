import React from 'react';
import {ArrowUp} from 'lucide-react';
import {CLINIC_INFO} from '../data/clinicData';
import {BrandMark} from './BrandMark';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const FOOTER_LINKS = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About'},
  {id: 'services', label: 'Services'},
  {id: 'doctor', label: 'Doctor'},
  {id: 'contact', label: 'Contact'},
] as const;

export function Footer({onNavigate}: FooterProps) {
  const handleBackToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <footer className="bg-[#20343D] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1: Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-2.5 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#78DCC4] rounded-lg"
            >
              <BrandMark inverted />
              <span className="font-display text-lg font-bold tracking-tight">
                {CLINIC_INFO.name}
              </span>
            </a>

            <p className="text-sm leading-[1.7] text-white/75 max-w-sm">
              Private dental clinic providing general and advanced dental care
              under the supervision of {CLINIC_INFO.doctorName} (
              {CLINIC_INFO.qualifications}).
            </p>

            <p className="text-sm text-[#B8E8E8]">{CLINIC_INFO.location}</p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-sm text-white/75 hover:text-[#78DCC4] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <span className="text-white/50">Phone: </span>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="hover:text-[#78DCC4] transition-colors tabular-nums"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <span className="text-white/50">Email: </span>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="hover:text-[#78DCC4] transition-colors break-all"
                >
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li className="pt-1">
                <p className="text-white/50">Working Hours</p>
                <p className="text-white/85 tabular-nums mt-0.5">
                  {CLINIC_INFO.hoursSummary}
                </p>
                <p className="text-white/65 text-xs mt-0.5">
                  Sunday: {CLINIC_INFO.sundayStatus}
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-white/65 text-center sm:text-left">
            Copyright © 2026 {CLINIC_INFO.name}. All Rights Reserved.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-white/85 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#78DCC4]"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
