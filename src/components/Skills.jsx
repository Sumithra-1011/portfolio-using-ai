import { A } from '../data/assets.js';
import { SKILLS } from '../data/content.js';
import Reveal from './Reveal.jsx';
import '../styles/Skills.css';

function Tile({ skill }) {
  return (
    <li className="skill">
      <span className="skill__tile">
        {skill.glow ? (
          <span className="skill__stack">
            <img src={A.skillGlow} alt="" />
            <img className="skill__canva" src={A.skillCanva} alt="" />
          </span>
        ) : (
          <img src={A[skill.icon]} alt="" width="156" height="136" />
        )}
      </span>
      <span className="skill__label">{skill.label}</span>
    </li>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <Reveal className="skills__head">
        <h2 className="section-title">My Skills</h2>
        <p>The tools, skills, and creative methods I use to design intuitive, engaging, and user-friendly digital experiences.</p>
      </Reveal>
      <div className="skills__marquee">
        <div className="skills__track">
          {[0, 1].map((g) => (
            <ul className="skills__group" key={g} aria-hidden={g === 1}>
              {SKILLS.map((s) => <Tile key={s.label} skill={s} />)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
