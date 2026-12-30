import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { HERO_POSTER, HERO_VIDEO } from '../data';
import HeroMobile from './HeroMobile';
import { Magnetic, prefersReducedMotion, useIsMobile } from './ui';

gsap.registerPlugin(ScrollTrigger);

/* Desktop hero: the film is a preloaded 96-frame WebP sequence painted to a
   <canvas> (drawImage — no decoder, no seeks, stays at display refresh rate).
   The MP4 is only a failover when frames cannot be loaded. */
const FRAME_COUNT = 96;
const FRAMES_PER_SECOND = 24;
const frameUrl = (i: number) =>
  `/frames-desktop/frame-${String(i + 1).padStart(3, '0')}.webp`;

/**
 * Phones get the dedicated HeroMobile (no video rendering at all);
 * larger screens get the pinned, scroll-scrubbed film hero.
 */
export default function Hero() {
  const mobile = useIsMobile();
  return mobile ? <HeroMobile key="mobile" /> : <HeroDesktop key="desktop" />;
}

function HeroDesktop() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const endcapRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const loadingLabelRef = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);
  const [canvasActive, setCanvasActive] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const intro = introRef.current;
    const endcap = endcapRef.current;
    const shade = shadeRef.current;
    if (!section || !video || !canvas || !intro || !endcap) return;

    let cancelled = false;
    const cleanups: Array<() => void> = [];
    const ctx2d = canvas.getContext('2d', { alpha: false });

    /* — shared render state — */
    let mode: 'canvas' | 'video' = ctx2d ? 'canvas' : 'video';
    let frames: Array<HTMLImageElement | undefined> = [];
    let lastDrawnImg: HTMLImageElement | undefined;
    let currentProgress = 0;
    let lastSeekTime = -1;
    let canvasShown = false;

    const sizeCanvas = (): boolean => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (w === 0 || h === 0) return false;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      return true;
    };

    const drawCover = (img: HTMLImageElement): boolean => {
      if (!ctx2d || !img.naturalWidth || !sizeCanvas()) return false;
      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      /* same framing as the old video: object-fit cover, position center 42% */
      ctx2d.drawImage(img, (cw - dw) / 2, (ch - dh) * 0.42, dw, dh);
      return true;
    };

    const paint = (img: HTMLImageElement) => {
      if (!drawCover(img)) return;
      lastDrawnImg = img;
      if (!canvasShown) {
        canvasShown = true;
        setCanvasActive(true);
      }
    };

    /** Already-loaded frame closest to idx, else whatever is on screen. */
    const pickFrame = (idx: number): HTMLImageElement | undefined => {
      const direct = frames[idx];
      if (direct?.complete && direct.naturalWidth) return direct;
      for (let d = 1; d < FRAME_COUNT; d++) {
        const a = frames[idx - d];
        if (a?.complete && a.naturalWidth) return a;
        const b = frames[idx + d];
        if (b?.complete && b.naturalWidth) return b;
      }
      return lastDrawnImg;
    };

    const renderAt = (p: number) => {
      currentProgress = p;
      if (mode === 'canvas') {
        const idx = Math.min(
          FRAME_COUNT - 1,
          Math.max(0, Math.round(p * (FRAME_COUNT - 1))),
        );
        const img = pickFrame(idx);
        if (!img || img === lastDrawnImg) return;
        paint(img);
        return;
      }
      /* Failover path: quantized video seeks, at most one per source frame */
      if (!video.duration || !Number.isFinite(video.duration)) return;
      if (video.seeking || video.readyState < 2) return;
      const frameTime =
        Math.round(p * video.duration * 0.985 * FRAMES_PER_SECOND) /
        FRAMES_PER_SECOND;
      if (frameTime === lastSeekTime) return;
      lastSeekTime = frameTime;
      try {
        video.currentTime = frameTime;
      } catch {
        /* seeking is best-effort; poster covers gaps */
      }
    };

    const failOverToVideo = () => {
      if (mode === 'video' && video.getAttribute('src')) return;
      mode = 'video';
      if (canvasShown) {
        canvasShown = false;
        setCanvasActive(false);
      }
      video.preload = 'auto';
      video.muted = true;
      video.src = HERO_VIDEO;
      video.load();
      lastSeekTime = -1;
      const onMeta = () => {
        try {
          if (video.currentTime === 0) video.currentTime = 0.01;
        } catch {
          /* ignore */
        }
        ScrollTrigger.refresh();
      };
      const onCanPlay = () => setReady(true);
      video.addEventListener('loadedmetadata', onMeta);
      video.addEventListener('canplay', onCanPlay, { once: true });
      const fallback = window.setTimeout(() => setReady(true), 3500);
      cleanups.push(() => {
        video.removeEventListener('loadedmetadata', onMeta);
        video.removeEventListener('canplay', onCanPlay);
        window.clearTimeout(fallback);
      });
      renderAt(currentProgress);
    };

    /* — reduced motion: skip the scrub, show the finished home and endcap — */
    if (prefersReducedMotion()) {
      gsap.set(intro, { autoAlpha: 0 });
      gsap.set(endcap, { autoAlpha: 1, y: 0 });
      if (fillRef.current) fillRef.current.style.transform = 'scaleX(1)';
      if (pctRef.current) pctRef.current.textContent = '100%';

      if (mode === 'canvas') {
        const last = new Image();
        last.onload = () => {
          if (cancelled) return;
          paint(last);
          setReady(true);
        };
        last.onerror = () => {
          if (cancelled) return;
          video.preload = 'auto';
          video.src = HERO_VIDEO;
          video.load();
          const setEnd = () => {
            if (video.duration && Number.isFinite(video.duration)) {
              try {
                video.currentTime = Math.max(0, video.duration - 0.05);
              } catch {
                /* poster frame remains */
              }
            }
          };
          video.addEventListener('loadedmetadata', setEnd, { once: true });
          cleanups.push(() =>
            video.removeEventListener('loadedmetadata', setEnd),
          );
          setReady(true);
        };
        last.src = frameUrl(FRAME_COUNT - 1);
        cleanups.push(() => {
          last.onload = null;
          last.onerror = null;
        });
      }
      const t = window.setTimeout(() => setReady(true), 2500);
      cleanups.push(() => window.clearTimeout(t));
      return () => {
        cancelled = true;
        cleanups.forEach((fn) => fn());
      };
    }

    const ctx = gsap.context(() => {
      /* — Entrance choreography (starts as the loader curtain lifts) — */
      const lines = section.querySelectorAll('.hero__title .line > span');
      gsap.set(lines, { yPercent: 118 });
      gsap.set(['.hero__eyebrow', '.hero__sub'], { autoAlpha: 0, y: 26 });
      gsap.set('.hero__ctas .btn', { autoAlpha: 0, y: 22 });
      gsap.set('.hero__meta, .hero__bar', { autoAlpha: 0 });

      gsap
        .timeline({ delay: 1.5, defaults: { ease: 'power4.out' } })
        .to(lines, { yPercent: 0, duration: 1.25, stagger: 0.14 }, 0)
        .to('.hero__eyebrow', { autoAlpha: 1, y: 0, duration: 0.9 }, 0.25)
        .to('.hero__sub', { autoAlpha: 1, y: 0, duration: 0.9 }, 0.55)
        .to('.hero__ctas .btn', { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12 }, 0.7)
        .to('.hero__meta, .hero__bar', { autoAlpha: 1, duration: 1 }, 0.9);

      /* — Scroll-driven construction — */
      const proxy = { p: 0 };

      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=300%',
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              renderAt(self.progress);
              if (fillRef.current) {
                fillRef.current.style.transform = `scaleX(${self.progress})`;
              }
              if (pctRef.current) {
                pctRef.current.textContent = `${Math.round(self.progress * 100)}%`;
              }
            },
            onRefresh: (self) => {
              renderAt(self.progress);
              /* canvas clears when its backing size changes — repaint */
              if (lastDrawnImg) drawCover(lastDrawnImg);
            },
          },
        })
        .to(proxy, { p: 1, duration: 1 }, 0)
        .to(intro, { autoAlpha: 0, y: -70, duration: 0.26, ease: 'power2.in' }, 0.06)
        .to(shade ?? {}, { opacity: 0.5, duration: 0.3 }, 0)
        .fromTo(
          endcap,
          { autoAlpha: 0, y: 46 },
          { autoAlpha: 1, y: 0, duration: 0.18, ease: 'power2.out' },
          0.8,
        );
    }, section);

    const onSeeked = () => {
      if (mode === 'video') renderAt(currentProgress);
    };
    video.addEventListener('seeked', onSeeked);
    cleanups.push(() => video.removeEventListener('seeked', onSeeked));

    if (mode === 'canvas') {
      frames = new Array<HTMLImageElement | undefined>(FRAME_COUNT);
      let next = 0;
      let done = 0;
      let failed = 0;
      let settled = false;
      const CONCURRENCY = 8;

      const settle = () => {
        if (settled) return;
        settled = true;
        if (failed > FRAME_COUNT / 4) {
          failOverToVideo();
        } else {
          setReady(true);
        }
      };

      const worker = async () => {
        while (!cancelled && !settled) {
          const i = next++;
          if (i >= FRAME_COUNT) return;
          const img = new Image();
          const ok = await new Promise<boolean>((resolve) => {
            img.onload = () => resolve(true);
            img.onerror = () => resolve(false);
            img.src = frameUrl(i);
          });
          img.onload = null;
          img.onerror = null;
          if (cancelled) return;
          if (ok) {
            frames[i] = img;
            done++;
          } else {
            failed++;
          }
          if (loadingLabelRef.current) {
            const pct = Math.round(((done + failed) / FRAME_COUNT) * 100);
            loadingLabelRef.current.textContent = `Preparing the build… ${pct}%`;
          }
          if (ok) renderAt(currentProgress);
          if (done + failed >= FRAME_COUNT) {
            settle();
            return;
          }
        }
      };

      for (let w = 0; w < CONCURRENCY; w++) void worker();

      /* Never trap the page behind the progress overlay: frames keep
         streaming in and pickFrame fills gaps with loaded neighbours. */
      const revealTimer = window.setTimeout(() => setReady(true), 7000);
      cleanups.push(() => window.clearTimeout(revealTimer));
      cleanups.push(() => {
        frames.forEach((f) => {
          if (f) {
            f.onload = null;
            f.onerror = null;
          }
        });
      });
    } else {
      failOverToVideo();
    }

    return () => {
      cancelled = true;
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <section className="hero" id="home" ref={sectionRef} aria-label="Meridian — building a luxury home, brick by brick">
      <div className="hero__media">
        <video
          ref={videoRef}
          className="hero__video"
          poster={HERO_POSTER}
          muted
          playsInline
          preload="none"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
        />
      </div>

      <canvas
        ref={canvasRef}
        className={`hero__canvas${canvasActive ? ' is-active' : ''}`}
        aria-hidden="true"
      />

      <div className="hero__shade" ref={shadeRef} aria-hidden="true" />

      <div className={`hero__loading${ready ? ' is-ready' : ''}`} aria-hidden="true">
        <span ref={loadingLabelRef}>Preparing the build… 0%</span>
      </div>

      <div className="hero__content wrap" ref={introRef}>
        <p className="eyebrow hero__eyebrow">Building Tomorrow. Today.</p>
        <h1 className="display hero__title">
          <span className="line">
            <span>We Build Dreams.</span>
          </span>
          <span className="line">
            <span>
              <em>Brick by Brick.</em>
            </span>
          </span>
        </h1>
        <p className="hero__sub">
          Crafting exceptional spaces through innovation, precision, and timeless architecture.
        </p>
        <div className="hero__ctas">
          <Magnetic>
            <a href="#projects" className="btn btn-gold">
              Explore Our Projects
              <ArrowRight aria-hidden="true" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#contact" className="btn btn-line">
              Start Your Project
            </a>
          </Magnetic>
        </div>
      </div>

      <div className="hero__endcap wrap" ref={endcapRef} aria-hidden="true">
        <p className="eyebrow">The Completed Home</p>
        <h2 className="display">
          From first brick <em>to final key.</em>
        </h2>
      </div>

      <p className="hero__meta" aria-hidden="true">
        Scroll — watch it rise
      </p>

      <div className="hero__bar" aria-hidden="true">
        <div className="wrap hero__bar-inner">
          <span className="hero__progress-label">Construction Progress</span>
          <span className="hero__track">
            <i ref={fillRef} />
          </span>
          <span className="hero__pct" ref={pctRef}>
            0%
          </span>
          <a href="#about" className="scroll-cue" aria-label="Scroll down to learn more about Meridian">
            Scroll
            <span className="scroll-cue__line">
              <i />
            </span>
            <ArrowDown size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
