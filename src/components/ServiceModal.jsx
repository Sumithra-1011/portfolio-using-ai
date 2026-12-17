import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import ServiceIcon from './ServiceIcon.jsx';
import '../styles/ServiceModal.css';

const FOCUSABLE = 'a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])';

// Popup with details for one service. Rendered in a portal so the scroll-reveal transforms
// on the Services section can't affect its fixed positioning.
export default function ServiceModal({ service, onClose, onStart }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const opener = document.activeElement;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = `${scrollbar}px`; // stops the page jumping when the scrollbar disappears
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key !== 'Tab') return;
      const items = panelRef.current.querySelectorAll(FOCUSABLE); // keep Tab inside the popup
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      opener?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  const { title, icon, featured, details } = service;

  return createPortal(
    <div className="smodal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`smodal__panel ${featured ? 'smodal__panel--featured' : ''}`} ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="smodal-title">
        <button className="smodal__close" ref={closeRef} onClick={onClose} aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
        </button>

        <div className="smodal__head">
          <span className="svc__icon"><ServiceIcon name={icon} /></span>
          <div>
            <p className="smodal__eyebrow">Service</p>
            <h3 id="smodal-title">{title}</h3>
          </div>
        </div>

        <p className="smodal__intro">{details.intro}</p>

        <h4>What you get</h4>
        <ul className="smodal__list">
          {details.deliverables.map((d) => (
            <li key={d}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a271ff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              {d}
            </li>
          ))}
        </ul>

        <h4>Tools I use</h4>
        <div className="smodal__tools">
          {details.tools.map((t) => <span key={t}>{t}</span>)}
        </div>

        <div className="smodal__actions">
          <button className="btn-grad smodal__cta" onClick={() => onStart(service)}>Start a project →</button>
          <button className="smodal__ghost" onClick={onClose}>Maybe later</button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
