import React, {useCallback, useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import {ChevronLeft, ChevronRight, Maximize2, X} from 'lucide-react';
import {GALLERY_ITEMS} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';
import {Reveal} from './Reveal';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeLightbox, selectedIndex, showNext, showPrev]);

  const activeItem =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section id="gallery" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 lg:mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#087E8B] mb-2">
              Clinic Environment
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.65rem)] font-bold tracking-tight text-[#20343D] leading-[1.15]">
              Inside BrightSmile Dental Care
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#718096] max-w-xs md:text-right">
            Representative clinic interior visuals shown until verified on-site
            photographs are supplied.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
          {GALLERY_ITEMS.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="group relative block w-full aspect-[4/3] rounded-2xl overflow-hidden text-left bg-[#F2FAFA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B] focus-visible:ring-offset-2"
                aria-label={`View larger image: ${item.title}`}
              >
                <ClinicImage
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                  fallbackLabel={item.title}
                />

                {/* Contrast scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#20343D]/80 via-[#20343D]/18 to-transparent transition-opacity duration-300"
                />

                {/* Top-right expand affordance */}
                <span
                  aria-hidden="true"
                  className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/90 text-[#20343D] opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>

                {/* Clean bottom caption */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-xs font-medium text-[#B8E8E8]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/85 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: prefersReducedMotion ? 0 : 0.2}}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#20343D]/90 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              initial={prefersReducedMotion ? false : {opacity: 0, scale: 0.96}}
              animate={{opacity: 1, scale: 1}}
              exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, scale: 0.96}}
              transition={{duration: prefersReducedMotion ? 0 : 0.22}}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-2xl overflow-hidden bg-[#16242A] shadow-2xl"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close image viewer"
                className="absolute top-3.5 right-3.5 z-10 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-black/50 text-white hover:bg-[#087E8B] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[4/3] w-full bg-[#111C21]">
                <img
                  src={activeItem.src}
                  alt={activeItem.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />

                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-black/50 text-white hover:bg-[#087E8B] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-black/50 text-white hover:bg-[#087E8B] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-5 py-4 sm:px-6 text-white">
                <div>
                  <h3 className="font-display text-base sm:text-lg font-bold">
                    {activeItem.title}
                  </h3>
                  <p className="text-sm text-white/75">{activeItem.caption}</p>
                </div>
                <p className="text-xs font-medium text-[#B8E8E8] tabular-nums shrink-0">
                  {selectedIndex + 1} / {GALLERY_ITEMS.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
