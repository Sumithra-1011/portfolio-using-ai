import { A } from '../data/assets.js';
import { MARQUEE } from '../data/content.js';
import '../styles/Marquee.css';

export default function Marquee() {
  return (
    <div className="marquee" aria-label="Skills strip">
      <div className="marquee__track">
        {[0, 1].map((g) => (
          <ul className="marquee__group" key={g} aria-hidden={g === 1}>
            {MARQUEE.map((label) => (
              <li key={label}>
                <img src={A.sparklesWhite} alt="" width="24" height="24" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
