import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data';
import { prefersReducedMotion } from './ui';

const AUTOPLAY_MS = 6500;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slideRef = useRef<HTMLDivElement>(null);
  const count = TESTIMONIALS.length;

  const go = (dir: number) => setIndex((v) => (v + dir + count) % count);

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const id = window.setInterval(() => setIndex((v) => (v + 1) % count), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, count, index]);

  useEffect(() => {
    if (!slideRef.current || prefersReducedMotion()) return;
    gsap.fromTo(
      slideRef.current,
      { autoAlpha: 0, y: 26 },
      { autoAlpha: 1, y: 0, duration: 0.85, ease: 'power3.out' },
    );
  }, [index]);

  const active = TESTIMONIALS[index];

  return (
    <section
      className="section testimonials"
      id="testimonials"
      aria-label="Client testimonials"
    >
      <div className="wrap">
        <p className="eyebrow" data-reveal>
          Client Words
        </p>

        <div
          className="testimonial-stage"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="testimonial-slide is-active" ref={slideRef} key={index} aria-live="polite">
            <span className="testimonial__quote-mark" aria-hidden="true">
              &ldquo;
            </span>
            <blockquote className="testimonial__quote">{active.quote}</blockquote>
            <p className="testimonial__author">
              <strong>{active.author}</strong>
              <span>{active.role}</span>
            </p>
            <p className="testimonial__note">( Placeholder testimonial — replace with client copy )</p>
          </div>
        </div>

        <div className="testimonial-controls" data-reveal>
          <button
            type="button"
            className="tbtn"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
          >
            <ArrowLeft aria-hidden="true" />
          </button>
          <div className="testimonial-dots" role="tablist" aria-label="Choose testimonial">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.author}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Testimonial from ${t.author}`}
                className={i === index ? 'is-active' : ''}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          <button
            type="button"
            className="tbtn"
            onClick={() => go(1)}
            aria-label="Next testimonial"
          >
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
