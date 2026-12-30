import { useRef, useState } from 'react';
import {
  ArrowRight,
  Building2,
  ClipboardList,
  Compass,
  Hammer,
  Home,
  Sofa,
  type LucideIcon,
} from 'lucide-react';
import { responsiveImage, SERVICES } from '../data';
import { SplitWords } from './ui';

const ICONS: Record<string, LucideIcon> = {
  home: Home,
  building: Building2,
  compass: Compass,
  sofa: Sofa,
  hammer: Hammer,
  clipboard: ClipboardList,
};

export default function Services() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  const onScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('.service-card');
    if (!card) return;
    const step = card.offsetWidth + 14;
    const idx = Math.min(
      SERVICES.length - 1,
      Math.max(0, Math.round(el.scrollLeft / step)),
    );
    setActiveCard(idx);
  };

  return (
    <section className="section services" id="services">
      <div className="wrap">
        <div className="services__head">
          <div className="sec-head">
            <p className="eyebrow" data-reveal>
              Our Expertise
            </p>
            <h2 className="display" data-split>
              <SplitWords text="Everything your project needs," />{' '}
              <em>
                <SplitWords text="under one roof." />
              </em>
            </h2>
          </div>
          <p data-reveal style={{ maxWidth: 380, color: 'var(--muted)' }}>
            One accountable team from sketch to saturation — architecture, construction and
            interiors, seamlessly integrated.
          </p>
        </div>

        <div className="services__grid" ref={scrollerRef} onScroll={onScroll}>
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon] ?? Home;
            return (
              <article className="service-card" key={service.title} data-reveal>
                <div className="img-frame service-card__media">
                  <img
                    {...responsiveImage(service.image)}
                    sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    aria-hidden="true"
                  />
                </div>
                <div className="service-card__body">
                  <div className="service-card__top">
                    <span className="service-card__num">
                      ({String(i + 1).padStart(2, '0')})
                    </span>
                    <span className="service-card__icon">
                      <Icon aria-hidden="true" />
                    </span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a className="service-card__link" href="#contact" aria-label={`Discuss ${service.title} with Meridian`}>
                    Discuss a project
                    <ArrowRight aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="services__dots" aria-hidden="true">
          {SERVICES.map((s, i) => (
            <span key={s.title} className={i === activeCard ? 'is-active' : ''} />
          ))}
        </div>
      </div>
    </section>
  );
}
