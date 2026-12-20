/* Hero backdrop: a small living neural network. Nodes drift and link to their
   neighbours, orange signals travel along the links, and the cursor joins in as a node.
   It stops drawing while the hero is off screen or the tab is hidden. */
const LINK = 140;
const CURSOR_LINK = 190;
const INK = "20, 22, 23";
const ACCENT = "226, 117, 0";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
}
interface Signal {
  from: Node;
  to: Node;
  t: number;
}

export function initNeural(canvas: HTMLCanvasElement, still: boolean) {
  const ctx = canvas.getContext("2d");
  const host = canvas.parentElement;
  if (!ctx || !host) return;

  let width = 0;
  let height = 0;
  let nodes: Node[] = [];
  let signals: Signal[] = [];
  let pointer: { x: number; y: number } | null = null;
  let onScreen = true;
  let frame = 0;
  let last = 0;

  const resize = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (w === width && h === height) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    width = w;
    height = h;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    nodes = Array.from({ length: Math.min(90, Math.round((w * h) / 15000)) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
    }));
    signals = [];
    if (still) draw(0);
  };

  const line = (a: { x: number; y: number }, b: { x: number; y: number }, color: string, alpha: number) => {
    ctx.strokeStyle = `rgba(${color}, ${alpha})`;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  };

  const draw = (step: number) => {
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 1;
    for (const n of nodes) {
      n.x += n.vx * step;
      n.y += n.vy * step;
      if (n.x < 0 || n.x > width) n.vx = n.x < 0 ? Math.abs(n.vx) : -Math.abs(n.vx);
      if (n.y < 0 || n.y > height) n.vy = n.y < 0 ? Math.abs(n.vy) : -Math.abs(n.vy);
    }

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > LINK) continue;
        line(a, b, INK, 0.16 * (1 - d / LINK));
        if (step && signals.length < 12 && Math.random() < 0.0006 * step) signals.push({ from: a, to: b, t: 0 });
      }
      if (pointer) {
        const d = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (d < CURSOR_LINK) line(a, pointer, ACCENT, 0.55 * (1 - d / CURSOR_LINK));
      }
      ctx.fillStyle = `rgba(${INK}, 0.3)`;
      ctx.beginPath();
      ctx.arc(a.x, a.y, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = `rgb(${ACCENT})`;
    signals = signals.filter((s) => (s.t += 0.018 * step) < 1);
    for (const s of signals) {
      ctx.beginPath();
      ctx.arc(s.from.x + (s.to.x - s.from.x) * s.t, s.from.y + (s.to.y - s.from.y) * s.t, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const loop = (now: number) => {
    // Normalised to 60 fps, capped so a paused tab does not jump.
    draw(Math.min((now - last) / 16.7, 3));
    last = now;
    frame = requestAnimationFrame(loop);
  };
  const toggle = () => {
    cancelAnimationFrame(frame);
    if (still || !onScreen || document.hidden || document.documentElement.classList.contains("motion-paused")) return;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  };

  resize();
  new ResizeObserver(resize).observe(host);
  if (still) return;

  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    toggle();
  }).observe(host);
  document.addEventListener("visibilitychange", toggle);
  document.addEventListener("ambientchange", toggle);
  host.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    },
    { passive: true },
  );
  host.addEventListener("pointerleave", () => (pointer = null));
}
