import type { ReactNode } from "react";

/* Cover drawings for project kinds beyond the first machine-learning ones.
   Every motif draws on a 640x400 canvas; the top-left corner belongs to the label. */

export type Tone = { bg: string; fg: string; accent: string; soft: string };
export type Rng = () => number;
export type Motif = (r: Rng, t: Tone) => ReactNode;

export const between = (r: Rng, min: number, max: number) => min + r() * (max - min);
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const poly = (pts: [number, number][]) => pts.map((p) => p.join(",")).join(" ");

const website: Motif = (r, t) => (
  <>
    <rect x="110" y="90" width="420" height="270" rx="14" fill={t.bg} stroke={t.fg} strokeWidth="4" />
    <path d="M110 130h420" stroke={t.fg} strokeWidth="4" />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={134 + i * 22} cy="110" r="6" fill={i === 0 ? t.accent : t.fg} />
    ))}
    <rect x="136" y="156" width={between(r, 130, 190)} height="20" rx="4" fill={t.fg} />
    <rect x="136" y="188" width={between(r, 90, 150)} height="10" rx="5" fill={t.soft} />
    <rect x="136" y="214" width="80" height="26" rx="4" fill={t.accent} />
    <rect x="370" y="154" width="134" height="88" rx="6" fill={t.soft} />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={136 + i * 126} y="264" width="116" height="74" rx="6" fill={i === 1 ? t.fg : t.soft} />
    ))}
  </>
);

const cyber: Motif = (r, t) => (
  <>
    {range(5).flatMap((row) =>
      range(13).map((col) => (
        <text key={`${row}-${col}`} x={52 + col * 44} y={122 + row * 56} fill={t.fg} opacity="0.28" fontFamily="monospace" fontSize="24">
          {r() < 0.5 ? 0 : 1}
        </text>
      )),
    )}
    <path d="M320 80l110 38v84c0 74-46 122-110 150-64-28-110-76-110-150v-84z" fill={t.fg} />
    <path d="M320 80l110 38v84c0 74-46 122-110 150z" fill={t.accent} opacity="0.35" />
    <rect x="276" y="196" width="88" height="70" rx="10" fill={t.bg} />
    <path d="M292 196v-22a28 28 0 0 1 56 0v22" fill="none" stroke={t.bg} strokeWidth="11" />
    <path d="M320 222v20" stroke={t.accent} strokeWidth="9" strokeLinecap="round" />
  </>
);

const mobile: Motif = (r, t) => (
  <>
    <g transform="rotate(-7 230 230)">
      <rect x="150" y="84" width="150" height="286" rx="24" fill={t.soft} stroke={t.fg} strokeWidth="4" />
      {range(4).map((i) => (
        <g key={i}>
          <circle cx="182" cy={140 + i * 54} r="14" fill={t.fg} />
          <rect x="206" y={132 + i * 54} width={between(r, 40, 72)} height="9" rx="4.5" fill={t.fg} />
        </g>
      ))}
    </g>
    <g transform="rotate(6 410 230)">
      <rect x="335" y="76" width="150" height="286" rx="24" fill={t.fg} />
      <rect x="352" y="112" width="116" height="100" rx="10" fill={t.accent} />
      <rect x="352" y="228" width={between(r, 70, 112)} height="12" rx="6" fill={t.bg} />
      <rect x="352" y="252" width={between(r, 50, 90)} height="9" rx="4.5" fill={t.bg} opacity="0.6" />
      <rect x="352" y="304" width="116" height="30" rx="15" fill={t.bg} />
    </g>
  </>
);

