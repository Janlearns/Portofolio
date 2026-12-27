import { profile } from "../data/profile";
import { HeroScene } from "./HeroScene";
import { Arrow } from "./Icons";

/** Headline on the left, the sky on the right; the button points recruiters to the work. */
export function Hero() {
  return (
    <section className="hero" id="hero">
      <HeroScene />
      <div className="hero-panel">
        <h1 className="hero-title split">
          Rayzan Fazri Ramdany 
        </h1>
        <div className="hero-rule" aria-hidden="true" />

        <div className="hero-cta reveal">
          <p>{profile.status}: roles and projects in ML, NLP and analytics.</p>
          <a href="#work" className="btn btn--ink">
            See my work <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
