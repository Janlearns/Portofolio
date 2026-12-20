import type { FormEvent } from "react";
import { education, profile } from "../data/profile";

/** Experience-style list: big titles, period on the right; rows sharpen out of a blur on scroll. */
export function Education() {
  return (
    <section className="section education" id="education">
      <div className="wrap">
        <h2 className="section-title">Education</h2>
        <div className="edu-list">
          {education.map((edu) => (
            <article key={edu.school} className="edu-row blur-in">
              <div className="edu-side">
                <p className="edu-type">{edu.type}</p>
                <p className="edu-period">{edu.period}</p>
                {"score" in edu && (
                  <p className="edu-score">
                    Score <strong>{edu.score}</strong>
                    <a className="text-link" href={edu.certificate} target="_blank" rel="noopener noreferrer">
                      See the certificate
                    </a>
                  </p>
                )}
              </div>
              <div className="edu-main">
                <h3 className="edu-program">{edu.program}</h3>
                <p className="edu-school">{edu.school}</p>
                <p className="edu-tags">
                  <span>{edu.sideLabel}:</span> {edu.tags.join(", ")}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The one dark block on the page: it marks the moment we want the visitor to act. */
export function Contact({ onCopyEmail }: { onCopyEmail: () => void }) {
  const [linkedin, instagram, github] = profile.socials;
  const rows = [
    {
      q: "Want to collaborate?",
      links: [{ label: profile.email, href: `mailto:${profile.email}?subject=${encodeURIComponent("Hello from your portfolio")}` }],
      copy: true,
    },
    {
      q: "Want to say hi?",
      links: [
        { label: "LinkedIn", href: linkedin.url },
        { label: "Instagram", href: instagram.url },
      ],
    },
    { q: "Want to see the code?", links: [{ label: `github.com/${github.handle}`, href: github.url }] },
  ];
  return (
    <section className="section contact" id="contact">
      <div className="contact-panel">
        <h2 className="section-title contact-title">Got a role, a dataset or an idea?</h2>
        <p className="hand-note hand-note--inline reveal">I’d like to hear about it</p>
        <div className="contact-rows">
          {rows.map((row) => (
            <div key={row.q} className="contact-row blur-in">
              <p className="contact-q">{row.q}</p>
              <div className="contact-a">
                {row.links.map((l) => (
                  <a
                    key={l.href}
                    className="big-link"
                    href={l.href}
                    target={l.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener"
                  >
                    {l.label}
                  </a>
                ))}
                {row.copy && (
                  <button type="button" className="text-link" onClick={onCopyEmail}>
                    Copy address
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Laurel wreath sticker drawn in SVG (two mirrored branches of leaves). */
function Laurel({ top, bottom }: { top: string; bottom: string }) {
  // Left branch: leaves climb the circle from the bottom (100°) to the upper left (235°),
  // alternating between the outer and inner side of the stem.
  const leaves = Array.from({ length: 10 }, (_, i) => {
    const degrees = 106 + i * 14;
    const outer = i % 2 === 0;
    const radius = outer ? 55 : 45;
    const a = (degrees * Math.PI) / 180;
    return { x: 60 + Math.cos(a) * radius, y: 60 + Math.sin(a) * radius, turn: degrees + (outer ? 60 : 120) };
  });
  const branch = (
    <g>
      <path d="M55 109.7 A50 50 0 0 1 31.3 19" fill="none" stroke="currentColor" strokeWidth="1.5" />
      {leaves.map((l) => (
        <ellipse key={l.turn} cx={l.x} cy={l.y} rx="7" ry="2.8" fill="currentColor" transform={`rotate(${l.turn} ${l.x} ${l.y})`} />
      ))}
    </g>
  );
  return (
    <div className="laurel">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        {branch}
        <g transform="translate(120 0) scale(-1 1)">{branch}</g>
      </svg>
      <span className="laurel-top">{top}</span>{" "}
      <span className="laurel-bottom">{bottom}</span>
    </div>
  );
}

const STATUSES = ["I have a project", "I am a recruiter"];

/** "How can I help?" needs no server: submitting opens the visitor's e-mail app with everything filled in. */
function HelpForm({ onNotify }: { onNotify: (text: string) => void }) {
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
    <section className="help" id="help" aria-labelledby="helpTitle">
      <div className="wrap help-grid">
        <form className="help-form" onSubmit={submit}>
          <h2 className="help-title" id="helpTitle">
            How can I help?
          </h2>
          <p className="help-lead">Tell me about your project, team or opportunity. Every field is required.</p>

          <label className="field">
            <span className="field-label">Your full name</span>
            <input name="name" required autoComplete="name" placeholder="Your name" maxLength={120} />
          </label>
          <label className="field">
            <span className="field-label">Your role</span>
            <input name="role" required autoComplete="organization-title" placeholder="Founder, recruiter, lecturer" maxLength={120} />
          </label>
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
          <button type="submit" className="help-submit">
            Write the e-mail
          </button>
          <p className="help-note">This opens your e-mail app with the message filled in. Nothing is sent until you press send there.</p>
        </form>

        <figure className="help-card">
          <img src={profile.photo} alt={`Portrait of ${profile.name}`} width={540} height={760} loading="lazy" />
          <Laurel top="Open to" bottom="Work" />
          <figcaption>
            <p>If my work fits what you need, send me a note with the goal, the timeline and when you want to start.</p>
            <span className="help-sign">{profile.name}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Footer({ onNotify }: { onNotify: (text: string) => void }) {
  return (
    <footer className="site-footer">
      <HelpForm onNotify={onNotify} />
      <div className="wrap footer-meta">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <a href="#top" className="text-link">
          Back to top
        </a>
      </div>
    </footer>
  );
}
