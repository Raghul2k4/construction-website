import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Magnetic, prefersReducedMotion } from './ui';

const LINKS = [
  { label: 'Home', href: '#home', index: '01' },
  { label: 'About', href: '#about', index: '02' },
  { label: 'Services', href: '#services', index: '03' },
  { label: 'Projects', href: '#projects', index: '04' },
  { label: 'Contact', href: '#contact', index: '05' },
];

export function Logo() {
  return (
    <a href="#home" className="logo" aria-label="Meridian Construction and Design — home">
      <span className="logo__diamond" aria-hidden="true" />
      <span className="logo__text">
        <span className="logo__name">MERIDIAN</span>
        <span className="logo__sub">Construction &amp; Design</span>
      </span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && !prefersReducedMotion()) {
      gsap.fromTo(
        menuRef.current?.querySelectorAll('.mobile-menu__links a') ?? [],
        { y: 34, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.07, ease: 'power3.out', delay: 0.08 },
      );
      gsap.fromTo(
        menuRef.current?.querySelector('.mobile-menu__foot') ?? [],
        { opacity: 0 },
        { opacity: 1, duration: 0.6, delay: 0.45 },
      );
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header className={`nav${scrolled || open ? ' is-scrolled' : ''}`}>
        <div className="wrap nav__inner">
          <Logo />

          <nav className="nav__links" aria-label="Primary">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <Magnetic className="nav__cta-wrap" strength={0.18}>
            <a href="#contact" className="btn btn-gold nav__cta">
              Get a Quote
              <ArrowUpRight aria-hidden="true" />
            </a>
          </Magnetic>

          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu${open ? ' is-open' : ''}`}
        aria-hidden={!open}
      >
        <nav className="mobile-menu__links" aria-label="Mobile">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              <small>{link.index}</small>
              {link.label}
            </a>
          ))}
        </nav>
        <p className="mobile-menu__foot">
          Meridian Construction &amp; Design — Building tomorrow, today.
        </p>
      </div>
    </>
  );
}
