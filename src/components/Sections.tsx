import type { FormEvent } from "react";
import { profile } from "../data/profile";
import { certificates, cvUrl, education } from "../data/extras";
import { NAV } from "./Header";
import { Arrow, Icon } from "./Icons";
import { Clock } from "./Clock";

export function Education() {
  return (
    <section className="section education" id="education">
      <div className="wrap">
        <p className="label label--box reveal">Learning</p>
        <h2 className="section-title split">Education</h2>
        <div className="edu-list">
          {education.map((edu) => (
            <article key={edu.school + edu.program} className="edu-row reveal">
              <div className="edu-side">
                <p className="label">{edu.type}</p>
                <p className="edu-period">{edu.period}</p>
                {(edu.score || edu.certificate) && (
                  <p className="edu-score">
                    {edu.score && (
                      <>
                        Score <strong>{edu.score}</strong>
                      </>
                    )}
                    {edu.certificate && (
                      <a className="text-link" href={edu.certificate} target="_blank" rel="noopener noreferrer" aria-label={`See the certificate: ${edu.program}`}>
                        See the certificate
                      </a>
                    )}
                  </p>
                )}
              </div>
              <div className="edu-main">
                <h3 className="edu-program">{edu.program}</h3>
                <p className="edu-school">{edu.school}</p>
                {edu.tags.length > 0 && (
                  <p className="edu-tags">
                    <span>{edu.sideLabel}:</span> {edu.tags.join(", ")}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
        {certificates.length > 0 && (
          <div className="certs">
            <h3 className="certs-title reveal">Certificates</h3>
            <ul className="cert-list">
              {certificates.map((c) => (
                <li key={c.title + c.issuer} className="cert reveal">
                  <p className="cert-name">{c.title}</p>
                  <p className="cert-meta">{[c.issuer, c.year].filter(Boolean).join(", ")}</p>
                  {c.link && (
                    <a className="text-link" href={c.link} target="_blank" rel="noopener noreferrer" aria-label={`See the certificate: ${c.title}`}>
                      See the certificate
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

/** "Hey, I'm Rayzan.": the short intro that closes the page, with every link in one place. */
export function Outro({ onCopyEmail }: { onCopyEmail: () => void }) {
  return (
    <section className="section outro" aria-labelledby="outroTitle">
      <div className="wrap outro-grid">
        <div className="outro-stamp reveal" aria-hidden="true">
          <span className="outro-stamp-r">R</span>
          <span className="outro-stamp-note">thanks for reading!</span>
        </div>
        <div className="outro-copy">
          <h2 className="outro-title" id="outroTitle">
            Hey, I’m {profile.shortName}.
          </h2>
          <span className="rule rule--left" aria-hidden="true" />
          <p>
            A Data Scientist and AI Engineer who likes language, careful evaluation and models that people can explain. Based in{" "}
            {profile.location}, <Clock />.
          </p>
        </div>
        <nav className="outro-nav" aria-label="Footer navigation">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="label">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <ul>
            {profile.socials.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener" className="label">
                  <Icon name={s.icon} size={14} /> {s.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap outro-actions">
        <button type="button" className="btn btn--sand" onClick={onCopyEmail}>
          Copy my e-mail
        </button>
        <a href={cvUrl} target="_blank" rel="noopener" className="btn btn--sand">
          Read my CV
        </a>
        <a href={profile.socials[0].url} target="_blank" rel="noopener" className="btn btn--sand">
          Connect on LinkedIn
        </a>
        <a href="#top" className="text-link back-top">
          Back to top
        </a>
      </div>
    </section>
  );
}

const STATUSES = ["I have a project", "I am a recruiter"];

/** Dark closing block: "want to work together?" and a form that needs no server,
    submitting opens the visitor's e-mail app with everything filled in. */
export function Contact({ onNotify }: { onNotify: (text: string) => void }) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const subject = `${get("status")}: ${get("name")} (${get("role")})`;
    const body = [
      `Hi ${profile.shortName},`,
      "",
      get("info"),
      "",
      `Name: ${get("name")}`,
      `Role: ${get("role")}`,
      `E-mail: ${get("email")}`,
      `Status: ${get("status")}`,
    ].join("\n");
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    onNotify("Opening your e-mail app. Press send there to finish.");
  };

  return (
    <section className="contact" id="contact" aria-labelledby="contactTitle">
      <svg className="wave wave--top" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 60V30C260 2 520 0 760 20s440 32 680 4v36z" />
      </svg>
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <p className="label">How can I help?</p>
          <h2 className="script script--big reveal" id="contactTitle">
            want to work together?
          </h2>
          <p className="contact-lead">Tell me about your project, team or opportunity. Every field is required.</p>
          <ul className="contact-links">
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            {profile.socials.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form className="help-form" onSubmit={submit}>
          <div className="field-row">
            <label className="field">
              <span className="field-label">Your full name</span>
              <input name="name" required autoComplete="name" placeholder="Your name" maxLength={120} />
            </label>
            <label className="field">
              <span className="field-label">Your role</span>
              <input name="role" required autoComplete="organization-title" placeholder="Founder, recruiter, lecturer" maxLength={120} />
            </label>
          </div>
          <label className="field">
            <span className="field-label">Your e-mail address</span>
            <input name="email" type="email" required autoComplete="email" placeholder="email@example.com" maxLength={200} />
          </label>
          <fieldset className="field field--radios">
            <legend className="field-label">Why are you writing?</legend>
            {STATUSES.map((s, i) => (
              <label key={s} className="radio">
                <input type="radio" name="status" value={s} required defaultChecked={i === 0} />
                <span>{s}</span>
              </label>
            ))}
          </fieldset>
          <label className="field">
            <span className="field-label">More info</span>
            <textarea name="info" required rows={3} placeholder="The goal, a link, the timeline" maxLength={3000} />
          </label>
          <button type="submit" className="btn btn--accent help-submit">
            Write the e-mail <Arrow />
          </button>
          <p className="help-note">This opens your e-mail app with the message filled in. Nothing is sent until you press send there.</p>
        </form>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-bar">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <a href="#top" className="text-link">
          Back to top <Arrow />
        </a>
      </div>
    </footer>
  );
}
