import { ArrowUp, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { SERVICES } from '../data';
import { Logo } from './Navbar';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Our Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

const SOCIALS = [
  { label: 'Meridian on Instagram', href: 'https://www.instagram.com', Icon: Instagram },
  { label: 'Meridian on LinkedIn', href: 'https://www.linkedin.com', Icon: Linkedin },
  { label: 'Meridian on Facebook', href: 'https://www.facebook.com', Icon: Facebook },
  { label: 'Meridian on YouTube', href: 'https://www.youtube.com', Icon: Youtube },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo />
            <p>
              Premium construction, architecture and interiors — crafting exceptional spaces
              through innovation, precision and timeless design since 2010.
            </p>
            <div className="footer__socials">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <h4>Navigate</h4>
            <ul className="footer__links">
              {NAV.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h4>Services</h4>
            <ul className="footer__links">
              {SERVICES.map((s) => (
                <li key={s.title}>
                  <a href="#services">{s.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul className="footer__contact">
              <li>
                <MapPin aria-hidden="true" />
                <span>
                  Meridian Ave, Downtown
                  <br />
                  Austin, Texas
                </span>
              </li>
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
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Meridian Construction &amp; Design. All rights reserved.</p>
          <p className="footer__credits">
            Photography via Unsplash. Hero film rendered in-studio for Meridian.
          </p>
          <a className="to-top" href="#home">
            Back to top
            <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
