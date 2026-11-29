'use client';

import { useEffect, useState, useCallback } from 'react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const calculateScroll = useCallback(() => {
    if (typeof window === 'undefined') return;
    const currentScroll = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    // Show button after 350px of scrolling
    setVisible(currentScroll > 350);

    if (maxScroll > 0) {
      const progress = Math.min(100, Math.max(0, (currentScroll / maxScroll) * 100));
      setScrollProgress(progress);
    }
  }, []);

  useEffect(() => {
    calculateScroll();
    window.addEventListener('scroll', calculateScroll, { passive: true });
    window.addEventListener('resize', calculateScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', calculateScroll);
      window.removeEventListener('resize', calculateScroll);
    };
  }, [calculateScroll]);

  const scrollToTop = () => {
    if (typeof window === 'undefined') return;

    // Check if Lenis smooth scroll instance is available on window
    if (window.__lenis && typeof window.__lenis.scrollTo === 'function') {
      window.__lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  // SVG circular progress parameters
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      title="Scroll to top"
      className={`fixed bottom-20 right-4 sm:bottom-24 sm:right-7 z-40 w-11 h-11 rounded-full bg-surface-bright/95 backdrop-blur-md border border-[#111111]/15 shadow-md flex items-center justify-center text-on-surface hover:text-primary hover:border-primary/50 hover:shadow-lg active:scale-95 transition-all duration-300 group cursor-pointer ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      {/* Dynamic SVG Circular Scroll Progress Ring */}
      <svg
        className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none p-0.5"
        viewBox="0 0 44 44"
      >
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#111111"
          strokeOpacity="0.08"
          strokeWidth="2.5"
        />
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#D9541E"
          strokeWidth="2.5"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-150 ease-out"
        />
      </svg>

      {/* Up Arrow Icon */}
      <span className="material-symbols-outlined text-lg group-hover:-translate-y-0.5 transition-transform duration-200 relative z-10">
        arrow_upward
      </span>
    </button>
  );
}
