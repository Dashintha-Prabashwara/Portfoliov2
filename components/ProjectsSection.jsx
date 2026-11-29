'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useInView } from '@/lib/useInView';

export default function ProjectsSection({ projects = [] }) {
  const { ref: sectionRef, visible } = useInView(0.1);
  const [filter, setFilter] = useState('All');

  const statuses = ['All', ...Array.from(new Set(projects.map((p) => p.status).filter(Boolean)))];

  const filteredProjects =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.status === filter);

  return (
    <section id="projects" className="py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden">
      <div ref={sectionRef} className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div
          className={`reveal-init ${visible ? 'is-visible' : ''} flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16`}
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-bright border border-[#111111]/8 font-mono text-xs text-primary font-bold tracking-wider uppercase mb-3">
              <span>[ 03 · FEATURED BUILDS ]</span>
            </div>
            <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-on-surface">
              Featured <span className="text-secondary italic">Engineering Projects</span>
            </h2>
            <p className="mt-2 font-body text-sm sm:text-base text-on-surface-variant max-w-xl">
              Architectural builds, cloud implementations, automated systems, and full-stack platforms.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Dashintha-Prabashwara"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-headline text-xs sm:text-sm font-bold text-on-surface hover:text-primary transition-colors border-b-2 border-primary/40 hover:border-primary pb-0.5"
            >
              All Repositories & Architecture Details
              <span className="material-symbols-outlined text-sm">arrow_outward</span>
            </a>
          </div>
        </div>

        {/* Filter Tabs */}
        {statuses.length > 2 && (
          <div
            className={`reveal-init ${visible ? 'is-visible' : ''} flex flex-wrap items-center gap-2 mb-10`}
          >
            {statuses.map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-headline font-semibold transition-all cursor-pointer ${
                  filter === status
                    ? 'bg-[#111111] text-[#F3EEE3]'
                    : 'bg-surface-bright/80 text-on-surface-variant hover:text-on-surface border border-[#111111]/8'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        )}

        {/* Projects Grid with Staggered CSS Animation & Rigid Aspect Ratio */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 min-h-[420px]">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              style={{ transitionDelay: `${idx * 75}ms` }}
              className={`reveal-init ${visible ? 'is-visible' : ''} group relative bg-surface-bright/95 border border-[#111111]/10 rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between`}
            >
              <div>
                {/* Rigid aspect-ratio container prevents any layout shift or glitch */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface-container-low flex-shrink-0">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      unoptimized
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-surface-container-high/40">
                      <span className="material-symbols-outlined text-4xl text-on-surface-variant/40">
                        terminal
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 via-transparent to-transparent pointer-events-none" />

                  {project.status && (
                    <div className="absolute top-3 left-3 bg-[#111111]/80 backdrop-blur-md border border-white/20 text-white text-[11px] font-headline font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          project.status === 'Production'
                            ? 'bg-emerald-400'
                            : 'bg-primary'
                        }`}
                      />
                      {project.status}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6">
                  <h3 className="font-headline font-bold text-lg sm:text-xl text-on-surface group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <p className="font-body text-xs sm:text-sm text-on-surface-variant mt-2 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies tags */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.technologies?.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-surface-container text-[11px] font-headline font-medium text-on-surface-variant"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Links */}
              <div className="px-5 sm:px-6 pb-5 pt-3 flex items-center justify-between border-t border-[#111111]/6">
                <div className="flex items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-headline font-bold text-primary hover:text-secondary transition-colors"
                    >
                      <span>Live Demo</span>
                      <span className="material-symbols-outlined text-sm">arrow_outward</span>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-headline font-semibold text-on-surface-variant hover:text-on-surface transition-colors"
                    >
                      <span>Source</span>
                      <span className="material-symbols-outlined text-sm">code</span>
                    </a>
                  )}
                </div>

                {project.blogUrl && (
                  <Link
                    href={project.blogUrl}
                    className="text-[11px] font-mono text-secondary hover:text-primary font-bold uppercase tracking-wider"
                  >
                    Case Study →
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
