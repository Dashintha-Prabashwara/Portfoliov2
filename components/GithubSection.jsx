'use client';

import GithubTelemetry from '@/components/GithubTelemetry';
import { useInView } from '@/lib/useInView';
import { SOCIAL_LINKS } from '@/lib/constants';

export default function GithubSection() {
  const { ref: sectionRef, visible } = useInView(0.1);

  return (
    <section id="github" className="py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden bg-surface-container-low/40">
      <div ref={sectionRef} className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div
          className={`reveal-init ${visible ? 'is-visible' : ''} flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16`}
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-bright border border-[#111111]/8 font-mono text-xs text-primary font-bold tracking-wider uppercase mb-3">
              <span>[ 05 · OPEN SOURCE TELEMETRY ]</span>
            </div>
            <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-on-surface">
              GitHub Activity & <span className="text-secondary italic">Telemetry</span>
            </h2>
            <p className="mt-2 font-body text-sm sm:text-base text-on-surface-variant max-w-xl">
              Live engineering telemetry, 52-week contribution matrices, language distribution, earned achievements, and organizations.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-headline text-xs sm:text-sm font-bold text-on-surface hover:text-primary transition-colors border-b-2 border-primary/40 hover:border-primary pb-0.5"
            >
              <span>View GitHub Profile</span>
              <span className="material-symbols-outlined text-sm">arrow_outward</span>
            </a>
          </div>
        </div>

        {/* Live GitHub Telemetry Grid */}
        <div className={`reveal-init ${visible ? 'is-visible' : ''}`}>
          <GithubTelemetry />
        </div>
      </div>
    </section>
  );
}
