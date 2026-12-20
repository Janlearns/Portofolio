import { profile, services, skillRows } from "../data/profile";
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
          <h2 className="section-title split">I’m {profile.name}</h2>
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
          <a href={profile.cv} target="_blank" rel="noopener" className="btn btn--accent reveal">
            Read my CV <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

const TOOL_STYLES = ["t-serif", "t-caps", "t-italic", "t-bold"];

/** Wavy band in place of a press bar: the tools, each one filters the work below. */
export function ToolsBand({ isClickable, onPickSkill }: { isClickable: (skill: string) => boolean; onPickSkill: (s: string) => void }) {
  const tools = [...new Set(skillRows.flat())];
  return (
    <section className="band" aria-labelledby="toolsTitle">
      <svg className="wave wave--top" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 60V28C240 4 480 0 720 18s480 30 720 2v40z" />
      </svg>
      <div className="wrap band-inner">
        <h2 className="label band-title" id="toolsTitle">
          Tools I work with
        </h2>
        <ul className="tool-cloud">
          {tools.map((tool, i) => (
            <li key={tool} className={TOOL_STYLES[i % TOOL_STYLES.length]}>
              {isClickable(tool) ? (
                <button type="button" onClick={() => onPickSkill(tool)} title="Show the projects that use it">
                  {tool}
                </button>
              ) : (
                <span>{tool}</span>
              )}
            </li>
          ))}
        </ul>
        <p className="band-hint">Underlined tools filter the projects below.</p>
      </div>
      <svg className="wave wave--bottom" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0v30c260 26 520 30 760 10S1220 0 1440 26V0z" />
      </svg>
    </section>
  );
}

/** What I do: an editorial list, the main focus first and marked. */
export function Services() {
  return (
    <section className="section services" id="services">
      <div className="wrap services-grid">
        <div className="services-head">
          <p className="label label--box reveal">Services and skills</p>
          <h2 className="section-title split">What I do best</h2>
          <Squiggle className="services-squiggle" />
          <p className="script script--small reveal">main focus: NLP &amp; LLMs</p>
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
                <p className="label service-tools">{s.tools.join("  ·  ")}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
