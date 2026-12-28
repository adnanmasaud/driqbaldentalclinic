import React from 'react';
import {Calendar, Phone} from 'lucide-react';
import {CLINIC_INFO} from '../data/clinicData';
import {Reveal} from './Reveal';

interface FinalCtaSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function FinalCtaSection({onNavigate}: FinalCtaSectionProps) {
  return (
    <section className="bg-white pb-16 sm:pb-20 lg:pb-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-[#087E8B] px-6 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20 text-center">
            {/* Soft aqua decorative geometry */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full bg-[#B8E8E8]/20 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-[#78DCC4]/20 blur-2xl"
            />

            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-[clamp(1.85rem,3.6vw,2.85rem)] font-bold tracking-tight text-white leading-[1.15]">
                Ready to Give Your Smile the Care It Deserves?
              </h2>
              <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.68] text-white/88 max-w-xl mx-auto">
                Connect with {CLINIC_INFO.name} and take the next step towards
                better oral health.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="#appointment"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('appointment');
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-[#087E8B] whitespace-nowrap transition-all duration-200 hover:bg-[#F2FAFA] hover:-translate-y-0.5 shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#087E8B]"
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Book Your Appointment</span>
                </a>

                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-white/20 tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
