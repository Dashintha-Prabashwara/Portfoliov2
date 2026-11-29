'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import CVDownloadButton from './CVDownloadButton';

const NAV_LINKS = [
  { href: '/#about', label: 'About', id: 'about' },
  { href: '/#skills', label: 'Skills', id: 'skills' },
  { href: '/#projects', label: 'Projects', id: 'projects' },
  { href: '/#experience', label: 'Experience', id: 'experience' },
  { href: '/#github', label: 'GitHub', id: 'github' },
  { href: '/#blog', label: 'Blog', id: 'blog' },
  { href: '/#contact', label: 'Contact', id: 'contact' },
];

export default function Navigation() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/#')) {
      return false;
    }
    return pathname.startsWith(href);
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const handleNavClick = (e, href) => {
    if (pathname === '/' && href.startsWith('/#')) {
      e.preventDefault();
      const targetId = href.replace('/#', '#');
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        if (typeof window !== 'undefined' && window.__lenis) {
          window.__lenis.scrollTo(targetEl, { offset: -80, duration: 1.2 });
        } else {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
      closeMobileMenu();
    } else {
      closeMobileMenu();
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#F3EEE3]/90 backdrop-blur-md border-b border-[#111111]/8">
      <div className="flex justify-between items-center px-4 sm:px-6 py-3.5 sm:py-4 max-w-7xl mx-auto w-full">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group text-lg sm:text-xl font-bold tracking-tighter text-[#111111] font-headline hover:text-[#D9541E] transition-colors flex items-center gap-1.5"
        >
          <span>Dashintha</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#D9541E] group-hover:scale-125 transition-transform" />
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            const className = `font-headline tracking-tight text-xs sm:text-sm uppercase transition-colors ${
              active
                ? 'text-[#D9541E] font-bold border-b-2 border-[#D9541E] pb-0.5'
                : 'text-[#555550] hover:text-[#111111]'
            }`;

            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={className}
              >
                {link.label}
              </a>
            );
          })}
          <CVDownloadButton />
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-[#111111] hover:text-[#D9541E] transition-colors p-1"
          aria-label="Toggle mobile menu"
          aria-expanded={mobileMenuOpen}
        >
          <span className="material-symbols-outlined text-2xl">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden bg-[#F3EEE3]/98 border-t border-[#111111]/10 px-4 sm:px-6 py-5 shadow-lg"
        >
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              const className = `font-headline tracking-tight text-sm uppercase transition-colors ${
                active
                  ? 'text-[#D9541E] font-bold'
                  : 'text-[#555550] hover:text-[#111111]'
              }`;

              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={className}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-2 border-t border-[#111111]/10">
              <CVDownloadButton />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
