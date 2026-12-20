import { profile } from "../data/profile";
import { Arrow, Squiggle } from "./Icons";

const TOKENS = ["I", "build", "models", "that", "understand", "language", "."];
const FOCUS = 5;
/* A drawing, not a measurement: how much each word "looks at" the others.
   Row FOCUS ("language") leans on "understand" and "models", like a real head would. */
const WEIGHTS = [
  [0.7, 0.3, 0.1, 0, 0, 0, 0],
  [0.4, 0.6, 0.3, 0, 0, 0, 0],
  [0.1, 0.6, 0.5, 0.1, 0, 0, 0],
  [0, 0.1, 0.6, 0.4, 0, 0, 0],
  [0, 0.2, 0.5, 0.3, 0.4, 0, 0],
  [0, 0.1, 0.7, 0, 0.9, 0.3, 0],
  [0, 0, 0.1, 0, 0.2, 0.6, 0.3],
];
const Y0 = 190;
const STEP = 72;
const LEFT = 150;
const RIGHT = 390;

/** Ink panel in the portrait's place: the headline sentence as an attention map. */
function AttentionArt() {
  return (
    <svg className="hero-art-svg" viewBox="0 0 540 760" role="img" aria-label="The sentence “I build models that understand language” drawn as an attention map: the word language connects most strongly to understand and models.">
      <rect width="540" height="760" fill="#22201d" />
      <text x="48" y="84" className="art-label" fill="#c9bfb1">
        How a model reads this line
      </text>
      <line x1="48" y1="104" x2="160" y2="104" stroke="#7a7168" />
      {WEIGHTS.map((row, i) =>
        row.map((w, j) =>
          w > 0 ? (
            <line
              key={`${i}-${j}`}
              className="art-link"
              x1={LEFT + 14}
              y1={Y0 + i * STEP - 9}
              x2={RIGHT - 14}
              y2={Y0 + j * STEP - 9}
              stroke={i === FOCUS ? "#f09a4a" : "#f7f2ea"}
              strokeOpacity={i === FOCUS ? 0.35 + w * 0.65 : w * 0.35}
              strokeWidth={i === FOCUS ? 1 + w * 5 : 1 + w * 2}
              strokeLinecap="round"
              style={{ animationDelay: `${(i * 7 + j) * 18}ms` }}
            />
          ) : null,
        ),
      )}
      {TOKENS.map((t, i) => (
        <g key={t + i} className="art-token">
          <text x={LEFT} y={Y0 + i * STEP} textAnchor="end" fill={i === FOCUS ? "#f09a4a" : "#f7f2ea"}>
            {t}
          </text>
          <text x={RIGHT} y={Y0 + i * STEP} fill={i === 4 || i === 2 ? "#f7f2ea" : "#c9bfb1"}>
            {t}
          </text>
        </g>
      ))}
      <text x="48" y="712" className="art-label" fill="#c9bfb1">
        Brighter line, more attention
      </text>
    </svg>
  );
}

/** Gradient panel with the headline, the attention drawing, and a blob card that
    overlaps both and points recruiters to the work. */
export function Hero() {
  return (
    <section className="hero glow" id="hero">
      <div className="hero-panel">
        <h1 className="hero-title split">
          I build models that understand <mark className="hl">language.</mark>
        </h1>
        <p className="hero-sub">
          {profile.name} is a Data Scientist and AI Engineer in {profile.location}, focused on machine learning, NLP and large language
          models.
        </p>
      </div>

      <figure className="hero-art reveal">
        <AttentionArt />
      </figure>

      <div className="hero-blob reveal">
        <Squiggle className="hero-squiggle" />
        <p className="blob-title">Looking for a data scientist?</p>
        <p className="blob-text">{profile.status}: roles and projects in ML, NLP and analytics.</p>
        <a href="#work" className="btn btn--sand">
          See my work <Arrow />
        </a>
      </div>
    </section>
  );
}
