import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type RevealPreset =
  | 'fadeUp' | 'fadeDown' | 'fadeLeft' | 'fadeRight'
  | 'fadeIn' | 'scaleUp' | 'clipLeft' | 'clipUp';

interface RevealOptions {
  selector: string;
  preset?: RevealPreset;
  stagger?: number;
  delay?: number;
  duration?: number;
  start?: string;
}

const fromVars: Record<RevealPreset, gsap.TweenVars> = {
  fadeUp:    { opacity: 0, y: 60 },
  fadeDown:  { opacity: 0, y: -40 },
  fadeLeft:  { opacity: 0, x: -60 },
  fadeRight: { opacity: 0, x: 60 },
  fadeIn:    { opacity: 0 },
  scaleUp:   { opacity: 0, scale: 0.88, transformOrigin: 'center bottom' },
  clipLeft:  { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
  clipUp:    { opacity: 0, clipPath: 'inset(100% 0 0 0)' },
};

const toVars: Record<RevealPreset, gsap.TweenVars> = {
  fadeUp:    { opacity: 1, y: 0 },
  fadeDown:  { opacity: 1, y: 0 },
  fadeLeft:  { opacity: 1, x: 0 },
  fadeRight: { opacity: 1, x: 0 },
  fadeIn:    { opacity: 1 },
  scaleUp:   { opacity: 1, scale: 1 },
  clipLeft:  { opacity: 1, clipPath: 'inset(0 0% 0 0)' },
  clipUp:    { opacity: 1, clipPath: 'inset(0% 0 0 0)' },
};

export function useScrollReveal(reveals: RevealOptions[]) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      reveals.forEach(({
        selector,
        preset = 'fadeUp',
        stagger = 0,
        delay = 0,
        duration = 0.8,
        start = 'top 85%',
      }) => {
        const els = gsap.utils.toArray<Element>(selector);
        if (!els.length) return;

        gsap.fromTo(els, fromVars[preset], {
          ...toVars[preset],
          duration,
          delay,
          stagger,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: els[0],
            start,
            toggleActions: 'play none none none',
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);
}