const vision: Motif = (r, t) => {
  const box = between(r, 330, 370);
  return (
    <>
      <rect x="90" y="84" width="460" height="276" rx="10" fill={t.soft} />
      <circle cx="470" cy="136" r="24" fill={t.bg} />
      <path d="M90 316l110-92 80 66 104-108 166 134v34a10 10 0 0 1-10 10H100a10 10 0 0 1-10-10z" fill={t.bg} opacity="0.75" />
      <circle cx="216" cy="222" r="26" fill={t.fg} />
      <path d="M172 330c0-52 20-76 44-76s44 24 44 76z" fill={t.fg} />
      <path d={`M${box} 326v-40l22-30h64l24 30v40z`} fill={t.fg} />
      <g fill="none" stroke={t.accent} strokeWidth="5">
        <path d="M156 210v-28h28M248 182h28v28M276 312v28h-28M184 340h-28v-28" />
        <path d={`M${box - 16} 262v-24h24M${box + 102} 238h24v24M${box + 126} 316v24h-24M${box + 8} 340h-24v-24`} />
      </g>
    </>
  );
};

const dashboard: Motif = (r, t) => (
  <>
    <rect x="70" y="88" width="150" height="80" rx="10" fill={t.fg} />
    <rect x="90" y="108" width="60" height="9" rx="4.5" fill={t.bg} opacity="0.6" />
    <rect x="90" y="130" width="96" height="18" rx="5" fill={t.accent} />
    <rect x="236" y="88" width="334" height="146" rx="10" fill={t.soft} />
    <polyline points={poly(range(8).map((i) => [258 + i * 42, 206 - i * 7 - between(r, 0, 48)]))} fill="none" stroke={t.fg} strokeWidth="5" strokeLinejoin="round" />
    <rect x="70" y="184" width="150" height="176" rx="10" fill={t.soft} />
    <circle cx="145" cy="272" r="44" fill="none" stroke={t.fg} strokeWidth="20" />
    <circle cx="145" cy="272" r="44" fill="none" stroke={t.accent} strokeWidth="20" strokeDasharray={`${between(r, 80, 170)} 300`} transform="rotate(-90 145 272)" />
    <rect x="236" y="250" width="334" height="110" rx="10" fill={t.soft} />
    {range(9).map((i) => {
      const h = between(r, 22, 78);
      return <rect key={i} x={256 + i * 34} y={346 - h} width="20" height={h} rx="3" fill={i === 6 ? t.accent : t.fg} />;
    })}
  </>
);

const cylinder = (x: number, y: number, w: number, layers: number, fill: string, line: string, key?: number) => (
  <g key={key}>
    <path d={`M${x} ${y}v${layers * 44}a${w / 2} 18 0 0 0 ${w} 0v-${layers * 44}`} fill={fill} />
    <ellipse cx={x + w / 2} cy={y} rx={w / 2} ry="18" fill={fill} stroke={line} strokeWidth="4" />
    {range(layers - 1).map((i) => (
      <path key={i} d={`M${x} ${y + (i + 1) * 44}a${w / 2} 18 0 0 0 ${w} 0`} fill="none" stroke={line} strokeWidth="4" />
    ))}
  </g>
);

const database: Motif = (_r, t) => (
  <>
    <path d="M210 230h90M400 180l70-40M400 280l70 40" stroke={t.accent} strokeWidth="5" strokeDasharray="10 8" />
    {cylinder(80, 150, 140, 4, t.fg, t.bg)}
    <rect x="296" y="150" width="110" height="160" rx="10" fill={t.soft} />
    {range(5).map((i) => (
      <path key={i} d={`M296 ${178 + i * 27}h110`} stroke={t.fg} strokeWidth="2.5" />
    ))}
    <path d="M334 150v160" stroke={t.fg} strokeWidth="2.5" />
    {cylinder(470, 106, 90, 2, t.accent, t.bg)}
    {cylinder(470, 262, 90, 2, t.soft, t.fg)}
  </>
);

