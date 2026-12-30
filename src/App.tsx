import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import WhyUs from './components/WhyUs';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Cta from './components/Cta';
import Footer from './components/Footer';
import { splitStyles, prefersReducedMotion } from './components/ui';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [showLoader, setShowLoader] = useState(() => !prefersReducedMotion());
  const loaderRef = useRef<HTMLDivElement>(null);
  const loaderBarRef = useRef<HTMLElement>(null);

  /* Page loader — brand curtain, then the hero takes over */
  useEffect(() => {
    if (!showLoader) return;
    document.body.style.overflow = 'hidden';
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setShowLoader(false);
          document.body.style.overflow = '';
          ScrollTrigger.refresh();
        },
      });
      tl.fromTo(
        '.loader__mark',
        { autoAlpha: 0, y: 24, letterSpacing: '0.6em' },
        { autoAlpha: 1, y: 0, letterSpacing: '0.42em', duration: 0.8, ease: 'power3.out' },
      )
        .fromTo(
          loaderBarRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 1.05, ease: 'power2.inOut' },
          0.25,
        )
        .to(loaderRef.current, {
          yPercent: -100,
          duration: 0.9,
          ease: 'power4.inOut',
          delay: 0.12,
        });
    });
    return () => {
      ctx.revert();
      document.body.style.overflow = '';
    };
  }, [showLoader]);

  /* Global scroll animations */
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      /* Scroll progress hairline */
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) =>
          document.documentElement.style.setProperty('--sp', String(self.progress)),
      });

      /* Generic fade-up reveals */
      gsap.set('[data-reveal]', { autoAlpha: 0, y: 36 });
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 88%',
        once: true,
        onEnter: (els) =>
          gsap.to(els, {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            stagger: 0.09,
            ease: 'power3.out',
            overwrite: true,
          }),
      });

      /* Masked word-by-word heading reveals */
      gsap.utils.toArray<HTMLElement>('[data-split]').forEach((heading) => {
        gsap.from(heading.querySelectorAll('.w-word'), {
          yPercent: 120,
          duration: 1.05,
          stagger: 0.045,
          ease: 'power4.out',
          scrollTrigger: { trigger: heading, start: 'top 86%', once: true },
        });
      });

      /* Image frame clip reveals — skipped on small screens:
         animating clip-path repaints every frame and costs scroll smoothness */
      const smallScreen = window.matchMedia('(max-width: 767px)').matches;
      gsap.utils.toArray<HTMLElement>(smallScreen ? [] : '.img-frame').forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.2,
            ease: 'power4.inOut',
            scrollTrigger: { trigger: frame, start: 'top 88%', once: true },
          },
        );
      });

      /* Inner-image parallax (desktop only — keeps mobile scroll on the compositor) */
      gsap.utils.toArray<HTMLElement>(smallScreen ? [] : '[data-px]').forEach((px) => {
        gsap.fromTo(
          px,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: px.closest('.img-frame') ?? px,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });

      /* Animated counters */
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count || 0);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v));
          },
        });
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => undefined);

    return () => {
      ctx.revert();
      window.removeEventListener('load', refresh);
    };
  }, []);

  return (
    <>
      {splitStyles}
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {showLoader && (
        <div className="loader" ref={loaderRef} aria-hidden="true">
          <p className="loader__mark">
            MERID<span>IAN</span>
          </p>
          <span className="loader__bar">
            <i ref={loaderBarRef} />
          </span>
          <p className="loader__note">Building tomorrow. Today.</p>
        </div>
      )}

      <div className="scroll-progress" aria-hidden="true" />

      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Services />
        <Projects />
        <WhyUs />
        <Process />
        <Testimonials />
        <Cta />
      </main>

      <Footer />
    </>
  );
}
