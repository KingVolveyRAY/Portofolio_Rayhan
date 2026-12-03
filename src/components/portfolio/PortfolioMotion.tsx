'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function PortfolioMotion() {
  const path = usePathname();
  useEffect(() => {
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('reveal-entered');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));

    const activePointer = matchMedia('(hover: hover) and (pointer: fine)');
    function move(event: PointerEvent) {
      if (!activePointer.matches || reducedMotion.matches || event.pointerType === 'touch') return;
      const element = (event.target as Element).closest<HTMLElement>('[data-spotlight], [data-magnet]');
      if (!element) return;
      const { left, top, width, height } = element.getBoundingClientRect();
      const x = (event.clientX - left) / width;
      const y = (event.clientY - top) / height;
      element.style.setProperty('--spot-x', x * 100 + '%');
      element.style.setProperty('--spot-y', y * 100 + '%');
      element.style.setProperty('--magnet-x', (x - 0.5) * 9 + 'px');
      element.style.setProperty('--magnet-y', (y - 0.5) * 9 + 'px');
      element.style.setProperty('--tilt-x', (0.5 - y) * 5 + 'deg');
      element.style.setProperty('--tilt-y', (x - 0.5) * 5 + 'deg');
    }
    function reset(event: PointerEvent) {
      const element = (event.target as Element).closest<HTMLElement>('[data-spotlight], [data-magnet]');
      const next = event.relatedTarget;
      if (!element || (next instanceof Node && element.contains(next))) return;
      for (const property of ['--magnet-x', '--magnet-y', '--tilt-x', '--tilt-y']) {
        element.style.removeProperty(property);
      }
    }
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerout', reset);
    return () => {
      observer.disconnect();
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerout', reset);
    };
  }, [path]);

  return null;
}
