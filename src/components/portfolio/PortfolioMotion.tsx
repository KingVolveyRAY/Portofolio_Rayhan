'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

export function PortfolioMotion() {
  const path = usePathname();

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const activePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

    let lenis: Lenis | null = null;
    let updateLenis: ((time: number) => void) | null = null;
    let ctx: gsap.Context | null = null;
    let mm: gsap.MatchMedia | null = null;
    let refreshRaf = 0;

    // 1. Unified Smooth Scroll (Lenis) + GSAP ScrollTrigger Choreography
    // Strictly disabled when prefers-reduced-motion is active so native OS scroll works freely.
    if (!reducedMotion.matches) {
      lenis = new Lenis({
        autoRaf: false,
        lerp: 0.09,
        smoothWheel: true,
        syncTouch: false,
        anchors: { offset: -96 },
      });

      lenis.on('scroll', ScrollTrigger.update);

      updateLenis = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);

      // Handle initial route scroll & hash smoothly
      if (window.location.hash) {
        const targetEl = document.querySelector<HTMLElement>(window.location.hash);
        if (targetEl) {
          requestAnimationFrame(() => {
            lenis?.scrollTo(targetEl, { offset: -96, immediate: true });
          });
        }
      } else {
        lenis.scrollTo(0, { immediate: true });
      }

      // 2. GSAP Scroll Choreography (StrictMode-proof via gsap.context)
      ctx = gsap.context(() => {
        // Split-word section heading reveals
        gsap.utils.toArray<HTMLElement>('.section-heading, .subpage-intro').forEach((heading) => {
          const words = heading.querySelectorAll<HTMLElement>('.word-inner');
          const eyebrow = heading.querySelector<HTMLElement>('.eyebrow');
          const desc = heading.querySelector<HTMLElement>('.section-description, p:not(.eyebrow)');

          if (words.length > 0) {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: heading,
                start: 'top 90%',
                once: true,
              },
            });

            if (eyebrow) {
              tl.fromTo(
                eyebrow,
                { opacity: 0, x: -12 },
                { opacity: 1, x: 0, duration: 0.45, ease: 'power3.out', clearProps: 'transform' },
                0,
              );
            }

            tl.fromTo(
              words,
              { yPercent: 112, opacity: 0 },
              {
                yPercent: 0,
                opacity: 1,
                duration: 0.72,
                stagger: 0.055,
                ease: 'power3.out',
                clearProps: 'transform,willChange',
              },
              eyebrow ? 0.06 : 0,
            );

            if (desc) {
              tl.fromTo(
                desc,
                { opacity: 0, y: 14 },
                { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', clearProps: 'transform' },
                0.2,
              );
            }
          }
        });

        // Staggered bento / card grid groups
        gsap.utils.toArray<HTMLElement>('[data-stagger-group]').forEach((group) => {
          const items = Array.from(group.children).filter(
            (child): child is HTMLElement => child instanceof HTMLElement,
          );
          if (items.length === 0) return;

          gsap.fromTo(
            items,
            { opacity: 0, y: 30, scale: 0.975 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.68,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,willChange',
              scrollTrigger: {
                trigger: group,
                start: 'top 88%',
                once: true,
              },
            },
          );
        });

        // Standalone [data-reveal] blocks
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
          if (el.closest('[data-stagger-group]') || el.classList.contains('section-heading')) return;
          gsap.fromTo(
            el,
            { opacity: 0, y: 26 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: 'power3.out',
              clearProps: 'transform,willChange',
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true,
              },
            },
          );
        });

        // Scroll-scrubbed vertical timeline beam + dot illumination
        document.querySelectorAll<HTMLElement>('.timeline-shell').forEach((shell) => {
          const beam = shell.querySelector<HTMLElement>('.timeline-progress');
          if (beam) {
            gsap.fromTo(
              beam,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: shell,
                  start: 'top 74%',
                  end: 'bottom 78%',
                  scrub: 0.35,
                },
              },
            );
          }

          shell.querySelectorAll<HTMLElement>('.timeline > li').forEach((item) => {
            const dot = item.querySelector<HTMLElement>('.timeline-dot');
            if (!dot) return;
            ScrollTrigger.create({
              trigger: item,
              start: 'top 76%',
              once: true,
              onEnter: () => dot.classList.add('is-lit'),
            });
          });
        });
      });

      // Desktop-only scrubbed hero depth parallax
      mm = gsap.matchMedia();
      mm.add('(min-width: 851px)', () => {
        const hero = document.querySelector<HTMLElement>('.hero');
        const heroVisual = document.querySelector<HTMLElement>('.hero-visual');
        if (hero && heroVisual) {
          gsap.to(heroVisual, {
            y: 62,
            scale: 0.96,
            opacity: 0.72,
            ease: 'none',
            scrollTrigger: {
              trigger: hero,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.35,
            },
          });
        }
      });

      refreshRaf = requestAnimationFrame(() => ScrollTrigger.refresh());
    }

    // Smooth same-page anchor links for Next.js <Link href="/id#section">
    function handleAnchorClick(event: MouseEvent) {
      if (!lenis || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href*="#"]');
      if (!anchor) return;
      const url = new URL(anchor.href, window.location.origin);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;

      if (url.hash === '#top' || url.hash === '#home') {
        event.preventDefault();
        lenis.scrollTo(0, { duration: 1.05 });
        window.history.replaceState(null, '', url.pathname + url.hash);
        return;
      }

      const targetEl = document.querySelector<HTMLElement>(url.hash);
      if (!targetEl) return;
      event.preventDefault();
      lenis.scrollTo(targetEl, { offset: -96, duration: 1.05 });
      window.history.replaceState(null, '', url.pathname + url.hash);
    }

    function handleLayoutChange() {
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }

    // 3. Interactive Pointer Effects (Spotlight, Magnetic CTA, 3D Card Tilt)
    function move(event: PointerEvent) {
      if (!activePointer.matches || reducedMotion.matches || event.pointerType === 'touch') return;
      const element = (event.target as Element).closest<HTMLElement>('[data-spotlight], [data-magnet]');
      if (!element) return;
      const { left, top, width, height } = element.getBoundingClientRect();
      if (width === 0 || height === 0) return;
      const x = (event.clientX - left) / width;
      const y = (event.clientY - top) / height;
      element.style.setProperty('--spot-x', (x * 100).toFixed(2) + '%');
      element.style.setProperty('--spot-y', (y * 100).toFixed(2) + '%');
      element.style.setProperty('--magnet-x', ((x - 0.5) * 11).toFixed(2) + 'px');
      element.style.setProperty('--magnet-y', ((y - 0.5) * 11).toFixed(2) + 'px');
      element.style.setProperty('--tilt-x', ((0.5 - y) * 5.5).toFixed(2) + 'deg');
      element.style.setProperty('--tilt-y', ((x - 0.5) * 5.5).toFixed(2) + 'deg');
    }

    function reset(event: PointerEvent) {
      const element = (event.target as Element).closest<HTMLElement>('[data-spotlight], [data-magnet]');
      const next = event.relatedTarget;
      if (!element || (next instanceof Node && element.contains(next))) return;
      for (const property of ['--magnet-x', '--magnet-y', '--tilt-x', '--tilt-y']) {
        element.style.removeProperty(property);
      }
    }

    document.addEventListener('click', handleAnchorClick);
    window.addEventListener('portfolio:layout-change', handleLayoutChange);
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerout', reset);

    return () => {
      cancelAnimationFrame(refreshRaf);
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('portfolio:layout-change', handleLayoutChange);
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerout', reset);
      mm?.revert();
      ctx?.revert();
      if (updateLenis) gsap.ticker.remove(updateLenis);
      lenis?.destroy();
    };
  }, [path]);

  return null;
}
