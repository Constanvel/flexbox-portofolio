import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from '../motion-policy';
gsap.registerPlugin(ScrollTrigger);
export default function useReveal(root, reduced) {
  useLayoutEffect(() => {
    if (reduced) return;
    const context = gsap.context(() => {
      const select = gsap.utils.selector(root);
      const reveal = (selector, options) => {
        const targets = select(selector);
        if (targets.length) gsap.from(targets, options);
      };
      reveal('[data-line]', {
        y: 24,
        opacity: 0,
        duration: motion.title,
        stagger: 0.08,
        ease: motion.ease,
      });
      reveal('[data-hero-support]', {
        y: 12,
        opacity: 0,
        duration: motion.support,
        delay: 0.18,
        ease: motion.ease,
      });
      reveal('[data-hero-visual]', {
        y: 20,
        duration: motion.visual,
        ease: motion.ease,
      });
      reveal('[data-brand-ribbon]', {
        x: 18,
        y: -10,
        opacity: 0,
        duration: motion.visual,
        stagger: 0.1,
        ease: motion.ease,
      });
      const heroPreviews = select('.hero-preview');
      if (heroPreviews.length)
        gsap.fromTo(
          heroPreviews,
          { clipPath: 'inset(0 0 100% 0 round 28px)' },
          {
            clipPath: 'inset(0 0 0% 0 round 28px)',
            duration: motion.visual,
            ease: motion.ease,
            clearProps: 'clipPath',
          },
        );
      const fan = select('[data-reveal-fan]');
      const fanCards = select('[data-reveal-fan] .project-card');
      if (fan.length && fanCards.length) {
        gsap.from(fanCards, {
          y: 28,
          opacity: 0,
          duration: motion.reveal,
          stagger: 0.1,
          ease: motion.ease,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: fan[0], start: 'top 84%', once: true },
        });
      }
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        select('[data-brand-parallax]').forEach((el) => {
          gsap.to(el, {
            yPercent: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          });
        });
      }
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 18,
          opacity: 0,
          duration: motion.reveal,
          ease: motion.ease,
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });
    }, root);
    const focus = (event) => {
      const group = event.target.closest(
        '[data-reveal], [data-reveal-fan] .project-card, [data-hero-support], [data-hero-visual]',
      );
      if (group) {
        gsap.killTweensOf(group);
        gsap.set(group, { clearProps: 'transform,opacity,visibility' });
      }
    };
    const element = root.current;
    element.addEventListener('focusin', focus);
    return () => {
      element.removeEventListener('focusin', focus);
      context.revert();
    };
  }, [root, reduced]);
}
