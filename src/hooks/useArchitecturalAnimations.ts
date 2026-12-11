import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useArchitecturalAnimations(
  containerRef: React.RefObject<HTMLElement | null>,
  routeKey: string
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Hero stagger entrance (immediate, crisp)
      const heroItems = container.querySelectorAll('.gsap-hero-stagger');
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.11,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      // Scroll-triggered editorial reveals
      const revealEls = container.querySelectorAll('.gsap-reveal');
      revealEls.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // Subtle architectural parallax on featured full-width media
      const parallaxEls = container.querySelectorAll('.gsap-parallax');
      parallaxEls.forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, container);

    return () => {
      ctx.revert();
    };
  }, [containerRef, routeKey]);
}
