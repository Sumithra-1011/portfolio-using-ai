import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/content.js';
import useActiveSection from '../hooks/useActiveSection.js';
import '../styles/Navbar.css';

const ids = NAV_LINKS.map((l) => l.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav ${scrolled || open ? 'nav--solid' : ''}`}>
      <div className="nav__inner">
        <a href="#home" className="nav__brand" onClick={close}>
          <span className="nav__logo">K</span>
          <span className="nav__name">Kowsalya R</span>
        </a>
        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'is-active' : ''} onClick={close}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="nav__cta nav__cta--mobile btn-grad" onClick={close}>Hire me!</a>
        </nav>
        <a href="#contact" className="nav__cta btn-grad">Hire me!</a>
        <button
          className={`nav__burger ${open ? 'is-open' : ''}`}
          aria-label="Toggle menu" aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
