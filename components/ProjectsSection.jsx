'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function ProjectsSection({ projects = [] }) {
  const [filter, setFilter] = useState('All');

  const statuses = ['All', ...Array.from(new Set(projects.map((p) => p.status).filter(Boolean)))];

  const filteredProjects =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.status === filter);

  return (
    <section id="projects" className="py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header with Scroll Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16"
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
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-headline text-xs sm:text-sm font-bold text-on-surface hover:text-primary transition-colors border-b-2 border-primary/40 hover:border-primary pb-0.5"
            >
              All Projects & Architecture Details
              <span className="material-symbols-outlined text-sm">arrow_outward</span>
            </Link>
          </div>
        </motion.div>

        {/* Filter Tabs */}
        {statuses.length > 2 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap items-center gap-2 mb-10"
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
          </motion.div>
        )}

        {/* Projects Grid with Staggered Scroll Animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative bg-surface-bright/95 border border-[#111111]/10 rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Cover Image Container */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-surface-container-low">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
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
              <div className="px-5 sm:px-6 pb-5 pt-2 flex items-center justify-between border-t border-[#111111]/6">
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
