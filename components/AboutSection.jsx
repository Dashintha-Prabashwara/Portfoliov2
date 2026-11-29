'use client';

import { useState } from 'react';
import { useInView } from '@/lib/useInView';

const CORE_COMPETENCIES = [
  'Cloud Architecture',
  'CI/CD Automation',
  'Infrastructure as Code',
  'Container Orchestration',
  'System Reliability',
  'Distributed Databases',
  'Technical Leadership',
  'Critical Problem-Solving',
];

export default function AboutSection({ education = [], certifications = [] }) {
  const { ref: headerRef, visible: headerVisible } = useInView(0.15);
  const { ref: contentRef, visible: contentVisible } = useInView(0.1);

  const [cardTransform, setCardTransform] = useState('');
  const [sheenPos, setSheenPos] = useState({ x: '50%', y: '50%' });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y - rect.height / 2) / (rect.height / 2)) * -4;
    const ry = ((x - rect.width / 2) / (rect.width / 2)) * 4;
    setCardTransform(`perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`);
    setSheenPos({ x: `${((x / rect.width) * 100).toFixed(1)}%`, y: `${((y / rect.height) * 100).toFixed(1)}%` });
  };

  const handleMouseLeave = () => {
    setCardTransform('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  };

  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`reveal-init ${headerVisible ? 'is-visible' : ''} mb-12 sm:mb-16`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-bright border border-[#111111]/8 font-mono text-xs text-primary font-bold tracking-wider uppercase mb-3">
            <span>[ 01 · BACKGROUND & ARCHITECTURE ]</span>
          </div>
          <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-on-surface">
            Reliability-first engineering,{' '}
            <span className="text-secondary italic">automated pipelines.</span>
          </h2>
        </div>

        {/* 2-Column Grid */}
        <div
          ref={contentRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Column: Education & Milestones Card */}
          <div
            className={`lg:col-span-6 relative group reveal-left ${contentVisible ? 'is-visible' : ''}`}
          >
            {/* Ambient card back layer */}
            <div className="absolute inset-0 bg-surface-container-high/40 rounded-2xl -rotate-1 group-hover:rotate-0 transition-transform duration-300 pointer-events-none" />

            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: cardTransform,
                '--sheen-x': sheenPos.x,
                '--sheen-y': sheenPos.y,
              }}
              className="relative has-sheen bg-surface-bright/95 backdrop-blur-md border border-[#111111]/10 rounded-2xl p-6 sm:p-8 shadow-sm transition-transform duration-200 ease-out overflow-hidden"
            >
              {/* Radial interactive sheen */}
              <div className="card-sheen" />

              {/* Header inside card */}
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-[#111111]/8 relative z-10">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-primary text-xl">school</span>
                  <h3 className="font-headline font-bold text-lg sm:text-xl text-on-surface">
                    Academic Pathway
                  </h3>
                </div>
                <div className="bg-secondary-fixed/50 border border-primary/20 text-on-surface px-3 py-1 rounded-full text-xs font-headline font-medium">
                  Univ. of Moratuwa
                </div>
              </div>

              {/* Timeline Items */}
              <div className="space-y-6 relative z-10 before:absolute before:left-2 before:top-3 before:bottom-3 before:w-0.5 before:bg-[#111111]/10">
                {education.length > 0 ? (
                  education.map((item, idx) => (
                    <div key={item.id || idx} className="relative pl-7">
                      <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-surface-bright border-2 border-primary flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      </div>
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h4 className="font-headline font-bold text-sm sm:text-base text-on-surface">
                          {item.title}
                        </h4>
                        <span className="text-[11px] font-mono text-primary font-semibold uppercase">
                          {item.period || item.startDate}
                        </span>
                      </div>
                      <p className="font-body text-xs sm:text-sm text-on-surface-variant font-medium mt-0.5">
                        {item.institution}
                      </p>
                      {item.description && (
                        <p className="font-body text-xs text-on-surface-variant/80 mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="relative pl-7">
                    <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-surface-bright border-2 border-primary" />
                    <h4 className="font-headline font-bold text-sm sm:text-base text-on-surface">
                      Undergraduate in IT & Management
                    </h4>
                    <p className="font-body text-xs sm:text-sm text-on-surface-variant font-medium mt-0.5">
                      Faculty of Information Technology — University of Moratuwa
                    </p>
                    <p className="font-body text-xs text-on-surface-variant/80 mt-1">
                      Specializing in cloud systems and high-concurrency enterprise applications. (2024 - Present)
                    </p>
                  </div>
                )}

                {/* Second milestone / A-Levels */}
                <div className="relative pl-7">
                  <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-surface-bright border-2 border-secondary" />
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h4 className="font-headline font-bold text-sm sm:text-base text-on-surface">
                      Physical Science & Mathematics
                    </h4>
                    <span className="text-[11px] font-mono text-secondary font-semibold">2023</span>
                  </div>
                  <p className="font-body text-xs sm:text-sm text-on-surface-variant font-medium mt-0.5">
                    Advanced Level Foundation
                  </p>
                  <p className="font-body text-xs text-on-surface-variant/80 mt-1">
                    Rigorous background in mathematics, logical algorithms, and computing fundamentals.
                  </p>
                </div>
              </div>

              {/* Certifications preview */}
              <div className="mt-8 pt-6 border-t border-[#111111]/8 relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <span className="material-symbols-outlined text-secondary text-lg">verified</span>
                  <h4 className="font-headline font-bold text-xs uppercase tracking-wider text-on-surface">
                    Verified Industry Certifications
                  </h4>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {certifications.slice(0, 4).map((cert, idx) => (
                    <div
                      key={cert.id || idx}
                      className="p-2.5 rounded-lg bg-surface-container-low/60 border border-[#111111]/6 flex items-start gap-2"
                    >
                      <span className="material-symbols-outlined text-primary text-base mt-0.5">
                        check_circle
                      </span>
                      <div className="min-w-0">
                        <p className="font-headline font-semibold text-xs text-on-surface truncate">
                          {cert.title}
                        </p>
                        <p className="font-body text-[11px] text-on-surface-variant/70 truncate">
                          {cert.organization}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Narrative & Core Skills */}
          <div
            className={`lg:col-span-6 space-y-6 reveal-right ${contentVisible ? 'is-visible' : ''}`}
          >
            <div className="bg-surface-bright/95 backdrop-blur-md border border-[#111111]/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h3 className="font-headline font-bold text-xl sm:text-2xl text-on-surface mb-4">
                Architecting Cloud Pipelines & Scalable Systems
              </h3>
              
              <div className="space-y-4 font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
                <p>
                  I am a software engineer and cloud infrastructure practitioner based in Sri Lanka, pursuing my undergraduate degree in Information Technology & Management at the University of Moratuwa.
                </p>
                <p>
                  My engineering focus revolves around modern DevOps culture and cloud architectures: configuring resilient microservices, automating build-and-deploy pipelines with GitHub Actions, and designing serverless primitives with high availability.
                </p>
                <p>
                  Whether provisioning cloud environments, architecting real-time IoT telemetry pipelines, or building modern React & Next.js applications, I value clean code, observability, and deterministic deployments.
                </p>
              </div>

              {/* Core Competencies Pills */}
              <div className="mt-8 pt-6 border-t border-[#111111]/8">
                <h4 className="font-headline text-xs uppercase tracking-wider text-on-surface-variant font-bold mb-3">
                  Core Engineering Competencies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {CORE_COMPETENCIES.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-md bg-surface-container-low border border-[#111111]/8 font-headline text-xs font-medium text-on-surface hover:border-primary/50 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
