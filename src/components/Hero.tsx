import { useState } from "react";
import { profile, services } from "../data/profile";
import { Clock } from "./Clock";
import { Icon } from "./Icons";
import { MotionToggle, type MotionToggleProps } from "./MotionToggle";

/** Back of the flip card: the "Hello, my name is" badge. */
function CardBack({ onCopyEmail }: { onCopyEmail: () => void }) {
  return (
    <div className="badge">
      <div className="badge-top">
        <span className="badge-hello">Hello</span>
        <span className="badge-sub">my name is</span>
      </div>
      <div className="badge-body">
        <p className="badge-name">{profile.name}</p>
        <p className="badge-role">{profile.role}</p>
        <ul className="badge-facts">
          <li>
            <span className="status-dot" aria-hidden="true" /> {profile.status}
          </li>
          <li>{profile.location}</li>
          <li>
            <button type="button" className="badge-email" onClick={onCopyEmail} title="Copy e-mail address">
              {profile.email}
            </button>
          </li>
        </ul>
        <div className="badge-social">
          {profile.socials.map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noopener" aria-label={s.name} className="social-btn">
              <Icon name={s.icon} />
            </a>
          ))}
          <a href={profile.cv} target="_blank" rel="noopener" className="badge-cv">
            CV
          </a>
        </div>
      </div>
    </div>
  );
}

interface HeroProps {
  onCopyEmail: () => void;
  motion: MotionToggleProps;
}

/** Names left and right, the photo card in the middle. On desktop the card
    stays pinned while you scroll, swings right and flips to its badge side.
    Where the scroll does not drive it, the button under the card flips it. */
export function Hero({ onCopyEmail, motion }: HeroProps) {
  const [flipped, setFlipped] = useState(false);
  return (
    <section className="hero" id="hero">
      <canvas className="hero-net" aria-hidden="true" />
      <div className="hero-grid">
        <div className="hero-side hero-side--left">
          <p className="hero-label">Data Scientist, AI Engineer</p>
          <h1 className="hero-name" aria-label={profile.name}>
            <span className="mask" aria-hidden="true">
              <span className="mask-inner">{profile.shortName}</span>
            </span>
          </h1>
          <p className="hero-sub">Machine Learning &amp; NLP</p>
        </div>

        <div className="card-slot">
          <div className="card-pin">
            <div className="card-enter">
              <div className="card-tilt">
                <div className={`scroll-card${flipped ? " is-flipped" : ""}`}>
                  <div className="scroll-card-face scroll-card-front">
                    <img src={profile.photo} alt={`Portrait of ${profile.name}`} width={540} height={760} fetchPriority="high" />
                    <span className="card-glare" aria-hidden="true" />
                  </div>
                  <div className="scroll-card-face scroll-card-back" inert={!flipped}>
                    <CardBack onCopyEmail={onCopyEmail} />
                  </div>
                </div>
              </div>
            </div>
            <span className="hand-note" aria-hidden="true">
              that’s me!
              <svg viewBox="0 0 60 40">
                <path d="M4 6c14 2 30 10 40 26M44 32l-9-2M44 32l1-9" />
              </svg>
            </span>
          </div>
          <button type="button" className="btn card-flip" onClick={() => setFlipped((f) => !f)}>
            {flipped ? "Show my photo" : "Show my details"}
          </button>
        </div>

        <div className="hero-side hero-side--right">
          <p className="hero-label">{profile.status}</p>
          <p className="hero-name" aria-hidden="true">
            <span className="mask">
              <span className="mask-inner">{profile.lastName}</span>
            </span>
          </p>
          <p className="hero-sub">
            {profile.location}, <Clock />
          </p>
        </div>
      </div>
      <MotionToggle {...motion} className="hero-motion" />
    </section>
  );
}

/** The main focus gets the dark card; the other four stay a plain list, so the
    order of importance is visible. The pinned photo card rides on the right. */
export function Services() {
  const [lead, ...rest] = services;
  return (
    <section className="section services" id="services">
      <div className="wrap services-wrap">
        <h2 className="section-title">What I do best</h2>
        <p className="section-lead reveal">
          I build models, analyse data and put AI to work on real problems, with a soft spot for language.
        </p>

        <article className="service-lead reveal">
          <p className="service-kicker">Main focus</p>
          <h3>{lead.title}</h3>
          <p className="service-text">{lead.text}</p>
          <p className="service-tools">{lead.tools.join(", ")}</p>
        </article>

        <ul className="service-list">
          {rest.map((s) => (
            <li key={s.title} className="service-row reveal">
              <h3>{s.title}</h3>
              <div>
                <p className="service-text">{s.text}</p>
                <p className="service-tools">{s.tools.join(", ")}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
