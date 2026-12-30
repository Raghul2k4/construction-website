import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import { PROJECTS, responsiveImage, type ProjectCategory } from '../data';
import { SplitWords, prefersReducedMotion } from './ui';

gsap.registerPlugin(ScrollTrigger);

const FILTERS: { key: ProjectCategory | 'all'; label: string }[] = [
  { key: 'all', label: 'All Work' },
  { key: 'villas', label: 'Luxury Villas' },
  { key: 'residences', label: 'Modern Residences' },
  { key: 'commercial', label: 'Commercial Buildings' },
  { key: 'contemporary', label: 'Contemporary Homes' },
];

export default function Projects() {
  const [filter, setFilter] = useState<ProjectCategory | 'all'>('all');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const filtered = useMemo(
    () => (filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter],
  );

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (prefersReducedMotion() || !gridRef.current) return;
    gsap.fromTo(
      gridRef.current.children,
      { autoAlpha: 0, y: 34 },
      { autoAlpha: 1, y: 0, duration: 0.75, stagger: 0.08, ease: 'power3.out', clearProps: 'transform' },
    );
    /* Filtering reflows the grid — recalculate trigger positions */
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [filter]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') setLightbox((v) => (v === null ? v : (v + 1) % filtered.length));
      if (e.key === 'ArrowLeft')
        setLightbox((v) => (v === null ? v : (v - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox, filtered.length]);

  const current = lightbox !== null ? filtered[lightbox] : null;

  return (
    <section className="section" id="projects">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow" data-reveal>
            Featured Projects
          </p>
          <h2 className="display" data-split>
            <SplitWords text="Recent work," />{' '}
            <em>
              <SplitWords text="built to last." />
            </em>
          </h2>
          <p data-reveal>
            A selection of homes and workplaces we have designed and built — each one a
            collaboration between ambitious clients and obsessive craftsmen.
          </p>
        </div>

        <div className="projects__controls" role="group" aria-label="Filter projects by type" data-reveal>
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              className={`filter-btn${filter === f.key ? ' is-active' : ''}`}
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="projects__grid" ref={gridRef}>
          {filtered.map((project, i) => (
            <article className="project-card" key={project.name} data-reveal>
              <button
                type="button"
                className="img-frame project-card__media"
                onClick={() => setLightbox(i)}
                aria-label={`View ${project.name} — ${project.categoryLabel} in ${project.location}`}
              >
                <div className="px" data-px>
                  <img
                    {...responsiveImage(project.image)}
                    sizes="(max-width: 900px) 100vw, 50vw"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    aria-hidden="true"
                  />
                </div>
                <span className="project-card__view">View Project</span>
              </button>
              <div className="project-card__meta">
                <div>
                  <p className="project-card__cat">
                    {project.categoryLabel} — {project.year}
                  </p>
                  <h3>{project.name}</h3>
                </div>
                <p className="project-card__loc">
                  <MapPin aria-hidden="true" />
                  {project.location}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {current && (
        <div
          className={`lightbox${lightbox !== null ? ' is-open' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label={`${current.name} project image`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightbox(null);
          }}
        >
          <button
            type="button"
            className="lightbox__close"
            onClick={() => setLightbox(null)}
            aria-label="Close project view"
          >
            <X aria-hidden="true" />
          </button>
          <button
            type="button"
            className="lightbox__close"
            style={{ right: 'auto', left: 22 }}
            aria-label="Previous project"
            onClick={() => setLightbox(((lightbox ?? 0) - 1 + filtered.length) % filtered.length)}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="lightbox__close"
            style={{ top: 'auto', bottom: 96, right: 22 }}
            aria-label="Next project"
            onClick={() => setLightbox(((lightbox ?? 0) + 1) % filtered.length)}
          >
            <ChevronRight aria-hidden="true" />
          </button>
          <img className="lightbox__img" src={current.image} alt={`${current.name}, ${current.location}`} />
          <div className="lightbox__caption">
            <span>
              {current.categoryLabel} · {current.year}
            </span>
            <strong>{current.name}</strong>
            <span style={{ letterSpacing: '0.14em', textTransform: 'none', fontSize: 13 }}>
              {current.location}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
