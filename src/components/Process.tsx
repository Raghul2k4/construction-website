import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS } from '../data';
import { SplitWords, prefersReducedMotion } from './ui';

gsap.registerPlugin(ScrollTrigger);

export default function Process() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.process__rail-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.process__timeline',
            start: 'top 72%',
            end: 'bottom 55%',
            scrub: 0.4,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>('.process-step').forEach((step) => {
        gsap.fromTo(
          step,
          { autoAlpha: 0, y: 36 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 78%',
              toggleClass: { targets: step, className: 'is-active' },
            },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section" id="process" ref={rootRef}>
      <div className="wrap">
        <div className="sec-head" style={{ marginInline: 'auto', textAlign: 'center' }}>
          <p className="eyebrow" data-reveal style={{ justifyContent: 'center' }}>
            Our Process
          </p>
          <h2 className="display" data-split>
            <SplitWords text="From empty plot" />{' '}
            <em>
              <SplitWords text="to front door." />
            </em>
          </h2>
          <p data-reveal style={{ marginInline: 'auto' }}>
            The same journey you scrolled through at the top of this page — five stages,
            one accountable team, zero surprises.
          </p>
        </div>

        <div className="process__timeline">
          <div className="process__rail" aria-hidden="true">
            <div className="process__rail-fill" />
          </div>
          <div className="process__steps">
            {PROCESS.map((step, i) => (
              <div className="process-step" key={step.title}>
                <span className="process-step__dot" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="process-step__body">
                  <h3>
                    {step.title}
                    <span className="process-step__time">{step.duration}</span>
                  </h3>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
