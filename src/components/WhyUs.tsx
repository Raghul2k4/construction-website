import { BadgeCheck, Handshake, Landmark, ShieldCheck } from 'lucide-react';
import { STATS } from '../data';
import { SplitWords } from './ui';

const POINTS = [
  { icon: Landmark, text: 'Licensed, bonded and fully insured on every project' },
  { icon: ShieldCheck, text: '10-year structural warranty, in writing, from day one' },
  { icon: BadgeCheck, text: 'Master craftsmen vetted over fifteen years of builds' },
  { icon: Handshake, text: 'Fixed, transparent pricing — agreed before we break ground' },
];

export default function WhyUs() {
  return (
    <section className="section why on-dark" id="why">
      <span className="why__ghost" aria-hidden="true">
        Legacy
      </span>
      <div className="wrap why__grid">
        <div className="why__copy">
          <p className="eyebrow" data-reveal>
            Why Choose Us
          </p>
          <h2 className="display" data-split style={{ fontSize: 'clamp(2.4rem, 4.6vw, 4rem)', marginTop: 22 }}>
            <SplitWords text="Built on trust," />{' '}
            <em>
              <SplitWords text="measured in decades." />
            </em>
          </h2>
          <p data-reveal>
            A building is the largest promise most of us ever make. We have spent fifteen
            years earning the right to make it — one foundation, one family and one finish at
            a time.
          </p>
          <ul className="why__list">
            {POINTS.map((point) => (
              <li key={point.text} data-reveal>
                <point.icon aria-hidden="true" />
                {point.text}
              </li>
            ))}
          </ul>
        </div>

        <div className="stats" aria-label="Meridian in numbers">
          {STATS.map((stat) => (
            <div className="stat" key={stat.label} data-reveal>
              <p className="stat__num">
                <span data-count={stat.value}>0</span>
                <span className="suffix" aria-hidden="true">
                  {stat.suffix}
                </span>
              </p>
              <p className="stat__label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
