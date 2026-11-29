'use client';

import { useState, useEffect } from 'react';
import HeroProfileImage from '@/components/HeroProfileImage';
import CVDownloadButton from '@/components/CVDownloadButton';

function useTypewriter(items, speed = 70) {
  const [display, setDisplay] = useState('');
  const [idx, setIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!items || items.length === 0) return;
    const current = items[idx % items.length];
    if (!current) return;
    const delay = deleting ? speed / 2 : charIdx === current.length ? 2000 : speed;
    const timer = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setDisplay(current.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      } else if (!deleting && charIdx === current.length) {
        setDeleting(true);
      } else if (deleting && charIdx > 0) {
        setDisplay(current.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      } else {
        setDeleting(false);
        setIdx((i) => (i + 1) % items.length);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [display, deleting, charIdx, idx, items, speed]);

  return display;
}

export default function HeroSection({ skills = [], experiences = [] }) {
  // Derive roles dynamically from CMS experiences & skills
  const derivedRoles = [
    ...experiences.map((e) => e.role),
    ...skills.map((s) => s.title),
    'DevOps & Cloud Systems Architect',
  ].filter(Boolean);

  const typedRole = useTypewriter(
    derivedRoles.length > 0
      ? derivedRoles
      : ['DevOps & Cloud Systems Architect', 'Infrastructure as Code Specialist']
  );

  // Derive technical focus pillars directly from CMS skill categories
  const technicalPillars =
    skills.length >= 4
      ? skills.slice(0, 4).map((cat, idx) => ({
          code: `0${idx + 1} / ${cat.title.toUpperCase()}`,
          label: cat.description || cat.skills?.slice(0, 3).join(', ') || cat.title,
          href: '#skills',
        }))
      : [
          {
            code: '01 / CLOUD INFRASTRUCTURE',
            label: 'AWS, Docker & Serverless compute',
            href: '#skills',
          },
          {
            code: '02 / PIPELINE AUTOMATION',
            label: 'GitHub Actions & GitOps workflows',
            href: '#experience',
          },
          {
            code: '03 / DISTRIBUTED SYSTEMS',
            label: 'High concurrency & event-driven APIs',
            href: '#projects',
          },
          {
            code: '04 / IOT TELEMETRY',
            label: 'Real-time sensor data pipelines',
            href: '#projects',
          },
        ];

  return (
    <section className="relative min-h-[calc(100vh-80px)] flex flex-col justify-center px-4 sm:px-6 md:px-12 py-12 sm:py-16 md:py-20 overflow-hidden">
      {/* Background ambient spotlight circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 items-center relative z-10">
        {/* Left Column: Bio & CTAs */}
        <div className="md:col-span-7 space-y-6 sm:space-y-7">
          {/* Engineering Specialization Pill with Typewriter */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface-bright/90 border border-[#111111]/10 backdrop-blur-sm shadow-sm">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="font-mono text-xs font-bold text-on-surface uppercase tracking-wider min-h-[16px]">
              {typedRole}
              <span className="animate-pulse text-primary font-bold">|</span>
            </span>
          </div>

          {/* Hero Headline */}
          <div>
            <h2 className="text-on-surface-variant font-mono text-xs sm:text-sm tracking-widest uppercase mb-1">
              BSc (Hons) IT Undergraduate • University of Moratuwa
            </h2>
            <h1 className="font-headline text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.05] text-on-surface">
              Dashintha <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-tertiary">
                Jayawardana.
              </span>
            </h1>
          </div>

          {/* Subtitle Description */}
          <p className="font-body text-on-surface-variant text-sm sm:text-base md:text-lg max-w-xl leading-relaxed">
            I engineer reliable cloud architectures, automated CI/CD pipelines, and high-concurrency systems. Focused on cloud primitives, infrastructure as code, and building software that scales reliably under load.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
            <a
              href="#projects"
              className="bg-gradient-to-r from-primary to-secondary text-white px-6 sm:px-7 py-3 rounded-lg font-headline font-bold text-xs sm:text-sm tracking-wide uppercase hover:shadow-[0_0_20px_rgba(217,84,30,0.4)] transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Explore Projects</span>
              <span className="material-symbols-outlined text-sm">arrow_outward</span>
            </a>

            <CVDownloadButton />

            <a
              href="#contact"
              className="px-6 sm:px-7 py-3 rounded-lg font-headline font-bold text-xs sm:text-sm tracking-wide uppercase border border-[#111111]/20 hover:border-primary hover:text-primary transition-all text-on-surface cursor-pointer"
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* Right Column: Hero Profile Image with Concentric Orbital Rings */}
        <div className="md:col-span-5 flex justify-center">
          <HeroProfileImage />
        </div>
      </div>

      {/* Technical Focus Pillars Strip - Derived directly from CMS Skills */}
      <div className="w-full max-w-7xl mx-auto pt-10 sm:pt-14 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {technicalPillars.map((pillar) => (
            <a
              key={pillar.code}
              href={pillar.href}
              className="group p-4 rounded-xl bg-surface-bright/80 hover:bg-surface-bright border border-[#111111]/8 hover:border-primary/40 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10px] text-primary font-bold uppercase tracking-wider">
                  {pillar.code}
                </span>
                <span className="material-symbols-outlined text-[13px] text-on-surface-variant/40 group-hover:text-primary group-hover:translate-x-0.5 transition-all">
                  arrow_forward
                </span>
              </div>
              <p className="font-headline font-bold text-xs sm:text-sm text-on-surface group-hover:text-primary transition-colors line-clamp-2">
                {pillar.label}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
