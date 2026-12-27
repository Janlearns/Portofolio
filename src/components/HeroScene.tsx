/* The hero sky: a low sun, rings of light and capsule clouds, all in the site's own colors. */

type Span = [x: number, width: number];

/** Rows of capsules, one row height apart. Each neck joins a row to the next with scooped sides. */
function cloud(x: number, y: number, h: number, rows: Span[], necks: [row: number, ...Span][] = []) {
  const r = h / 2;
  const arc = (px: number, py: number) => `A${r} ${r} 0 0 1 ${px} ${py}`;
  const pills = rows.map(([dx, w], i) => {
    const [left, right, top] = [x + dx + r, x + dx + w - r, y + i * h * 2];
    return `M${left} ${top}H${right}${arc(right, top + h)}H${left}${arc(left, top)}Z`;
  });
  const joins = necks.map(([row, dx, w]) => {
    const [left, right, top] = [x + dx, x + dx + w, y + row * h * 2 + h];
    return `M${left} ${top}${arc(left, top + h)}H${right}${arc(right, top)}Z`;
  });
  return pills.join("") + joins.join("");
}

const SUN = { cx: 440, cy: 370 };
const RINGS = [960, 850, 740, 630, 520, 420, 335];
const SPECKS = [[60, 70], [150, 210], [20, 330], [95, 470], [300, 40], [690, 52], [775, 330], [45, 600]];

const BACK = [
  cloud(170, 70, 26, [[90, 40], [0, 330], [60, 210], [-30, 190]], [[1, 90, 110], [2, 95, 60]]),
  cloud(620, 40, 26, [[0, 260], [70, 240]], [[0, 110, 90]]),
];
const FRONT = [
  cloud(590, 205, 28, [[60, 34], [110, 260], [0, 330], [120, 240]], [[1, 160, 120], [2, 170, 120]]),
  cloud(70, 470, 28, [[110, 190], [0, 330], [80, 300], [-20, 340]], [[0, 150, 90], [1, 130, 130], [2, 120, 110]]),
  cloud(520, 560, 28, [[130, 240], [0, 330], [90, 330]], [[0, 180, 100], [1, 150, 110]]),
];

export function HeroScene() {
  return (
    <svg className="hero-scene" viewBox="0 0 800 760" aria-hidden="true">
      {RINGS.map((r) => (
        <circle key={r} {...SUN} r={r} className="scene-ring" />
      ))}
      {SPECKS.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3" className="scene-speck" />
      ))}
      {BACK.map((d) => (
        <path key={d} d={d} className="scene-cloud scene-cloud--back" />
      ))}
      <g className="scene-sun">
        <circle {...SUN} r="255" className="scene-disc" />
        <g className="scene-crater">
          <circle cx="365" cy="285" r="54" />
          <circle cx="478" cy="205" r="34" />
          <circle cx="505" cy="300" r="22" />
        </g>
      </g>
      {FRONT.map((d) => (
        <path key={d} d={d} className="scene-cloud" />
      ))}
      <text x="110" y="420" className="scene-word">
        Portfolio
      </text>
    </svg>
  );
}