const code: Motif = (r, t) => (
  <>
    <rect x="90" y="86" width="460" height="276" rx="14" fill={t.fg} />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={118 + i * 22} cy="110" r="6" fill={i === 0 ? t.accent : t.bg} />
    ))}
    {range(7).map((i) => {
      const indent = [0, 1, 2, 2, 1, 1, 0][i] * 30;
      const w = between(r, 40, 90);
      const y = 142 + i * 29;
      return (
        <g key={i}>
          <rect x={122 + indent} y={y} width={w} height="11" rx="5.5" fill={i % 3 === 1 ? t.accent : t.bg} />
          <rect x={134 + indent + w} y={y} width={between(r, 60, 190)} height="11" rx="5.5" fill={t.bg} opacity="0.4" />
        </g>
      );
    })}
  </>
);

const api: Motif = (r, t) => (
  <>
    <g fill="none" stroke={t.fg} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round">
      <path d="M170 130c-44 0-26 92-66 92 40 0 22 92 66 92" />
      <path d="M470 130c44 0 26 92 66 92-40 0-22 92-66 92" />
    </g>
    {range(4).map((i) => {
      const w = between(r, 50, 90);
      return (
        <g key={i}>
          <rect x="206" y={146 + i * 42} width={w} height="16" rx="8" fill={t.accent} />
          <rect x={222 + w} y={146 + i * 42} width={between(r, 60, 120)} height="16" rx="8" fill={i % 2 ? t.soft : t.fg} />
        </g>
      );
    })}
  </>
);

const cloud: Motif = (_r, t) => (
  <>
    <path d="M206 236a56 56 0 0 1 6-112 82 82 0 0 1 156-16 66 66 0 0 1 64 128z" fill={t.fg} />
    <path d="M320 208v-60m-24 24l24-24 24 24" fill="none" stroke={t.accent} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M320 236v40M190 306v-30h260v30" fill="none" stroke={t.fg} strokeWidth="4" />
    {[140, 270, 400].map((x, i) => (
      <g key={x}>
        <rect x={x} y="300" width="100" height="60" rx="8" fill={t.soft} stroke={t.fg} strokeWidth="3" />
        <circle cx={x + 20} cy="330" r="7" fill={i === 1 ? t.accent : t.fg} />
        <path d={`M${x + 40} 330h42`} stroke={t.fg} strokeWidth="5" strokeLinecap="round" />
      </g>
    ))}
  </>
);

const iot: Motif = (_r, t) => (
  <>
    {[176, 208, 240, 272].map((y, i) => (
      <g key={y} fill="none" stroke={i === 1 ? t.accent : t.fg} strokeWidth="5">
        <path d={`M230 ${y}H${150 - (i % 2) * 40}`} />
        <path d={`M410 ${y}h${80 + (i % 2) * 40}`} />
        <circle cx={142 - (i % 2) * 40} cy={y} r="8" />
        <circle cx={498 + (i % 2) * 40} cy={y} r="8" />
      </g>
    ))}
    {[266, 302, 338, 374].map((x) => (
      <path key={x} d={`M${x} 134V96M${x} 314v38`} stroke={t.fg} strokeWidth="5" strokeLinecap="round" />
    ))}
    <rect x="230" y="134" width="180" height="180" rx="16" fill={t.fg} />
    <rect x="270" y="174" width="100" height="100" rx="8" fill="none" stroke={t.accent} strokeWidth="5" />
    <path d="M296 236a34 34 0 0 1 48 0M308 248a17 17 0 0 1 24 0" fill="none" stroke={t.bg} strokeWidth="6" strokeLinecap="round" />
    <path d="M284 222a51 51 0 0 1 72 0" fill="none" stroke={t.bg} strokeWidth="6" strokeLinecap="round" />
  </>
);

