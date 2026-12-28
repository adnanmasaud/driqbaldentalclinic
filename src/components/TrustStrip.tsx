import React, {useEffect, useRef, useState} from 'react';
import {useInView, useReducedMotion} from 'framer-motion';
import {Award, CalendarDays, Clock, GraduationCap} from 'lucide-react';
import {TRUST_HIGHLIGHTS} from '../data/clinicData';

const ICON_MAP = {
  award: Award,
  calendar: CalendarDays,
  graduation: GraduationCap,
  clock: Clock,
} as const;

interface AnimatedNumberProps {
  target: number;
  suffix: string;
  start: boolean;
}

function AnimatedNumber({target, suffix, start}: AnimatedNumberProps) {
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (!start) return;
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    const durationMs = 850;
    const startValue = target > 1000 ? target - 18 : 0;
    const startedAt = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startValue + (target - startValue) * eased);
      setValue(current);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [prefersReducedMotion, start, target]);

  return (
    <>
      {value}
      {suffix}
    </>
  );
}

export function TrustStrip() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(sectionRef, {once: true, amount: 0.35});

  return (
    <section
      aria-label="Clinic Experience Highlights"
      className="bg-white py-6 lg:py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={sectionRef}
          className="rounded-2xl bg-[#F2FAFA] border border-[#087E8B]/12 px-6 py-7 sm:px-8 lg:px-10"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#20343D]/10">
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = ICON_MAP[item.iconName];
              return (
                <div
                  key={item.id}
                  className="flex items-start gap-4 lg:px-7 first:lg:pl-0 last:lg:pr-0"
                >
                  <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-white text-[#087E8B] border border-[#087E8B]/12 shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#20343D] leading-none tabular-nums">
                      {item.numericTarget !== null ? (
                        <AnimatedNumber
                          target={item.numericTarget}
                          suffix={item.suffix}
                          start={inView}
                        />
                      ) : (
                        item.displayValue
                      )}
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-[#20343D]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#718096]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
