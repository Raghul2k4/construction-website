import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { prefersReducedMotion } from './ui';

/**
 * Dedicated phone hero — no video, no pinning, no scrubbing.
 * Full-bleed completed-home imagery with a slow Ken Burns drift,
 * editorial type block and a trust-stats strip. Data cost on mobile
 * is a single poster image.
 */
export default function HeroMobile() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const lines = root.querySelectorAll('.hero__title .line > span');
      gsap.set(lines, { yPercent: 118 });
      gsap.set(['.hero-m__eyebrow', '.hero-m__sub'], { autoAlpha: 0, y: 24 });
      gsap.set('.hero-m__ctas .btn', { autoAlpha: 0, y: 20 });
      gsap.set('.hero-m__stats li', { autoAlpha: 0, y: 16 });
      gsap.set('.hero-m__cue', { autoAlpha: 0 });

      gsap
        .timeline({ delay: 1.5, defaults: { ease: 'power4.out' } })
        .to(lines, { yPercent: 0, duration: 1.15, stagger: 0.13 }, 0)
        .to('.hero-m__eyebrow', { autoAlpha: 1, y: 0, duration: 0.85 }, 0.25)
        .to('.hero-m__sub', { autoAlpha: 1, y: 0, duration: 0.85 }, 0.5)
        .to('.hero-m__ctas .btn', { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.12 }, 0.65)
        .to('.hero-m__stats li', { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 }, 0.85)
        .to('.hero-m__cue', { autoAlpha: 1, duration: 0.9 }, 1.05);
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero hero--mobile" id="home" ref={rootRef} aria-label="Meridian — premium construction">
      <div className="hero-m__media" aria-hidden="true">
        <img
          className="hero-m__img"
          src="/poster-end.jpg"
          alt=""
          fetchPriority="high"
        />
      </div>
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero-m__content wrap">
        <p className="eyebrow hero__eyebrow hero-m__eyebrow">Building Tomorrow. Today.</p>
        <h1 className="display hero__title hero-m__title">
          <span className="line">
            <span>We Build Dreams.</span>
          </span>
          <span className="line">
            <span>
              <em>Brick by Brick.</em>
            </span>
          </span>
        </h1>
        <p className="hero__sub hero-m__sub">
          Crafting exceptional spaces through innovation, precision, and timeless architecture.
        </p>

        <div className="hero__ctas hero-m__ctas">
          <a href="#projects" className="btn btn-gold">
            Explore Our Projects
            <ArrowRight aria-hidden="true" />
          </a>
          <a href="#contact" className="btn btn-line">
            Start Your Project
          </a>
        </div>

        <ul className="hero-m__stats" aria-label="Meridian at a glance">
          <li>
            <strong>15+</strong>
            <span>Years Building</span>
          </li>
          <li>
            <strong>250+</strong>
            <span>Projects Done</span>
          </li>
          <li>
            <strong>100%</strong>
            <span>Quality Promise</span>
          </li>
        </ul>
      </div>

      <a href="#about" className="hero-m__cue" aria-label="Scroll down to learn more about Meridian">
        <span>Scroll</span>
        <span className="hero-m__cue-line" aria-hidden="true">
          <i />
        </span>
      </a>
    </section>
  );
}
