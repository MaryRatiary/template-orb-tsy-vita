import React, { useEffect, useRef, useMemo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScrollReveal = ({
  children,
  scrollContainerRef,
  enableBlur = true,
  baseOpacity = 0.1,
  baseRotation = 3,
  blurStrength = 4,
  containerClassName = '',
  textClassName = '',
  rotationEnd = 'bottom bottom',
  wordAnimationEnd = 'bottom bottom'
}) => {
  const containerRef = useRef(null);

  const splitText = useMemo(() => {
    const text = typeof children === 'string' ? children : '';
    return text.split(/(\s+)/).map((word, index) => {
      if (word.match(/^\s+$/)) return word;
      return (
        <span
          className="word"
          key={index}
          style={{ display: 'inline-block', transformOrigin: 'center' }}
        >
          {word}
        </span>
      );
    });
  }, [children]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const scroller = scrollContainerRef && scrollContainerRef.current ? scrollContainerRef.current : undefined;
    const stCfg = (cfg) => (scroller ? { ...cfg, scroller } : cfg);

    el.style.willChange = 'transform, opacity';

    const ctx = gsap.context(() => {
      const wordElements = el.querySelectorAll('.word');

      if (wordElements.length) {
        // initial state for smooth interpolation
        gsap.set(wordElements, {
          opacity: baseOpacity,
          y: 14,
          filter: enableBlur ? `blur(${blurStrength}px)` : 'none',
          willChange: 'opacity, transform, filter'
        });
      }

      gsap.set(el, { rotate: baseRotation });

      const tl = gsap.timeline({
        scrollTrigger: stCfg({
          trigger: el,
          start: 'top 92%',
          end: 'bottom 60%',
          scrub: 0.6,
          // markers: true, // enable to debug trigger positions
        })
      });

      // subtle rotation of the block
      tl.fromTo(el, { rotate: baseRotation }, { rotate: 0, ease: 'none' }, 0);

      // reveal words progressively: opacity, y up, blur out
      if (wordElements.length) {
        tl.fromTo(
          wordElements,
          { opacity: baseOpacity, y: 14, filter: enableBlur ? `blur(${blurStrength}px)` : 'none' },
          { opacity: 1, y: 0, filter: 'blur(0px)', ease: 'none', stagger: 0.06 },
          0
        );
      }

      ScrollTrigger.refresh();
    }, el);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollContainerRef, enableBlur, baseOpacity, baseRotation, blurStrength]);

  return (
    <h2 ref={containerRef} className={`my-8 mx-4 ${containerClassName}`}>
      <p className={`text-[clamp(1.5rem,3vw,2rem)] leading-[1.5] font-semibold ${textClassName}`}>
        {splitText}
      </p>
    </h2>
  );
};

export default ScrollReveal;