const game: Motif = (r, t) => (
  <>
    <path d="M206 142h228c60 0 92 50 100 122 6 56-20 84-50 84-34 0-46-44-84-44H240c-38 0-50 44-84 44-30 0-56-28-50-84 8-72 40-122 100-122z" fill={t.fg} />
    <path d="M216 188v64M184 220h64" stroke={t.bg} strokeWidth="20" strokeLinecap="round" />
    {[
      [424, 190],
      [454, 220],
      [394, 220],
      [424, 250],
    ].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="14" fill={i === 1 ? t.accent : t.bg} />
    ))}
    <rect x="294" y="210" width="52" height="12" rx="6" fill={t.soft} />
    {range(6).map((i) => (
      <rect key={i} x={330 + i * 36} y={between(r, 82, 104)} width="16" height="16" fill={i % 3 === 0 ? t.accent : t.soft} />
    ))}
  </>
);

const audio: Motif = (r, t) => (
  <>
    {range(26).map((i) => {
      const h = 24 + Math.sin((i / 25) * Math.PI) * between(r, 60, 230);
      return <rect key={i} x={66 + i * 20} y={222 - h / 2} width="10" height={h} rx="5" fill={i > 10 && i < 15 ? t.accent : t.fg} />;
    })}
  </>
);

const shop: Motif = (_r, t) => (
  <>
    <path d="M226 154h188l22 204H204z" fill={t.fg} />
    <path d="M270 190v-54a50 50 0 0 1 100 0v54" fill="none" stroke={t.accent} strokeWidth="10" strokeLinecap="round" />
    <path d="M280 262l28 28 54-54" fill="none" stroke={t.bg} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    <g transform="rotate(14 520 210)">
      <path d="M470 172h70l34 38-34 38h-70z" fill={t.soft} stroke={t.fg} strokeWidth="4" />
      <circle cx="544" cy="210" r="7" fill={t.fg} />
    </g>
    <rect x="80" y="226" width="96" height="96" rx="8" fill={t.soft} />
    <path d="M80 254h96M128 226v28" stroke={t.fg} strokeWidth="4" />
  </>
);

const finance: Motif = (r, t) => {
  let mid = 280;
  return (
    <>
      {[140, 210, 280, 350].map((y) => (
        <path key={y} d={`M60 ${y}h520`} stroke={t.soft} strokeWidth="2" />
      ))}
      {range(12).map((i) => {
        const up = r() < 0.65;
        mid = Math.max(140, Math.min(310, mid + (up ? -1 : 1) * between(r, 10, 30)));
        const h = between(r, 28, 64);
        return (
          <g key={i}>
            <path d={`M${84 + i * 43} ${mid - h / 2 - 18}v${h + 36}`} stroke={up ? t.fg : t.accent} strokeWidth="3" />
            <rect x={72 + i * 43} y={mid - h / 2} width="24" height={h} rx="2" fill={up ? t.fg : t.accent} />
          </g>
        );
      })}
    </>
  );
};

const health: Motif = (_r, t) => (
  <>
    <path d="M320 350C196 270 176 208 192 160c18-52 92-62 128-6 36-56 110-46 128 6 16 48-4 110-128 190z" fill={t.fg} />
    <path d="M60 232h170l24-46 34 92 34-128 28 100 18-18h212" fill="none" stroke={t.accent} strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
  </>
);

const education: Motif = (_r, t) => (
  <>
    <path d="M320 92l210 82-210 82-210-82z" fill={t.fg} />
    <path d="M200 220v72c0 22 54 46 120 46s120-24 120-46v-72l-120 46z" fill={t.soft} stroke={t.fg} strokeWidth="4" />
    <path d="M320 174l170 26v84" fill="none" stroke={t.accent} strokeWidth="6" />
    <path d="M490 284l-16 50h32z" fill={t.accent} />
  </>
);

