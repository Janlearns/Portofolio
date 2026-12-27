import { memo, type ReactNode } from "react";
import { coverFor } from "../lib/covers";
import { between, EXTRA_MOTIFS, type Motif, type Rng, type Tone } from "./coverMotifs";

/* Project covers drawn in code, so the grid shares one palette instead of mixing
   unrelated stock thumbnails. The category picks the tone and the motif; the title
   seeds the details, so two projects in one category still look different. */

const TONES = {
  ink: { bg: "#22201d", fg: "#f7f2ea", accent: "#f09a4a", soft: "#45413b" },
  orange: { bg: "#e27500", fg: "#22201d", accent: "#fff6ea", soft: "#ef9c4c" },
  paper: { bg: "#fffaf3", fg: "#22201d", accent: "#e27500", soft: "#eadfce" },
  sand: { bg: "#ecdcc4", fg: "#22201d", accent: "#c25f08", soft: "#dcc8aa" },
} satisfies Record<string, Tone>;

// Tones follow the position in the grid so neighbours never match; orange is one in four.
const TONE_CYCLE = ["ink", "sand", "paper", "orange"] as const;

function seeded(text: string) {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

function prediction(r: Rng, t: Tone) {
  return r() < 0.5 ? predictionLine(r, t) : predictionBars(r, t);
}

function predictionBars(r: Rng, t: Tone) {
  const n = 7;
  let h = between(r, 40, 80);
  const bars = Array.from({ length: n }, () => (h = Math.min(230, h + between(r, 0, 40))));
  return (
    <>
      <line x1="60" y1="340" x2="580" y2="340" stroke={t.soft} strokeWidth="2" />
      {bars.map((bh, i) => {
        const last = i === n - 1;
        const x = 80 + i * 70;
        return last ? (
          <rect key={i} x={x} y={340 - bh - 30} width="44" height={bh + 30} rx="8" fill="none" stroke={t.accent} strokeWidth="4" strokeDasharray="10 8" />
        ) : (
          <rect key={i} x={x} y={340 - bh} width="44" height={bh} rx="8" fill={t.fg} />
        );
      })}
    </>
  );
}

function predictionLine(r: Rng, t: Tone) {
  const pts: [number, number][] = [];
  let y = between(r, 270, 310);
  for (let x = 70; x <= 390; x += 40) {
    pts.push([x, y]);
    y = Math.max(120, Math.min(320, y - between(r, -18, 38)));
  }
  const [lx, ly] = pts[pts.length - 1];
  const end = Math.max(90, ly - between(r, 40, 90));
  return (
    <>
      <line x1="60" y1="340" x2="580" y2="340" stroke={t.soft} strokeWidth="2" />
      <polygon points={`${lx},${ly} 570,${end - 40} 570,${end + 40}`} fill={t.soft} opacity="0.7" />
      <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={t.fg} strokeWidth="4" strokeLinejoin="round" />
      <line x1={lx} y1={ly} x2="570" y2={end} stroke={t.fg} strokeWidth="4" strokeDasharray="10 10" />
      {pts.map(([x, py]) => (
        <circle key={x} cx={x} cy={py} r="6" fill={t.fg} />
      ))}
      <circle cx="570" cy={end} r="14" fill={t.accent} />
    </>
  );
}

function model(r: Rng, t: Tone) {
  const layers = Array.from({ length: 3 + Math.floor(r() * 3) }, () => 3 + Math.floor(r() * 4));
  const pos = layers.map((n, i) =>
    Array.from({ length: n }, (_, j) => [130 + (i * 400) / (layers.length - 1), 220 + (j - (n - 1) / 2) * 46] as const),
  );
  const path = pos.map((col) => Math.floor(r() * col.length));
  const lines: ReactNode[] = [];
  pos.slice(0, -1).forEach((col, i) =>
    col.forEach(([x1, y1], a) =>
      pos[i + 1].forEach(([x2, y2], b) => {
        const hot = path[i] === a && path[i + 1] === b;
        lines.push(<line key={`${i}-${a}-${b}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={hot ? t.accent : t.soft} strokeWidth={hot ? 4 : 1.5} />);
      }),
    ),
  );
  return (
    <>
      {lines}
      {pos.map((col, i) =>
        col.map(([x, y], j) => (
          <circle key={`${i}-${j}`} cx={x} cy={y} r="11" fill={path[i] === j ? t.accent : t.bg} stroke={t.fg} strokeWidth="2.5" />
        )),
      )}
    </>
  );
}

function bubble(x: number, y: number, w: number, fill: string, bar: string, bars: number[], right: boolean) {
  const h = 30 + bars.length * 22;
  const tail = right ? `M${x + w - 30} ${y + h} l20 18 l-2 -18z` : `M${x + 30} ${y + h} l-20 18 l2 -18z`;
  return (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={w} height={h} rx="22" fill={fill} />
      <path d={tail} fill={fill} />
      {bars.map((b, i) => (
        <rect key={i} x={x + 24} y={y + 20 + i * 22} width={(w - 48) * b} height="10" rx="5" fill={bar} />
      ))}
    </g>
  );
}

function chatbot(r: Rng, t: Tone) {
  const a = [between(r, 0.6, 1), between(r, 0.4, 0.9)];
  const b = [between(r, 0.7, 1), between(r, 0.5, 1), between(r, 0.3, 0.7)];
  return (
    <>
      {bubble(70, 90, between(r, 240, 300), t.soft, t.fg, a, false)}
      {bubble(300, 180, 270, t.fg, t.bg, b, true)}
      <rect x="70" y="320" width="110" height="44" rx="22" fill={t.soft} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={100 + i * 25} cy="342" r="7" fill={i === 2 ? t.accent : t.fg} />
      ))}
    </>
  );
}

function nlp(r: Rng, t: Tone) {
  const rows: ReactNode[] = [];
  for (let row = 0; row < 5; row++) {
    let x = 60;
    const y = 100 + row * 52;
    while (x < 540) {
      const w = Math.min(between(r, 40, 130), 580 - x);
      if (w < 30) break;
      const entity = r() < 0.16;
      rows.push(<rect key={`${row}-${x}`} x={x} y={y} width={w} height="32" rx="10" fill={entity ? t.accent : t.soft} />);
      if (entity) rows.push(<rect key={`${row}-${x}-u`} x={x} y={y + 38} width={w} height="4" rx="2" fill={t.fg} />);
      x += w + 12;
    }
  }
  return <>{rows}</>;
}

function doc(x: number, y: number, t: Tone, key: number, r: Rng) {
  return (
    <g key={key}>
      <path d={`M${x} ${y}h110l40 40v150h-150z`} fill={t.bg} stroke={t.fg} strokeWidth="3" />
      <path d={`M${x + 110} ${y}v40h40`} fill="none" stroke={t.fg} strokeWidth="3" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={x + 20} y={y + 60 + i * 26} width={between(r, 60, 110)} height="9" rx="4.5" fill={t.soft} />
      ))}
    </g>
  );
}

function rag(r: Rng, t: Tone) {
  return (
    <>
      {[2, 1, 0].map((i) => doc(70 + i * 26, 90 + i * 30, t, i, r))}
      <path d="M300 230h90m-18 -18l18 18l-18 18" fill="none" stroke={t.accent} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="410" y="140" width="170" height="180" rx="22" fill={t.fg} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="434" y={168 + i * 34} width={i === 1 ? 122 : between(r, 60, 120)} height="12" rx="6" fill={i === 1 ? t.accent : t.bg} />
      ))}
    </>
  );
}

function recommender(r: Rng, t: Tone) {
  const dots: ReactNode[] = [];
  for (let row = 0; row < 4; row++)
    for (let col = 0; col < 8; col++) {
      const pick = r();
      const cx = 96 + col * 64;
      const cy = 110 + row * 64;
      dots.push(
        <circle
          key={`${row}-${col}`}
          cx={cx}
          cy={cy}
          r="18"
          fill={pick < 0.18 ? t.accent : pick < 0.3 ? t.fg : "none"}
          stroke={pick < 0.3 ? "none" : t.soft}
          strokeWidth="3"
        />,
      );
    }
  return <>{dots}</>;
}

function scatter(r: Rng, t: Tone) {
  const centers = [0, 1, 2].map(() => [between(r, 140, 500), between(r, 140, 300)] as const);
  return (
    <>
      {centers.flatMap(([cx, cy], c) =>
        Array.from({ length: 14 }, (_, i) => (
          <circle key={`${c}-${i}`} cx={cx + between(r, -60, 60)} cy={cy + between(r, -45, 45)} r="7" fill={c === 0 ? t.accent : c === 1 ? t.fg : t.soft} />
        )),
      )}
    </>
  );
}

const MOTIFS: Record<string, Motif> = { prediction, model, chatbot, nlp, rag, recommender, scatter, ...EXTRA_MOTIFS };

interface CoverProps {
  title: string;
  category: string;
  slot: number;
  /** Drawing picked in the admin form; without it the category decides. */
  cover?: string;
}

export const Cover = memo(function Cover({ title, category, slot, cover }: CoverProps) {
  const r = seeded(title);
  const tone = TONES[TONE_CYCLE[slot % TONE_CYCLE.length]];
  const motif = MOTIFS[coverFor(category, cover)] ?? scatter;
  return (
    <svg className="cover" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="640" height="400" fill={tone.bg} />
      <g className="cover-art">{motif(r, tone)}</g>
      <text x="40" y="58" fill={tone.fg} className="cover-label">
        {category}
      </text>
    </svg>
  );
});
