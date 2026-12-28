import React from 'react';
import {motion, useReducedMotion} from 'framer-motion';
import {ArrowRight, Calendar, Clock, MapPin, Stethoscope} from 'lucide-react';
import {CLINIC_INFO, MEDIA_ASSETS} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({onNavigate}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    e.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#F2FAFA] via-white to-white pt-10 pb-14 lg:pt-14 lg:pb-20"
    >
      {/* Subtle architectural aqua gradient geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-[460px] w-[460px] rounded-full bg-[#B8E8E8]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[340px] w-[340px] rounded-full bg-[#78DCC4]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Core Headline & Credentials */}
          <motion.div
            className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-6"
            initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          >
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-[#087E8B] mb-4">
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{CLINIC_INFO.locationShort}</span>
              <span aria-hidden="true" className="text-[#087E8B]/45">
                ·
              </span>
              <span className="text-[#20343D]/70">{CLINIC_INFO.clinicType}</span>
            </p>

            <h1 className="font-display font-extrabold tracking-tight text-[#20343D] leading-[1.08] text-[clamp(2.35rem,4.3vw,3.8rem)] max-w-xl">
              Your Smile Deserves the Best Dental Care.
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.68] text-[#718096] max-w-[54ch]">
              Experience professional dental care with{' '}
              <span className="font-semibold text-[#20343D]">
                {CLINIC_INFO.doctorName}
              </span>{' '}
              at {CLINIC_INFO.name}. We are committed to helping you achieve a
              healthier, brighter, and more confident smile.
            </p>

            {/* Clean unboxed doctor credentials */}
            <div className="mt-6 pt-5 border-t border-[#20343D]/10 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#20343D]">
              <span className="font-semibold">{CLINIC_INFO.doctorTitle}</span>
              <span aria-hidden="true" className="text-[#087E8B]/50">
                ·
              </span>
              <span className="text-[#718096]">{CLINIC_INFO.qualifications}</span>
              <span aria-hidden="true" className="text-[#087E8B]/50">
                ·
              </span>
              <span className="text-[#718096] tabular-nums">
                {CLINIC_INFO.experienceLabel}
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#appointment"
                onClick={(e) => handleNav(e, 'appointment')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#087E8B] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-all duration-200 hover:bg-[#06636E] hover:-translate-y-0.5 shadow-[0_12px_28px_-14px_rgba(8,126,139,0.75)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B] focus-visible:ring-offset-2"
              >
                <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Book Your Appointment</span>
              </a>

              <a
                href="#services"
                onClick={(e) => handleNav(e, 'services')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#20343D]/15 bg-white px-6 py-3.5 text-sm font-semibold text-[#20343D] whitespace-nowrap transition-all duration-200 hover:border-[#087E8B] hover:text-[#087E8B] hover:bg-[#F2FAFA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B] focus-visible:ring-offset-2"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Architectural Clinic Photograph + Floating Info Cards */}
          <motion.div
            className="lg:col-span-6 relative flex"
            initial={
              prefersReducedMotion ? false : {opacity: 0, scale: 0.985, y: 12}
            }
            animate={{opacity: 1, scale: 1, y: 0}}
            transition={{duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
          >
            {/* Subtle soft aqua backdrop frame */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-3 -right-3 top-6 left-6 rounded-[28px] bg-[#B8E8E8]/45"
            />

            <div className="relative w-full min-h-[320px] sm:min-h-[420px] lg:min-h-[490px] rounded-[24px] overflow-hidden shadow-[0_24px_60px_-28px_rgba(32,52,61,0.35)]">
              <ClinicImage
                src={MEDIA_ASSETS.heroTreatmentRoom}
                alt="Bright modern dental treatment suite representing BrightSmile Dental Care in Karachi"
                loading="eager"
                className="w-full h-full"
                imgClassName="lg:h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                fallbackLabel="BrightSmile Treatment Suite"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#20343D]/40 to-transparent"
              />
            </div>

            {/* Floating Info Card 1: Clinical Experience */}
            <div className="hidden sm:flex items-center gap-3 absolute top-6 -left-4 lg:-left-6 rounded-2xl bg-white/95 backdrop-blur-md px-4 py-3 shadow-[0_14px_34px_-16px_rgba(32,52,61,0.28)] border border-[#20343D]/8 animate-subtle-drift">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#F2FAFA] text-[#087E8B] shrink-0">
                <Stethoscope className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-sm font-bold text-[#20343D] tabular-nums">
                  {CLINIC_INFO.experienceYears} Years
                </p>
                <p className="text-xs text-[#718096]">Clinical Experience</p>
              </div>
            </div>

            {/* Floating Info Card 2: Clinic Hours */}
            <div className="hidden sm:flex items-center gap-3 absolute bottom-6 left-6 right-6 sm:right-auto rounded-2xl bg-white/95 backdrop-blur-md px-4 py-3 shadow-[0_14px_34px_-16px_rgba(32,52,61,0.28)] border border-[#20343D]/8">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#F2FAFA] text-[#087E8B] shrink-0">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-sm font-bold text-[#20343D] tabular-nums">
                  {CLINIC_INFO.hoursSummary}
                </p>
                <p className="text-xs text-[#718096]">
                  Sunday: {CLINIC_INFO.sundayStatus}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