const robot: Motif = (_r, t) => (
  <>
    <path d="M320 142v-40" stroke={t.fg} strokeWidth="8" />
    <circle cx="320" cy="94" r="14" fill={t.accent} />
    <rect x="196" y="142" width="248" height="170" rx="34" fill={t.fg} />
    <rect x="160" y="196" width="24" height="64" rx="10" fill={t.fg} />
    <rect x="456" y="196" width="24" height="64" rx="10" fill={t.fg} />
    <circle cx="268" cy="212" r="24" fill={t.bg} />
    <circle cx="372" cy="212" r="24" fill={t.bg} />
    <circle cx="274" cy="212" r="10" fill={t.accent} />
    <circle cx="378" cy="212" r="10" fill={t.accent} />
    <path d="M272 268h96" stroke={t.bg} strokeWidth="12" strokeLinecap="round" strokeDasharray="1 23" />
    <path d="M236 330h168l26 40H210z" fill={t.soft} />
  </>
);

const blockchain: Motif = (_r, t) => (
  <>
    {[0, 1, 2].map((i) => {
      const x = 130 + i * 190;
      const y = i === 1 ? 250 : 190;
      return (
        <g key={i}>
          {i < 2 && <path d={`M${x + 50} ${y + (i ? -14 : 14)}l90 ${i ? -32 : 32}`} stroke={t.accent} strokeWidth="8" strokeDasharray="16 10" />}
          <path d={`M${x} ${y - 70}l62 35v70l-62 35-62-35v-70z`} fill={i === 1 ? t.accent : t.fg} />
          <path d={`M${x - 62} ${y - 35}l62 35 62-35M${x} ${y}v70`} fill="none" stroke={t.bg} strokeWidth="4" />
        </g>
      );
    })}
  </>
);

const network: Motif = (r, t) => {
  const nodes = range(9).map((i) => {
    const a = (i / 9) * Math.PI * 2;
    return [320 + Math.cos(a) * between(r, 130, 230), 224 + Math.sin(a) * between(r, 78, 122)] as const;
  });
  return (
    <>
      {nodes.map(([x, y], i) => (
        <g key={i} stroke={i % 4 === 0 ? t.accent : t.soft} strokeWidth={i % 4 === 0 ? 5 : 3}>
          <path d={`M320 224L${x} ${y}`} />
          <path d={`M${x} ${y}L${nodes[(i + 1) % 9][0]} ${nodes[(i + 1) % 9][1]}`} stroke={t.soft} strokeWidth="3" />
        </g>
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={between(r, 11, 20)} fill={i % 4 === 0 ? t.accent : t.fg} />
      ))}
      <circle cx="320" cy="224" r="34" fill={t.fg} />
    </>
  );
};

const design: Motif = (_r, t) => (
  <>
    <circle cx="450" cy="170" r="66" fill={t.accent} />
    <rect x="390" y="214" width="130" height="130" fill={t.fg} />
    <path d="M100 330C140 120 290 120 330 290" fill="none" stroke={t.fg} strokeWidth="7" />
    <path d="M100 330L150 130M330 290L270 130" stroke={t.fg} strokeWidth="2.5" />
    {[
      [100, 330],
      [330, 290],
    ].map(([x, y]) => (
      <rect key={x} x={x - 9} y={y - 9} width="18" height="18" fill={t.bg} stroke={t.fg} strokeWidth="4" />
    ))}
    <circle cx="150" cy="130" r="9" fill={t.accent} />
    <circle cx="270" cy="130" r="9" fill={t.accent} />
  </>
);

const automation: Motif = (_r, t) => (
  <>
    <path d="M190 220h70M380 220h30v-70h40M410 220v70h40" fill="none" stroke={t.fg} strokeWidth="5" />
    <rect x="70" y="176" width="120" height="88" rx="14" fill={t.fg} />
    <path d="M136 192l-24 32h20l-8 26 26-34h-20z" fill={t.accent} />
    <path d="M320 150l70 70-70 70-70-70z" fill={t.accent} />
    <path d="M296 220l18 18 32-34" fill="none" stroke={t.bg} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    {[106, 246].map((y, i) => (
      <g key={y}>
        <rect x="450" y={y} width="120" height="88" rx="14" fill={i ? t.soft : t.fg} />
        <rect x="472" y={y + 28} width="76" height="10" rx="5" fill={i ? t.fg : t.bg} />
        <rect x="472" y={y + 50} width="50" height="10" rx="5" fill={i ? t.fg : t.bg} opacity="0.6" />
      </g>
    ))}
  </>
);

