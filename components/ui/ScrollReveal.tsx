'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Progressive-enhancement scroll reveal observer.
 * Keeps section and page components server-rendered while smoothly revealing
 * `.reveal` elements once as they enter the viewport.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const root = document.documentElement;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      delete root.dataset.motion;
      return;
    }

    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    const viewportHeight = window.innerHeight || root.clientHeight;

    // Batch-read geometry before mutating the DOM to prevent layout thrashing
    // and avoid flashing elements that SSR already painted inside the viewport.
    const initiallyVisible: HTMLElement[] = [];
    const toObserve: HTMLElement[] = [];

    for (const el of elements) {
      if (el.dataset.visible === 'true') continue;
      if (el.getBoundingClientRect().top < viewportHeight * 0.92) {
        initiallyVisible.push(el);
      } else {
        toObserve.push(el);
      }
    }

    for (const el of initiallyVisible) {
      el.dataset.visible = 'true';
    }

    root.dataset.motion = 'ready';

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.visible = 'true';
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px',
      },
    );

    for (const el of toObserve) {
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
