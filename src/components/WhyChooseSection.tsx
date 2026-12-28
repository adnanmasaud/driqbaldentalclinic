import React from 'react';
import {
  Clock,
  GraduationCap,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {WHY_CHOOSE_POINTS} from '../data/clinicData';
import {Reveal} from './Reveal';

const ICON_MAP = {
  'user-check': UserCheck,
  'graduation-cap': GraduationCap,
  'shield-check': ShieldCheck,
  'heart-handshake': HeartHandshake,
  'map-pin': MapPin,
  clock: Clock,
} as const;

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      className="bg-[#F2FAFA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Editorial Anchor */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-sm font-semibold text-[#087E8B] mb-2.5">
              Our Commitment
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.65rem)] font-bold tracking-tight text-[#20343D] leading-[1.15]">
              Why Choose BrightSmile Dental Care?
            </h2>
            <p className="mt-5 font-display text-xl sm:text-2xl font-semibold leading-snug text-[#087E8B] max-w-md">
              &ldquo;Your Oral Health and Smile Matter to Us.&rdquo;
            </p>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#718096] max-w-[46ch]">
              From routine examinations to restorative dental care, every visit
              is centered on attentive guidance, professional clinical training,
              and accessible hours in Gulshan-e-Iqbal.
            </p>
          </Reveal>

          {/* Clean 6-Point Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
            {WHY_CHOOSE_POINTS.map((point, index) => {
              const Icon = ICON_MAP[point.iconName];
              return (
                <Reveal
                  key={point.id}
                  delay={index * 0.05}
                  className="py-6 border-t border-[#20343D]/12"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-white text-[#087E8B] border border-[#087E8B]/12 shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-[17px] font-bold text-[#20343D] leading-snug">
                        {point.title}
                      </h3>
                      <p className="mt-2 text-sm leading-[1.65] text-[#718096]">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