const map: Motif = (_r, t) => (
  <>
    <path d="M80 120l160-32 160 32 160-32v240l-160 32-160-32-160 32z" fill={t.soft} />
    <path d="M240 88v240M400 120v240" stroke={t.bg} strokeWidth="4" />
    <path d="M80 250c80-40 130 30 200 0s90-60 280-20" fill="none" stroke={t.bg} strokeWidth="14" />
    <path d="M150 300c60 20 90-40 140-30s80 0 110-52" fill="none" stroke={t.fg} strokeWidth="6" strokeDasharray="4 14" strokeLinecap="round" />
    <circle cx="150" cy="300" r="11" fill={t.fg} />
    <path d="M404 226c-34-42-50-64-50-88a50 50 0 0 1 100 0c0 24-16 46-50 88z" fill={t.accent} stroke={t.fg} strokeWidth="4" />
    <circle cx="404" cy="138" r="17" fill={t.fg} />
  </>
);

const spark = (x: number, y: number, s: number, fill: string) => (
  <path key={`${x}`} d={`M${x} ${y - s}q${s * 0.16} ${s * 0.84} ${s} ${s}q-${s * 0.84} ${s * 0.16}-${s} ${s}q-${s * 0.16}-${s * 0.84}-${s}-${s}q${s * 0.84}-${s * 0.16} ${s}-${s}z`} fill={fill} />
);

const generative: Motif = (r, t) => (
  <>
    <rect x="130" y="92" width="300" height="264" rx="10" fill={t.soft} />
    <circle cx={between(r, 210, 260)} cy="190" r="62" fill={t.fg} />
    <circle cx={between(r, 300, 340)} cy="240" r="74" fill={t.accent} opacity="0.85" />
    <path d="M130 316q80-50 150-12t150-20v62a10 10 0 0 1-10 10H140a10 10 0 0 1-10-10z" fill={t.fg} />
    {spark(496, 150, 52, t.fg)}
    {spark(546, 236, 26, t.accent)}
    {spark(476, 284, 18, t.fg)}
  </>
);

const sentiment: Motif = (_r, t) => (
  <>
    {[
      ["M-26 26q26-26 52 0", t.soft, t.fg],
      ["M-26 18h52", t.fg, t.bg],
      ["M-28 10q28 34 56 0", t.accent, t.fg],
    ].map(([d, fill, line], i) => (
      <g key={i} transform={`translate(${150 + i * 170} 206)`}>
        <circle r="66" fill={fill} />
        <circle cx="-22" cy="-16" r="7" fill={line} />
        <circle cx="22" cy="-16" r="7" fill={line} />
        <path d={d} fill="none" stroke={line} strokeWidth="7" strokeLinecap="round" />
      </g>
    ))}
    <path d="M90 324h460" stroke={t.soft} strokeWidth="12" strokeLinecap="round" />
    <path d="M90 324h360" stroke={t.fg} strokeWidth="12" strokeLinecap="round" />
    <circle cx="450" cy="324" r="16" fill={t.accent} />
  </>
);

const pipeline: Motif = (_r, t) => (
  <>
    {[110, 200, 290].map((y, i) => (
      <g key={y}>
        <rect x="70" y={y} width="90" height="56" rx="10" fill={i === 1 ? t.accent : t.fg} />
        <path d={`M160 ${y + 28}C210 ${y + 28} 210 228 256 228`} fill="none" stroke={t.fg} strokeWidth="4" />
      </g>
    ))}
    <path d="M250 140h140l-46 78v72l-48 26v-98z" fill={t.fg} />
    <path d="M350 254h80m-18-18l18 18-18 18" fill="none" stroke={t.accent} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    {cylinder(450, 196, 120, 3, t.soft, t.fg)}
  </>
);

