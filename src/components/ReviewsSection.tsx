import React, {useCallback, useEffect, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight, Quote} from 'lucide-react';
import {PATIENT_REVIEWS} from '../data/clinicData';
import {Reveal} from './Reveal';

export function ReviewsSection() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const dragState = useRef<{
    isDragging: boolean;
    startX: number;
    startScrollLeft: number;
  }>({isDragging: false, startX: 0, startScrollLeft: 0});

  const handleScroll = useCallback(() => {
    const container = scrollRef.current;
    if (!container || container.clientWidth === 0) return;
    const index = Math.round(container.scrollLeft / container.clientWidth);
    const clamped = Math.max(0, Math.min(index, PATIENT_REVIEWS.length - 1));
    setActiveIndex(clamped);
  }, []);

  const scrollToIndex = useCallback((index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const clamped = Math.max(0, Math.min(index, PATIENT_REVIEWS.length - 1));
    container.scrollTo({
      left: clamped * container.clientWidth,
      behavior: 'smooth',
    });
    setActiveIndex(clamped);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const container = scrollRef.current;
      if (!container) return;
      container.scrollLeft = activeIndex * container.clientWidth;
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeIndex]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const container = scrollRef.current;
    if (!container) return;
    dragState.current = {
      isDragging: true,
      startX: e.clientX,
      startScrollLeft: container.scrollLeft,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.isDragging) return;
    const container = scrollRef.current;
    if (!container) return;
    const delta = e.clientX - dragState.current.startX;
    container.scrollLeft = dragState.current.startScrollLeft - delta;
  };

  const handlePointerUp = () => {
    if (!dragState.current.isDragging) return;
    dragState.current.isDragging = false;
    const container = scrollRef.current;
    if (!container || container.clientWidth === 0) return;
    const targetIndex = Math.round(
      container.scrollLeft / container.clientWidth,
    );
    scrollToIndex(targetIndex);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToIndex(activeIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToIndex(activeIndex + 1);
    }
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-white pt-16 pb-6 sm:pt-20 sm:pb-8 lg:pt-24 lg:pb-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#087E8B] mb-2">
              Patient Feedback
            </p>
            <h2
              id="reviews-heading"
              className="font-display text-[clamp(1.9rem,3.2vw,2.65rem)] font-bold tracking-tight text-[#20343D] leading-[1.15]"
            >
              What Patients Say
            </h2>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#718096]">
              Swipe or scroll horizontally to read each review one at a time.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="mr-2 text-xs font-semibold text-[#718096] tabular-nums">
              {activeIndex + 1} / {PATIENT_REVIEWS.length}
            </span>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous review"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#20343D]/12 bg-[#F2FAFA] text-[#20343D] transition-colors hover:border-[#087E8B]/40 hover:text-[#087E8B] disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              disabled={activeIndex === PATIENT_REVIEWS.length - 1}
              aria-label="Next review"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#20343D]/12 bg-[#F2FAFA] text-[#20343D] transition-colors hover:border-[#087E8B]/40 hover:text-[#087E8B] disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B]"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        {/* Single-review manual horizontal scroll-snap track */}
        <div
          ref={scrollRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Patient reviews"
          tabIndex={0}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="reviews-snap-track flex w-full max-w-3xl mx-auto overflow-x-auto snap-x snap-mandatory select-none cursor-grab active:cursor-grabbing rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B] focus-visible:ring-offset-2"
        >
          {PATIENT_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="w-full shrink-0 snap-center flex flex-col justify-between rounded-2xl bg-[#F2FAFA] border border-[#087E8B]/12 px-7 py-9 sm:px-12 sm:py-11"
            >
              <div>
                <Quote
                  className="w-6 h-6 text-[#087E8B]/60 mb-5"
                  aria-hidden="true"
                />
                <p className="text-[16px] sm:text-[18px] leading-[1.75] text-[#20343D]">
                  {review.description}
                </p>
              </div>

              <p className="mt-7 pt-5 border-t border-[#20343D]/10 font-display text-base font-bold text-[#087E8B]">
                {review.name}
              </p>
            </article>
          ))}
        </div>

        {/* Pagination dots */}
        <div
          className="mt-6 flex items-center justify-center gap-2"
          aria-label="Review navigation"
        >
          {PATIENT_REVIEWS.map((review, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={review.id}
                type="button"
                onClick={() => scrollToIndex(index)}
                aria-label={`Show review ${index + 1} by ${review.name}`}
                aria-current={isActive ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087E8B] focus-visible:ring-offset-2 ${
                  isActive
                    ? 'w-7 bg-[#087E8B]'
                    : 'w-2.5 bg-[#087E8B]/25 hover:bg-[#087E8B]/50'
                }`}
              />
            );
          })}
        </div>

        <p className="mt-5 text-center text-xs text-[#718096]">
          Sample review entries displayed for preview purposes — replace with
          verified patient reviews before launch.
        </p>
      </div>
    </section>
  );
}
