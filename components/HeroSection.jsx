'use client';

import { motion } from 'framer-motion';
import HeroProfileImage from '@/components/HeroProfileImage';
import CVDownloadButton from '@/components/CVDownloadButton';

const TECHNICAL_PILLARS = [
  {
    code: 'CLOUD INFRASTRUCTURE',
    label: 'AWS, Docker & Serverless primitives',
    href: '#skills',
  },
  {
    code: 'CI/CD AUTOMATION',
    label: 'Deterministic pipelines & GitOps',
    href: '#experience',
  },
  {
    code: 'DISTRIBUTED ARCHITECTURES',
    label: 'High concurrency & event-driven APIs',
    href: '#projects',
  },
  {
    code: 'IOT & EMBEDDED TELEMETRY',
    label: 'Real-time sensor data pipelines',
    href: '#projects',
  },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-80px)] flex flex-col justify-center px-4 sm:px-6 md:px-12 py-12 sm:py-16 md:py-20 overflow-hidden">
      {/* Background ambient spotlight circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 items-center relative z-10">
        {/* Left Column: Bio & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-7 space-y-6 sm:space-y-7"
        >
          {/* Engineering Specialization Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-bright/90 border border-[#111111]/10 backdrop-blur-sm shadow-sm">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="font-mono text-xs font-bold text-on-surface uppercase tracking-wider">
              DevOps & Cloud Systems Architect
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
              className="bg-gradient-to-r from-primary to-secondary text-white px-6 sm:px-7 py-3 rounded-lg font-headline font-bold text-xs sm:text-sm tracking-wide uppercase hover:shadow-[0_0_20px_rgba(217,84,30,0.4)] transition-all flex items-center gap-2"
            >
              <span>Explore Projects</span>
              <span className="material-symbols-outlined text-sm">arrow_outward</span>
            </a>

            <CVDownloadButton />

            <a
              href="#contact"
              className="px-6 sm:px-7 py-3 rounded-lg font-headline font-bold text-xs sm:text-sm tracking-wide uppercase border border-[#111111]/20 hover:border-primary hover:text-primary transition-all text-on-surface"
            >
              Get In Touch
            </a>
          </div>
        </motion.div>

        {/* Right Column: Hero Profile Image with Concentric Orbital Rings */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-5 flex justify-center"
        >
          <HeroProfileImage />
        </motion.div>
      </div>

      {/* Technical Focus Pillars Strip */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-7xl mx-auto pt-10 sm:pt-14 relative z-10"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {TECHNICAL_PILLARS.map((pillar) => (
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
              <p className="font-headline font-bold text-xs sm:text-sm text-on-surface group-hover:text-primary transition-colors">
                {pillar.label}
              </p>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
