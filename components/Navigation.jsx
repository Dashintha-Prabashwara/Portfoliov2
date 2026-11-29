'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef, useCallback } from 'react';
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

const SECTION_IDS = NAV_LINKS.map((item) => item.id);

export default function Navigation() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const isClickScrolling = useRef(false);

  // Scroll spy logic for tracking active section on home page
  const updateActiveSection = useCallback(() => {
    if (pathname !== '/' || isClickScrolling.current) return;

    const scrollY = window.scrollY || window.pageYOffset;
    const windowHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    // Check if bottom of document reached (highlight Contact)
    if (windowHeight + scrollY >= docHeight - 70) {
      setActiveSection('contact');
      return;
    }

    // If near the very top in Hero, no section is active
    if (scrollY < 200) {
      setActiveSection('');
      return;
    }

    const triggerLine = 160;
    let foundSection = '';

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine && rect.bottom > triggerLine) {
          foundSection = id;
          break;
        }
      }
    }

    if (foundSection) {
      setActiveSection(foundSection);
    }
  }, [pathname]);

  useEffect(() => {
    if (pathname !== '/') return;

    let animationFrameId;
    const onScroll = () => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(updateActiveSection);
    };

    // Initial check
    updateActiveSection();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    // Hook into Lenis smooth scrolling if present
    const checkLenis = () => {
      if (typeof window !== 'undefined' && window.__lenis) {
        window.__lenis.on('scroll', onScroll);
        return true;
      }
      return false;
    };

    let lenisHooked = checkLenis();
    let pollId;
    if (!lenisHooked) {
      pollId = setInterval(() => {
        if (checkLenis()) {
          clearInterval(pollId);
        }
      }, 150);
      setTimeout(() => clearInterval(pollId), 3000);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (typeof window !== 'undefined' && window.__lenis) {
        window.__lenis.off('scroll', onScroll);
      }
      if (pollId) clearInterval(pollId);
    };
  }, [pathname, updateActiveSection]);

  const isLinkActive = (link) => {
    if (pathname === '/') {
      return activeSection === link.id;
    }
    // Matching routes on subpages
    if (pathname.startsWith(`/${link.id}`)) {
      return true;
    }
    return false;
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const handleNavClick = (e, href, id) => {
    if (pathname === '/' && href.startsWith('/#')) {
      e.preventDefault();
      if (id) {
        setActiveSection(id);
        isClickScrolling.current = true;
        setTimeout(() => {
          isClickScrolling.current = false;
        }, 800);
      }

      const targetId = href.replace('/#', '#');
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        if (typeof window !== 'undefined' && window.__lenis) {
          window.__lenis.scrollTo(targetEl, { offset: -70, duration: 1.2 });
        } else {
          const top = targetEl.getBoundingClientRect().top + window.scrollY - 70;
          window.scrollTo({ top, behavior: 'smooth' });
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
            const active = isLinkActive(link);
            const className = `relative py-1 font-headline tracking-tight text-xs sm:text-sm uppercase transition-colors duration-200 ${
              active
                ? 'text-[#D9541E] font-bold'
                : 'text-[#555550] hover:text-[#111111]'
            }`;

            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.id)}
                className={className}
              >
                <span>{link.label}</span>
                <span
                  className={`absolute -bottom-1 left-0 right-0 h-0.5 bg-[#D9541E] rounded-full transition-all duration-300 origin-center ${
                    active ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  }`}
                />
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
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link);
              const className = `flex items-center justify-between font-headline tracking-tight text-sm uppercase transition-all duration-200 px-3.5 py-2.5 rounded-lg ${
                active
                  ? 'text-[#D9541E] font-bold bg-[#D9541E]/10 border-l-4 border-[#D9541E]'
                  : 'text-[#555550] hover:text-[#111111] hover:bg-black/5'
              }`;

              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.id)}
                  className={className}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D9541E]" />
                  )}
                </a>
              );
            })}
            <div className="pt-3 mt-1 border-t border-[#111111]/10">
              <CVDownloadButton />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
