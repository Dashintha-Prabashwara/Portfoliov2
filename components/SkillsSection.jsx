'use client';

import { useState } from 'react';
import { useInView } from '@/lib/useInView';

export default function SkillsSection({ skillsData = [] }) {
  const { ref: sectionRef, visible } = useInView(0.1);
  const categories = skillsData;
  const [activeTab, setActiveTab] = useState('all');

  const tabList = [
    { id: 'all', label: 'All Tools' },
    ...categories.map((c) => ({ id: c.title, label: c.title })),
  ];

  const filteredCategories =
    activeTab === 'all'
      ? categories
      : categories.filter((c) => c.title === activeTab);

  if (!categories || categories.length === 0) {
    return null;
  }

  return (
    <section id="skills" className="py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden bg-surface-container-low/40">
      <div ref={sectionRef} className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div
          className={`reveal-init ${visible ? 'is-visible' : ''} text-center max-w-3xl mx-auto mb-12 sm:mb-16`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-bright border border-[#111111]/8 font-mono text-xs text-primary font-bold tracking-wider uppercase mb-3">
            <span>[ 02 · TECH ARSENAL & TOOLING ]</span>
          </div>
          <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-on-surface">
            Technical Stack & <span className="text-secondary italic">Core Tooling</span>
          </h2>
          <p className="mt-3 font-body text-sm sm:text-base text-on-surface-variant max-w-xl mx-auto">
            Cloud infrastructure primitives, runtime frameworks, and databases deployed across production and research.
          </p>

          {/* Filter Tabs */}
          {categories.length > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
              {tabList.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-lg font-headline text-xs sm:text-sm tracking-tight transition-all duration-200 cursor-pointer ${
                      active
                        ? 'bg-[#111111] text-[#F3EEE3] shadow-sm font-bold'
                        : 'bg-surface-bright/80 text-on-surface-variant hover:text-on-surface hover:bg-surface-bright border border-[#111111]/8'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Categories Grid with Staggered CSS Animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 min-h-[360px]">
          {filteredCategories.map((cat, idx) => (
            <div
              key={cat.id || cat._id || cat.title || idx}
              style={{ transitionDelay: `${idx * 75}ms` }}
              className={`reveal-init ${visible ? 'is-visible' : ''} group relative bg-surface-bright/95 border border-[#111111]/10 rounded-2xl p-6 sm:p-8 hover:border-primary/40 hover:shadow-md transition-all duration-300 flex flex-col justify-between`}
            >
              <div>
                {/* Header with icon & badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary border border-primary/20">
                      <span className="material-symbols-outlined text-xl">
                        {cat.icon || 'terminal'}
                      </span>
                    </div>
                    <h3 className="font-headline font-bold text-lg sm:text-xl text-on-surface">
                      {cat.title}
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-primary font-bold uppercase tracking-wider bg-secondary-fixed/30 px-2.5 py-1 rounded-md">
                    {cat.skills?.length || 0} Tools
                  </span>
                </div>

                {cat.description && (
                  <p className="font-body text-xs sm:text-sm text-on-surface-variant mb-6 leading-relaxed">
                    {cat.description}
                  </p>
                )}
              </div>

              {/* Skills Pill Tags - Rendered 100% dynamically from CMS */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-[#111111]/8">
                {cat.skills?.map((skill) => (
                  <div
                    key={skill}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface border border-[#111111]/8 text-xs font-headline font-semibold hover:border-primary/50 hover:bg-surface-bright transition-all"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
