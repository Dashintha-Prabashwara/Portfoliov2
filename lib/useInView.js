'use client';

import { useRef, useEffect, useState } from 'react';

export function useInView(threshold = 0.1, rootMargin = '0px 0px -40px 0px') {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const checkVisibility = () => {
      if (!el) return false;
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.95 && rect.bottom >= 0) {
        setVisible(true);
        return true;
      }
      return false;
    };

    // Immediate check
    if (checkVisibility()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);

    // Re-check after initial layout settles and when page un-hides
    const t1 = setTimeout(checkVisibility, 400);
    const t2 = setTimeout(checkVisibility, 900);

    return () => {
      observer.disconnect();
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [threshold, rootMargin]);

  return { ref, visible };
}
