'use client';

import { RefObject, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Standard restrained section entrance:
 * Fade + 24px rise, 0.7s, power3.out, once.
 * Respects prefers-reduced-motion and cleans up ScrollTriggers on unmount.
 */
export function useSectionReveal(
  scopeRef: RefObject<HTMLElement | null>,
  selector = '[data-reveal]'
) {
  useEffect(() => {
    const el = scopeRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const targets = el.querySelectorAll(selector);
      if (!targets.length) return;

      gsap.fromTo(
        targets,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        }
      );
    });

    return () => {
      mm.revert();
    };
  }, [scopeRef, selector]);
}
