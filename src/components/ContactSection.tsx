import React from 'react';
import {
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  UserRound,
} from 'lucide-react';
import {CLINIC_INFO, WORKING_HOURS} from '../data/clinicData';
import {buildGeneralWhatsAppUrl} from '../lib/booking';
import {Reveal} from './Reveal';

export function ContactSection() {
  return (
    <section id="contact" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-10 lg:mb-12">
          <p className="text-sm font-semibold text-[#087E8B] mb-2">
            Location &amp; Hours
          </p>
          <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.65rem)] font-bold tracking-tight text-[#20343D] leading-[1.15]">
            Visit {CLINIC_INFO.name}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Contact Info & Working Hours */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#F2FAFA] border border-[#087E8B]/12 p-6 sm:p-8">
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <UserRound
                  className="w-5 h-5 text-[#087E8B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-display text-base font-bold text-[#20343D]">
                    {CLINIC_INFO.name}
                  </p>
                  <p className="text-sm text-[#718096]">
                    {CLINIC_INFO.doctorName} · {CLINIC_INFO.doctorTitle}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#087E8B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#718096]">Address</p>
                  <p className="text-sm font-semibold text-[#20343D]">
                    {CLINIC_INFO.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone
                  className="w-5 h-5 text-[#087E8B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#718096]">Phone</p>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="text-sm font-semibold text-[#087E8B] hover:underline tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail
                  className="w-5 h-5 text-[#087E8B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#718096]">Email</p>
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="text-sm font-semibold text-[#087E8B] hover:underline break-all"
                  >
                    {CLINIC_INFO.email}
                  </a>
                </div>
              </div>

              {/* Working Hours */}
              <div className="pt-5 border-t border-[#20343D]/10">
                <p className="font-display text-sm font-bold text-[#20343D] mb-3">
                  Working Hours
                </p>
                <dl className="space-y-1.5 text-sm">
                  {WORKING_HOURS.map((entry) => (
                    <div
                      key={entry.day}
                      className="flex items-center justify-between gap-4"
                    >
                      <dt className="text-[#20343D]">{entry.day}</dt>
                      <dd
                        className={`tabular-nums ${
                          entry.isOpen
                            ? 'text-[#718096] font-medium'
                            : 'text-[#087E8B] font-semibold'
                        }`}
                      >
                        {entry.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Functional Contact Actions */}
            <div className="mt-7 pt-5 border-t border-[#20343D]/10 flex flex-wrap gap-3">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#087E8B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#06636E]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Clinic</span>
              </a>
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#087E8B]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#087E8B] transition-colors hover:bg-[#087E8B] hover:text-white"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </Reveal>

          {/* Right Column: Responsive Google Maps Area Embed */}
          <Reveal delay={0.08} className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[340px] lg:min-h-full rounded-2xl overflow-hidden border border-[#20343D]/10 bg-[#F2FAFA]">
              <iframe
                title="Google Map of Gulshan-e-Iqbal, Karachi"
                src={CLINIC_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] border-0"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#718096]">
              <span>
                Area map showing Gulshan-e-Iqbal, Karachi. Exact street
                directions available on confirmation.
              </span>
              <a
                href={CLINIC_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#087E8B] hover:underline whitespace-nowrap"
              >
                <span>Open Area Map</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
