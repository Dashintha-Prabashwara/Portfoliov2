import Link from 'next/link';
import { SOCIAL_LINKS } from '@/lib/constants';

export default function Footer({ className = '' }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`bg-[#111111] text-[#F3EEE3] w-full py-10 sm:py-14 border-t border-[#111111] ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          {/* Brand & title */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <Link
              href="/"
              className="text-xl font-bold tracking-tighter text-[#F3EEE3] font-headline hover:text-[#D9541E] transition-colors"
            >
              Dashintha Jayawardana
            </Link>
            <p className="font-body text-xs text-[#F3EEE3]/60 mt-1">
              DevOps & Cloud Systems • Undergraduate at University of Moratuwa
            </p>
          </div>

          {/* Quick social links */}
          <div className="flex items-center gap-5 text-sm">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F3EEE3]/70 hover:text-[#D9541E] transition-colors font-headline font-semibold text-xs uppercase tracking-wider"
            >
              GitHub
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F3EEE3]/70 hover:text-[#D9541E] transition-colors font-headline font-semibold text-xs uppercase tracking-wider"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="text-[#F3EEE3]/70 hover:text-[#D9541E] transition-colors font-headline font-semibold text-xs uppercase tracking-wider"
            >
              Email
            </a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 text-xs text-[#F3EEE3]/60 font-body">
          <div className="text-center sm:text-left">
            © {currentYear} Dashintha Jayawardana. Built with Next.js & Tailwind CSS.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 font-mono text-[11px] uppercase tracking-wider">
            <a
              href="#about"
              className="text-[#F3EEE3]/70 hover:text-[#D9541E] transition-colors"
            >
              About
            </a>
            <a
              href="#skills"
              className="text-[#F3EEE3]/70 hover:text-[#D9541E] transition-colors"
            >
              Skills
            </a>
            <a
              href="#projects"
              className="text-[#F3EEE3]/70 hover:text-[#D9541E] transition-colors"
            >
              Projects
            </a>
            <a
              href="#experience"
              className="text-[#F3EEE3]/70 hover:text-[#D9541E] transition-colors"
            >
              Experience
            </a>
            <Link
              href="/blog"
              className="text-[#F3EEE3]/70 hover:text-[#D9541E] transition-colors"
            >
              Blog
            </Link>
            <Link
              href="/#github"
              className="text-[#F3EEE3]/70 hover:text-[#D9541E] transition-colors"
            >
              Telemetry
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
