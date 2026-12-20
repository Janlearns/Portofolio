import { principles, profile, skillRows } from "../data/profile";
import { Roll } from "./Icons";
import { MotionToggle, type MotionToggleProps } from "./MotionToggle";

interface Props {
  isClickable: (skill: string) => boolean;
  onPickSkill: (skill: string) => void;
  onCopyEmail: () => void;
  motion: MotionToggleProps;
}

export function About({ isClickable, onPickSkill, onCopyEmail, motion }: Props) {
  return (
    <section className="section about" id="about">
      <div className="wrap about-grid">
        <h2 className="section-title">Curious by default, careful with data.</h2>
        <div className="about-body reveal">
          <p className="about-text">
            I’m passionate about building intelligent systems that understand human language. Right now I’m focused on Natural
            Language Processing and Large Language Models, and I work from Bandung, Indonesia.
          </p>
          <div className="about-actions">
            <a href={profile.cv} target="_blank" rel="noopener" className="btn btn--dark">
              <Roll>Read my CV</Roll>
            </a>
            <button type="button" className="btn" onClick={onCopyEmail}>
              <Roll>Copy my e-mail</Roll>
            </button>
          </div>
        </div>
      </div>

      <div className="wrap principles">
        <h3 className="sub-title reveal">How I work</h3>
        <ul className="principle-list">
          {principles.map((p) => (
            <li key={p.title} className="principle reveal">
              <h4>{p.title}</h4>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="skills">
        <div className="wrap skills-head">
          <div>
            <h3 className="sub-title">Tools and skills</h3>
            <p className="skills-hint">Pick a highlighted one to see the projects that use it.</p>
          </div>
          <MotionToggle {...motion} />
        </div>
        {skillRows.map((row, r) => (
          <div key={r} className={`marquee-row marquee-row--${r % 2 ? "right" : "left"}`}>
            <ul className="marquee-track">
              {[...row, ...row].map((skill, i) => {
                // The second half only makes the loop seamless; assistive tech reads the first.
                const copy = i >= row.length;
                return (
                  <li key={i} className="skill-tag" aria-hidden={copy || undefined}>
                    {isClickable(skill) ? (
                      <button type="button" tabIndex={copy ? -1 : undefined} onClick={() => onPickSkill(skill)}>
                        {skill}
                      </button>
                    ) : (
                      <span>{skill}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
