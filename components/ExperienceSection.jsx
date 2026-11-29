'use client';

import { useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useInView } from '@/lib/useInView';

export default function ExperienceSection({ experiences = [] }) {
  const { ref: sectionRef, visible } = useInView(0.1);
  const timelineRef = useRef(null);
  const progressRef = useRef(null);

  const syncTimelineScroll = useCallback(() => {
    const timelineEl = timelineRef.current;
    if (!timelineEl || experiences.length === 0) return;

    const lineStartY = 16;
    const maxFill = Math.max(0, timelineEl.offsetHeight - lineStartY);

    const rect = timelineEl.getBoundingClientRect();
    const vh = window.innerHeight;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 16;

    const focusY = vh * 0.65;
    const rawFill = atBottom ? maxFill : focusY - rect.top - lineStartY;
    const clampedFill = Math.max(0, Math.min(maxFill, rawFill));

    if (progressRef.current) {
      progressRef.current.style.height = `${clampedFill}px`;
    }

    const tipY = lineStartY + clampedFill;
    const itemEls = timelineEl.querySelectorAll('.timeline-item');

    itemEls.forEach((el, idx) => {
      const dot = el.querySelector('.timeline-dot');
      const dotTop = dot ? el.offsetTop + dot.offsetTop + dot.offsetHeight / 2 : el.offsetTop + 16;
      const shouldActivate = idx === 0 ? rect.top <= vh * 0.75 : tipY >= dotTop - 10;

      if (shouldActivate || atBottom) {
        el.classList.add('timeline-active');
      } else {
        el.classList.remove('timeline-active');
      }
    });
  }, [experiences.length]);

  useEffect(() => {
    let rafId = null;
    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        syncTimelineScroll();
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [syncTimelineScroll]);

  return (
    <section id="experience" className="py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden bg-surface-container-low/40">
      <div ref={sectionRef} className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div
          className={`reveal-init ${visible ? 'is-visible' : ''} text-center max-w-2xl mx-auto mb-16 sm:mb-20`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-bright border border-[#111111]/8 font-mono text-xs text-primary font-bold tracking-wider uppercase mb-3">
            <span>[ 04 · PROFESSIONAL TIMELINE ]</span>
          </div>
          <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-on-surface">
            Roles & <span className="text-secondary italic">Engineering Journey</span>
          </h2>
          <p className="mt-3 font-body text-sm sm:text-base text-on-surface-variant">
            Hands-on software development, IoT research laboratories, and technical community leadership.
          </p>
        </div>

        {/* Timeline Container with Dynamic Scroll-Synced Progress Beam */}
        <div
          ref={timelineRef}
          className="relative before:absolute before:left-4 sm:before:left-1/2 before:-translate-x-1/2 before:top-4 before:bottom-4 before:w-[2px] before:bg-[#111111]/10"
        >
          {/* Scroll-driven glowing progress line */}
          <div
            ref={progressRef}
            className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-4 w-[2px] bg-gradient-to-b from-primary via-secondary to-primary shadow-[0_0_10px_rgba(217,84,30,0.7)] z-10 transition-all duration-75 will-change-[height] rounded-full"
            style={{ height: '0px' }}
          />

          <div className="space-y-8 sm:space-y-12">
            {experiences.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={item.id || idx}
                  className={`timeline-item relative flex flex-col sm:flex-row items-start transition-all duration-500 opacity-60 translate-y-4 [&.timeline-active]:opacity-100 [&.timeline-active]:translate-y-0 ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Center Beacon Dot */}
                  <div className="timeline-dot absolute left-4 sm:left-1/2 -translate-x-1/2 top-4 w-5 h-5 rounded-full bg-surface-bright border-4 border-[#111111]/20 transition-all duration-300 z-20 group-[.timeline-active]:border-primary group-[.timeline-active]:shadow-[0_0_14px_rgba(217,84,30,0.8)] [.timeline-item.timeline-active_&]:border-primary [.timeline-item.timeline-active_&]:shadow-[0_0_14px_rgba(217,84,30,0.8)]" />

                  {/* Spacer for 2-column alternating desktop */}
                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Content Card */}
                  <div className="w-full sm:w-1/2 pl-12 sm:pl-0 sm:px-8">
                    <div className="bg-surface-bright/95 border border-[#111111]/10 rounded-2xl p-6 hover:border-primary/40 hover:shadow-md transition-all duration-300 relative group">
                      {/* Period Badge */}
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed/50 text-on-surface font-mono text-xs font-bold uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {item.period || `${item.startDate} - ${item.endDate}`}
                        </span>
                        {item.blogUrl && (
                          <Link
                            href={item.blogUrl}
                            className="text-xs font-mono text-primary hover:text-secondary font-semibold"
                          >
                            Article →
                          </Link>
                        )}
                      </div>

                      {/* Role & Company */}
                      <h3 className="font-headline font-bold text-lg sm:text-xl text-on-surface group-hover:text-primary transition-colors">
                        {item.role}
                      </h3>
                      <p className="font-body text-xs sm:text-sm text-secondary font-semibold mt-0.5">
                        {item.company}
                      </p>

                      {/* Description */}
                      <p className="font-body text-xs sm:text-sm text-on-surface-variant mt-3 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Tags */}
                      {item.tags?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-[#111111]/6">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded bg-surface-container text-[11px] font-headline font-semibold text-on-surface-variant uppercase tracking-wider"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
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