const tree: Motif = (r, t) => {
  const hot = Math.floor(r() * 4);
  return (
    <>
      {[0, 1].map((i) => (
        <path key={i} d={`M320 130L${190 + i * 260} 226`} stroke={Math.floor(hot / 2) === i ? t.accent : t.fg} strokeWidth="5" />
      ))}
      {range(4).map((i) => (
        <path key={i} d={`M${190 + Math.floor(i / 2) * 260} 226L${120 + i * 133} 326`} stroke={hot === i ? t.accent : t.fg} strokeWidth="5" />
      ))}
      <rect x="260" y="96" width="120" height="58" rx="12" fill={t.fg} />
      {[0, 1].map((i) => (
        <rect key={i} x={140 + i * 260} y="200" width="100" height="52" rx="12" fill={t.soft} stroke={t.fg} strokeWidth="4" />
      ))}
      {range(4).map((i) => (
        <circle key={i} cx={120 + i * 133} cy="330" r="26" fill={hot === i ? t.accent : t.fg} />
      ))}
    </>
  );
};

const matrix: Motif = (r, t) => (
  <>
    {range(5).flatMap((row) =>
      range(5).map((col) => (
        <g key={`${row}-${col}`}>
          <rect x={186 + col * 56} y={84 + row * 56} width="50" height="50" rx="6" fill={t.soft} />
          <rect
            x={186 + col * 56}
            y={84 + row * 56}
            width="50"
            height="50"
            rx="6"
            fill={row === col ? t.accent : t.fg}
            opacity={row === col ? between(r, 0.8, 1) : between(r, 0, 0.45)}
          />
        </g>
      )),
    )}
  </>
);

const report: Motif = (r, t) => (
  <>
    <rect x="250" y="96" width="210" height="264" rx="8" fill={t.soft} transform="rotate(8 355 228)" />
    <rect x="190" y="84" width="220" height="280" rx="8" fill={t.bg} stroke={t.fg} strokeWidth="4" />
    <rect x="216" y="112" width="120" height="16" rx="4" fill={t.fg} />
    {range(3).map((i) => (
      <rect key={i} x="216" y={146 + i * 20} width={between(r, 120, 168)} height="8" rx="4" fill={t.soft} />
    ))}
    {range(5).map((i) => {
      const h = 24 + i * 16 + between(r, -10, 10);
      return <rect key={i} x={218 + i * 34} y={338 - h} width="22" height={h} rx="3" fill={i === 4 ? t.accent : t.fg} />;
    })}
  </>
);

const wallpaper: Motif = (r, t) => (
  <>
    <circle cx={between(r, 380, 470)} cy="150" r="54" fill={t.accent} />
    <path d="M0 290C120 200 220 210 330 270s210 30 310-40v170H0z" fill={t.soft} />
    <path d="M0 340c130-70 250-40 360-10s190 10 280-40v110H0z" fill={t.fg} />
  </>
);

const video: Motif = (_r, t) => (
  <>
    <rect x="130" y="88" width="380" height="216" rx="16" fill={t.fg} />
    <circle cx="320" cy="196" r="48" fill={t.accent} />
    <path d="M306 170l42 26-42 26z" fill={t.fg} />
    <path d="M130 340h380" stroke={t.soft} strokeWidth="10" strokeLinecap="round" />
    <path d="M130 340h150" stroke={t.fg} strokeWidth="10" strokeLinecap="round" />
    <circle cx="280" cy="340" r="13" fill={t.accent} />
  </>
);

export const EXTRA_MOTIFS: Record<string, Motif> = {
  website, cyber, mobile, vision, dashboard, database, code, api, cloud, iot, game, audio, shop, finance, health,
  education, robot, blockchain, network, design, automation, map, generative, sentiment, pipeline, tree, matrix,
  report, wallpaper, video,
};
