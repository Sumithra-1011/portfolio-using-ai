import { A } from '../data/assets.js';
import { NAV_LINKS, LINKS } from '../data/content.js';
import '../styles/Footer.css';

const Divider = () => <span className="footer__divider" aria-hidden="true"><img src={A.line} alt="" /></span>;

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__left">
          <p className="footer__muted">Quick Links</p>
          <div className="footer__social">
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer"><img src={A.linkedin} alt="" width="24" height="24" />Linkedin</a>
            <Divider />
            <a href={LINKS.behance} target="_blank" rel="noreferrer"><img src={A.behance} alt="" width="24" height="24" />Behance</a>
            <Divider />
            <a href={LINKS.cv} download><img src={A.downloadSm} alt="" width="20" height="20" />Download Cv</a>
          </div>
          <p className="footer__muted footer__copy">@2026 Kowsalya designs . all Rights Reserved.</p>
        </div>
        <div className="footer__right">
          <p className="footer__muted">Menu</p>
          <nav aria-label="Footer">
            {NAV_LINKS.map((l) => <a key={l.id} href={`#${l.id}`}>{l.label}</a>)}
          </nav>
        </div>
      </div>
    </footer>
  );
}
