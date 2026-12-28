import React from 'react';
import {ArrowDownRight} from 'lucide-react';
import {CLINIC_INFO, MEDIA_ASSETS} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';
import {Reveal} from './Reveal';

interface AboutSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function AboutSection({onNavigate}: AboutSectionProps) {
  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Clinic Interior Photo */}
          <Reveal className="lg:col-span-6 relative flex">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-3 -left-3 bottom-6 right-6 rounded-[24px] bg-[#F2FAFA] border border-[#B8E8E8]/60"
            />
            <div className="relative w-full min-h-[300px] sm:min-h-[380px] rounded-[22px] overflow-hidden shadow-[0_20px_50px_-30px_rgba(32,52,61,0.32)]">
              <ClinicImage
                src={MEDIA_ASSETS.aboutInterior}
                alt="Bright, serene dental clinic consultation suite and hallway representing BrightSmile Dental Care"
                className="w-full h-full"
                imgClassName="lg:h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                fallbackLabel="Clinic Interior"
              />
            </div>
          </Reveal>

          {/* Copy Column */}
          <Reveal
            delay={0.08}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-sm font-semibold text-[#087E8B] mb-2.5">
              About Our Clinic
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.65rem)] font-bold tracking-tight text-[#20343D] leading-[1.15]">
              Welcome to {CLINIC_INFO.name}
            </h2>

            <p className="mt-5 text-[16px] leading-[1.7] text-[#718096] max-w-[60ch]">
              At BrightSmile Dental Care, we believe that a healthy smile plays
              an important role in your confidence and overall well-being. Our
              clinic is dedicated to providing professional dental care in a
              welcoming and comfortable environment.
            </p>

            <p className="mt-4 text-[16px] leading-[1.7] text-[#718096] max-w-[60ch]">
              Located in Gulshan-e-Iqbal, Karachi, BrightSmile Dental Care
              offers a professional approach to general and advanced dental care
              under the supervision of Dr. Javaid Iqbal, Senior Dental Surgeon.
            </p>

            {/* Unboxed structured summary rows */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#20343D]/10">
              <div>
                <p className="text-xs font-medium text-[#718096]">
                  Clinical Leadership
                </p>
                <p className="mt-1 font-display text-[15px] font-semibold text-[#20343D]">
                  {CLINIC_INFO.doctorName} · {CLINIC_INFO.qualificationsShort}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#718096]">
                  Established &amp; Setting
                </p>
                <p className="mt-1 font-display text-[15px] font-semibold text-[#20343D] tabular-nums">
                  {CLINIC_INFO.clinicType} · Since {CLINIC_INFO.establishedYear}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#doctor"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('doctor');
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F2FAFA] px-5 py-3 text-sm font-semibold text-[#087E8B] border border-[#087E8B]/20 whitespace-nowrap transition-all duration-200 hover:bg-[#087E8B] hover:text-white hover:border-[#087E8B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B] focus-visible:ring-offset-2"
              >
                <span>Meet Our Doctor</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
