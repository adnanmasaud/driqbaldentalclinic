import React, {useMemo, useState} from 'react';
import {motion, useReducedMotion} from 'framer-motion';
import {
  ArrowRight,
  HeartPulse,
  Layers,
  Shield,
  Smile,
  Sparkles,
  Stethoscope,
  Sun,
  Wrench,
} from 'lucide-react';
import {
  DENTAL_SERVICES,
  DentalService,
  ServiceCategory,
} from '../data/clinicData';
import {Reveal} from './Reveal';

const SERVICE_ICONS: Record<
  DentalService['iconName'],
  React.ComponentType<{className?: string; 'aria-hidden'?: boolean}>
> = {
  stethoscope: Stethoscope,
  sparkles: Sparkles,
  smile: Smile,
  sun: Sun,
  shield: Shield,
  layers: Layers,
  'heart-pulse': HeartPulse,
  wrench: Wrench,
};

const FILTER_TABS: {id: ServiceCategory; label: string}[] = [
  {id: 'all', label: 'All Services'},
  {id: 'preventive', label: 'Preventive'},
  {id: 'restorative', label: 'Restorative'},
  {id: 'cosmetic', label: 'Cosmetic'},
];

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export function ServicesSection({
  onSelectServiceForBooking,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const prefersReducedMotion = useReducedMotion();

  const visibleServices = useMemo(() => {
    if (activeCategory === 'all') return DENTAL_SERVICES;
    return DENTAL_SERVICES.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="services" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 lg:mb-12">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-[#087E8B] mb-2">
              Care Categories
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.65rem)] font-bold tracking-tight text-[#20343D] leading-[1.15]">
              Our Dental Care Services
            </h2>
            <p className="mt-3.5 text-[16px] leading-[1.65] text-[#718096]">
              Explore professional dental care solutions designed to support
              your oral health and smile.
            </p>
          </Reveal>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter dental services by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F2FAFA] border border-[#087E8B]/12 self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B] ${
                    isSelected
                      ? 'bg-[#087E8B] text-white shadow-sm'
                      : 'text-[#20343D]/75 hover:text-[#087E8B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {visibleServices.map((service, index) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <motion.article
                key={service.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.12}}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-2xl bg-white border border-[#20343D]/10 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#087E8B]/35 hover:shadow-[0_18px_38px_-22px_rgba(8,126,139,0.3)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-[#F2FAFA] text-[#087E8B] transition-colors duration-200 group-hover:bg-[#087E8B] group-hover:text-white">
                      <Icon className="w-5 h-5" aria-hidden={true} />
                    </span>
                    <span className="font-display text-xs font-semibold text-[#718096] tabular-nums">
                      {service.number}.
                    </span>
                  </div>

                  <h3 className="font-display text-[17px] font-bold text-[#20343D] leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.6] text-[#718096]">
                    {service.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectServiceForBooking(service.title)}
                  className="mt-6 pt-4 border-t border-[#20343D]/8 inline-flex items-center gap-1.5 text-sm font-semibold text-[#087E8B] hover:text-[#06636E] transition-colors text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B] rounded"
                >
                  <span>Book Appointment</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-7 text-xs sm:text-sm text-[#718096]">
          These categories provide a general overview of dental care options.
          Please contact the clinic directly to confirm availability for
          specific procedures and treatment plans.
        </p>
      </div>
    </section>
  );
}
