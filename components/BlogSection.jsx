'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function BlogSection({ blogs = [] }) {
  const displayBlogs = blogs.slice(0, 3);

  return (
    <section id="blogs-articles" className="py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden">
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
              <span>[ 05 · TECHNICAL WRITING ]</span>
            </div>
            <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-on-surface">
              Articles & <span className="text-secondary italic">Engineering Notes</span>
            </h2>
            <p className="mt-2 font-body text-sm sm:text-base text-on-surface-variant max-w-xl">
              Architectural deep-dives, infrastructure automation guides, and thoughts on distributed systems.
            </p>
          </div>

          <div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-headline text-xs sm:text-sm font-bold text-on-surface hover:text-primary transition-colors border-b-2 border-primary/40 hover:border-primary pb-0.5"
            >
              All Articles & Writing
              <span className="material-symbols-outlined text-sm">arrow_outward</span>
            </Link>
          </div>
        </motion.div>

        {/* Blogs Grid with Staggered Scroll Animation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {displayBlogs.map((post, idx) => (
            <motion.article
              key={post.id || post._id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-surface-bright/95 border border-[#111111]/10 rounded-2xl p-6 sm:p-7 hover:border-primary/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Meta Header */}
                <div className="flex items-center justify-between text-xs font-mono mb-4">
                  <span className="text-primary font-bold uppercase tracking-wider bg-secondary-fixed/40 px-2.5 py-1 rounded">
                    {post.category || 'Engineering'}
                  </span>
                  <span className="text-on-surface-variant/70">
                    {post.readTime || '5 min read'}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-headline font-bold text-lg sm:text-xl text-on-surface group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                  <Link href={`/blog/${post.id || post._id}`}>
                    {post.title}
                  </Link>
                </h3>

                {/* Excerpt */}
                <p className="font-body text-xs sm:text-sm text-on-surface-variant mt-3 line-clamp-3 leading-relaxed">
                  {post.excerpt || post.description || 'Deep technical breakdown of architectural patterns and implementation practices.'}
                </p>
              </div>

              {/* Read Link */}
              <div className="mt-6 pt-4 border-t border-[#111111]/6 flex items-center justify-between">
                <Link
                  href={`/blog/${post.id || post._id}`}
                  className="inline-flex items-center gap-1.5 font-headline font-bold text-xs sm:text-sm text-primary group-hover:text-secondary transition-colors"
                >
                  <span>Read Article</span>
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </Link>
                <span className="text-xs font-mono text-on-surface-variant/60">
                  {post.publishedDate || '2026'}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
