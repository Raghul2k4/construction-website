import { Check } from 'lucide-react';
import { ABOUT_IMAGE, responsiveImage } from '../data';
import { SplitWords } from './ui';

const POINTS = [
  'In-house architects, engineers and craftsmen',
  'Transparent, itemised pricing — no hidden extras',
  'Dedicated project manager on every build',
  '10-year structural warranty on every home',
];

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap about__grid">
        <div className="about__media" data-reveal>
          <div className="img-frame img-frame--tall">
            <div className="px" data-px>
              <img
                {...responsiveImage(ABOUT_IMAGE)}
                sizes="(max-width: 900px) 100vw, 50vw"
                alt="Warm, light-filled living space inside a Meridian-built home"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <div className="about__badge" data-reveal>
            <strong>15+</strong>
            <span>Years of building exceptional spaces</span>
          </div>
        </div>

        <div className="about__copy">
          <p className="eyebrow" data-reveal>
            Who We Are
          </p>
          <h2 className="display sec-head" data-split style={{ fontSize: 'clamp(2.4rem, 4.6vw, 4rem)', marginTop: 22 }}>
            <SplitWords text="More Than Construction." />{' '}
            <em>
              <SplitWords text="We Create Legacies." />
            </em>
          </h2>
          <p data-reveal>
            Meridian is a construction and design studio for people who expect more from the
            places they live and work. We bring architects, engineers and master craftsmen
            under one roof — so the vision drawn on paper is the building you walk into.
          </p>
          <p data-reveal>
            From the first brick marked out on an empty plot to the final key handover, every
            stage is managed with precision, communicated with honesty and finished with an
            obsession for detail.
          </p>

          <ul className="about__points">
            {POINTS.map((point) => (
              <li key={point} data-reveal>
                <Check aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>

          <div className="about__sign" data-reveal>
            <span className="about__sign-mark">A. Meridian</span>
            <span className="about__sign-role">
              Adrian Meridian
              <br />
              Founder &amp; Principal
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
