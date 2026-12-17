import { A } from '../data/assets.js';
import { LINKS } from '../data/content.js';
import Marquee from './Marquee.jsx';
import '../styles/Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <img className="hero__bg" src={A.heroGradient} alt="" />
      <div className="hero__inner">
        <div className="hero__copy">
          <span className="hero__eyebrow">
            <img src={A.sparklesYellow} alt="" width="24" height="24" />
            Available for Hire
          </span>
          <div className="hero__text">
            <h1>
              Hey, I am kowsalya, a <span className="grad">UI/UX Designer</span>
            </h1>
            <p>I craft meaningful experiences that reflect my journey, growth, and passion for design.</p>
          </div>
          <div className="hero__actions">
            <a href="#projects" className="btn-grad hero__work">View My Work →</a>
            <div className="hero__socials">
              <a className="hero__circle" href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <img src={A.linkedin} alt="" width="24" height="24" />
              </a>
              <a className="hero__circle" href={LINKS.behance} target="_blank" rel="noreferrer" aria-label="Behance">
                <img src={A.behance} alt="" width="24" height="24" />
              </a>
            </div>
            <a href={LINKS.cv} download className="hero__cv">
              <span className="hero__circle hero__circle--cv">
                <img src={A.download} alt="" width="24" height="24" />
              </span>
              Download Cv
            </a>
          </div>
        </div>

        <div className="hero__visual">
          {/* Layer order matches Figma (bottom → top): top fade, left fade, glow, portrait, card, lower fade */}
          <div className="hero__fade hero__fade--top" />
          <div className="hero__fade hero__fade--left" />
          <img className="hero__glow" src={A.portraitGlow} alt="" />
          <div className="hero__portrait">
            <img src={A.portrait} alt="Kowsalya R, UI/UX designer" />
          </div>
          <div className="hero__card">
            <span>1.5</span>
            <p>year of experience</p>
          </div>
          <div className="hero__fade hero__fade--bottom" />
        </div>
      </div>
      <div className="hero__marquee"><Marquee /></div>
    </section>
  );
}
