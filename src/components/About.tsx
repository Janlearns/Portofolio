import { profile } from "../data/profile";
import { cvUrl, services } from "../data/extras";
import { Arrow, Squiggle } from "./Icons";

/** "hey there!": the portrait with the name-badge sticker, and the story. */
export function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap about-grid">
        <div className="about-collage reveal">
          <img className="about-photo" src={profile.photo} alt="" width={540} height={760} loading="lazy" />
          <div className="sticker" aria-hidden="true">
            <span className="sticker-top">
              <b>Hello</b> my name is
            </span>
            <span className="sticker-name">{profile.shortName}</span>
          </div>
        </div>

        <div className="about-copy">
          <p className="script reveal">hey there!</p>
          <h2 className="section-title split">let's get to know each other</h2>
          <span className="rule" aria-hidden="true" />
          <p className="about-text reveal">
            I’m passionate about building intelligent systems that <mark className="hl">understand human language.</mark> Right now I’m
            focused on Natural Language Processing and Large Language Models, and I work from {profile.location}.
          </p>
          <p className="about-text reveal">
            I start with the question a dataset can answer, explore it before I model it, and pick the simplest model that solves the
            problem.
          </p>
          <ul className="about-facts reveal">
            <li>{profile.role}</li>
            <li>{profile.status}</li>
          </ul>
          <a href={cvUrl} target="_blank" rel="noopener" className="btn btn--accent reveal">
            Read my CV <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

interface ServicesProps {
  isClickable: (skill: string) => boolean;
  onPickSkill: (skill: string) => void;
}

/** What I do: an editorial list, the main focus first and marked. Tools that match a project filter the work. */
export function Services({ isClickable, onPickSkill }: ServicesProps) {
  return (
    <section className="section services" id="services">
      <div className="wrap services-grid">
        <div className="services-head">
          <p className="label label--box reveal">Services and skills</p>
          <h2 className="section-title split">See what I offer</h2>
          <Squiggle className="services-squiggle" />
          <p className="script script--small reveal">Im focus to&amp; What i do</p>
          <p className="tool-hint reveal">Pick an underlined tool to see the projects that use it.</p>
        </div>
        <ol className="service-list">
          {services.map((s, i) => (
            <li key={s.title} className={`service reveal${i === 0 ? " service--lead" : ""}`}>
              <span className="service-num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{i === 0 ? <mark className="hl">{s.title}</mark> : s.title}</h3>
                <p>{s.text}</p>
                <ul className="label service-tools">
                  {s.tools.map((tool) => (
                    <li key={tool}>
                      {isClickable(tool) ? (
                        <button type="button" onClick={() => onPickSkill(tool)}>
                          {tool}
                        </button>
                      ) : (
                        tool
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
