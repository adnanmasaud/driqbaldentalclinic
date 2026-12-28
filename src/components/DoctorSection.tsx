import React from 'react';
import {Award, BriefcaseMedical, Calendar, GraduationCap} from 'lucide-react';
import {CLINIC_INFO, MEDIA_ASSETS} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';
import {Reveal} from './Reveal';

interface DoctorSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function DoctorSection({onNavigate}: DoctorSectionProps) {
  return (
    <section
      id="doctor"
      className="relative bg-[#F2FAFA] py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 h-72 w-72 rounded-full bg-[#B8E8E8]/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-10 lg:mb-12">
          <p className="text-sm font-semibold text-[#087E8B] mb-2">
            Doctor Profile
          </p>
          <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.65rem)] font-bold tracking-tight text-[#20343D] leading-[1.15]">
            Meet Your Dental Surgeon
          </h2>
        </Reveal>

        <div className="rounded-[26px] bg-white border border-[#20343D]/8 p-6 sm:p-8 lg:p-12 shadow-[0_24px_60px_-34px_rgba(32,52,61,0.22)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Portrait Column */}
            <Reveal className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                <div className="aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[#F2FAFA]">
                  <ClinicImage
                    src={MEDIA_ASSETS.doctorPortrait}
                    alt="Representative professional portrait placeholder for a senior dental surgeon"
                    className="w-full h-full"
                    imgClassName="object-cover object-top"
                    fallbackLabel={CLINIC_INFO.doctorName}
                  />
                </div>
                <p className="mt-3 text-xs text-[#718096] text-center lg:text-left">
                  Representative portrait placeholder — authentic photograph of{' '}
                  {CLINIC_INFO.doctorName} to be added.
                </p>
              </div>
            </Reveal>

            {/* Profile Details Column */}
            <Reveal delay={0.08} className="lg:col-span-7 flex flex-col">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-[#087E8B]">
                <span>{CLINIC_INFO.doctorTitle}</span>
                <span aria-hidden="true" className="text-[#087E8B]/40">
                  ·
                </span>
                <span>{CLINIC_INFO.qualifications}</span>
              </div>

              <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#20343D]">
                {CLINIC_INFO.doctorName}
              </h3>

              <p className="mt-5 text-[16px] leading-[1.72] text-[#718096] max-w-[60ch]">
                Dr. Javaid Iqbal is a Senior Dental Surgeon with 10 years of
                clinical experience in general and advanced dental care. With
                professional qualifications in dentistry and prosthodontics, he
                is dedicated to providing patient-focused dental care and
                supporting healthier, more confident smiles.
              </p>

              {/* Credentials grid without nested card clutter */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5 py-6 border-y border-[#20343D]/10">
                <div className="flex items-start gap-3">
                  <GraduationCap
                    className="w-5 h-5 text-[#087E8B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#718096]">Qualifications</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#20343D]">
                      {CLINIC_INFO.qualifications}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Award
                    className="w-5 h-5 text-[#087E8B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#718096]">Experience</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#20343D] tabular-nums">
                      {CLINIC_INFO.experienceLabel}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <BriefcaseMedical
                    className="w-5 h-5 text-[#087E8B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#718096]">Role</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#20343D]">
                      {CLINIC_INFO.doctorTitle}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#appointment"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('appointment');
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#087E8B] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-all duration-200 hover:bg-[#06636E] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B] focus-visible:ring-offset-2"
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Request a Consultation</span>
                </a>
                <span className="text-sm text-[#718096] tabular-nums">
                  {CLINIC_INFO.hoursSummary}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
