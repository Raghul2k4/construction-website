import { useEffect, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, Mail, MapPin, Phone } from 'lucide-react';
import { CTA_IMAGE, SERVICES } from '../data';
import { SplitWords, prefersReducedMotion } from './ui';

gsap.registerPlugin(ScrollTrigger);

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const INITIAL: FormState = { name: '', email: '', phone: '', service: '', message: '' };

export default function Cta() {
  const rootRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta__bg img',
        { yPercent: -7 },
        {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (!form.service) next.service = 'Please choose a service.';
    setErrors(next);
    if (Object.keys(next).length === 0) setSubmitted(true);
  };

  const fieldClass = (key: keyof FormState) => `field${errors[key] ? ' is-error' : ''}`;

  return (
    <section className="section cta on-dark" id="contact" ref={rootRef}>
      <div className="cta__bg" aria-hidden="true">
        <img src={CTA_IMAGE} alt="" />
      </div>
      <div className="cta__shade" aria-hidden="true" />

      <div className="wrap cta__grid">
        <div>
          <p className="eyebrow" data-reveal>
            Start Your Project
          </p>
          <h2 className="display" data-split>
            <SplitWords text="Let’s Build Something" />{' '}
            <em>
              <SplitWords text="Extraordinary." />
            </em>
          </h2>
          <p className="cta__intro" data-reveal>
            Tell us about your plot, your plans or simply your idea. We will respond within
            one business day with honest next steps — and a conversation, not a sales pitch.
          </p>

          <ul className="cta__contact-lines" data-reveal>
            <li>
              <Phone aria-hidden="true" />
              <a href="tel:+15550142200">+1 (555) 014-2200</a>
            </li>
            <li>
              <Mail aria-hidden="true" />
              <a href="mailto:hello@meridianconstruction.example">
                hello@meridianconstruction.example
              </a>
            </li>
            <li>
              <MapPin aria-hidden="true" />
              Meridian Ave, Downtown Austin, Texas
            </li>
          </ul>
        </div>

        <div className="quote-form" data-reveal>
          {submitted ? (
            <div className="form-success" role="status">
              <span className="form-success__icon">
                <Check aria-hidden="true" />
              </span>
              <h3>Thank you, {form.name.split(' ')[0]}.</h3>
              <p>
                Your project enquiry is with our team. Expect a reply at{' '}
                <strong>{form.email}</strong> within one business day.
              </p>
              <button
                type="button"
                className="btn btn-dark"
                style={{ marginTop: 26, width: 'auto' }}
                onClick={() => {
                  setForm(INITIAL);
                  setSubmitted(false);
                }}
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <h3>Request a consultation</h3>
              <p className="quote-form__sub">
                Free, no-obligation — typically answered the same business day.
              </p>

              <div className="form-row">
                <div className={fieldClass('name')}>
                  <label htmlFor="q-name">Full name *</label>
                  <input
                    id="q-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Jane Cooper"
                    value={form.name}
                    onChange={set('name')}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'q-name-error' : undefined}
                  />
                  <p className="field__error" id="q-name-error">
                    {errors.name}
                  </p>
                </div>
                <div className={fieldClass('email')}>
                  <label htmlFor="q-email">Email *</label>
                  <input
                    id="q-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="jane@example.com"
                    value={form.email}
                    onChange={set('email')}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'q-email-error' : undefined}
                  />
                  <p className="field__error" id="q-email-error">
                    {errors.email}
                  </p>
                </div>
              </div>

              <div className={fieldClass('phone')}>
                <label htmlFor="q-phone">Phone (optional)</label>
                <input
                  id="q-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+1 (555) 000-0000"
                  value={form.phone}
                  onChange={set('phone')}
                />
              </div>

              <div className={fieldClass('service')}>
                <label htmlFor="q-service">Service required *</label>
                <select
                  id="q-service"
                  name="service"
                  value={form.service}
                  onChange={set('service')}
                  aria-invalid={!!errors.service}
                  aria-describedby={errors.service ? 'q-service-error' : undefined}
                >
                  <option value="">Select a service…</option>
                  {SERVICES.map((s) => (
                    <option key={s.title} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Not sure yet">Not sure yet — advise me</option>
                </select>
                <p className="field__error" id="q-service-error">
                  {errors.service}
                </p>
              </div>

              <div className={fieldClass('message')}>
                <label htmlFor="q-message">Tell us about your project</label>
                <textarea
                  id="q-message"
                  name="message"
                  placeholder="Location, plot size, ideas, timeline…"
                  value={form.message}
                  onChange={set('message')}
                />
              </div>

              <button type="submit" className="btn btn-gold">
                Discuss Your Project
                <ArrowRight aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
