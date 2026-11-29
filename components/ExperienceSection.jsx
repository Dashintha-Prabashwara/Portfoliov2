'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function ExperienceSection({ experiences = [] }) {
  return (
    <section id="experience" className="py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden bg-surface-container-low/40">
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header with Scroll Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16 sm:mb-20"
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
        </motion.div>

        {/* Timeline Container */}
        <div className="relative before:absolute before:left-4 sm:before:left-1/2 before:-translate-x-1/2 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-primary before:via-secondary before:to-primary/20">
          <div className="space-y-8 sm:space-y-12">
            {experiences.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id || idx}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Center Beacon */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-4 w-5 h-5 rounded-full bg-surface-bright border-4 border-primary shadow-[0_0_12px_rgba(217,84,30,0.5)] z-20" />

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
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
