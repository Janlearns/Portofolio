/* Motion layer (GSAP + ScrollTrigger + SplitText + Lenis), kept calm on purpose:
   smooth scroll, headings that rise line by line, highlighter strokes that draw in,
   a slow drift on the hero sky and the pinned-up prints, and the active nav link.
   Everything here is skipped under prefers-reduced-motion. */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });

const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];

let lenis: Lenis | null = null;
let started = false;

export function setScrollLock(value: boolean) {
  document.documentElement.classList.toggle("scroll-locked", value);
  if (!lenis) return;
  if (value) lenis.stop();
  else lenis.start();
}

/** Smooth-scrolls to an in-page target, even right after the scroll lock is released. */
export function scrollToTarget(hash: string) {
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;
  if (lenis) lenis.scrollTo(target, { offset: -88, force: true });
  else target.scrollIntoView({ behavior: "smooth" });
}

export function initMotion() {
  if (started) return;
  started = true;

  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add(reduced ? "no-motion" : "has-motion");

  initReveals();
  initActiveLinks();
  if (reduced) return;

  lenis = new Lenis({ lerp: 0.1, anchors: { offset: -88 } });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  document.fonts.ready.then(() => {
    initSplitHeadings();
    initDrift();
    ScrollTrigger.refresh();
  });

  // Content arriving later (projects.json, images, "see all") changes the page height.
  let refreshTimer = 0;
  new ResizeObserver(() => {
    clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
  }).observe(document.body);
}

/* ── Serif headings: lines rise out of a mask ── */
function initSplitHeadings() {
  $$(".split").forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 105,
          duration: 1.1,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        }),
    });
  });
}

/* ── The hero sky and the prints drift at their own pace ── */
function initDrift() {
  gsap.to(".hero-scene", {
    yPercent: 4,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });
  // A variable, not y: GSAP would fold the CSS entrance offset (translate) into its transform for good.
  $$(".print").forEach((el, i) => {
    gsap.fromTo(
      el,
      { "--drift": `${30 + i * 20}px` },
      { "--drift": `${-30 - i * 20}px`, ease: "none", scrollTrigger: { trigger: ".collage", start: "top bottom", end: "bottom top", scrub: true } },
    );
  });
}

/* ── Fade-ins and highlighter strokes (also picks up elements React adds later) ── */
function initReveals() {
  const obs = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }),
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  const watched = new WeakSet<Element>();
  const scan = () =>
    $$(".reveal, .tile, .hl, .print, .squiggle").forEach((el) => {
      if (watched.has(el)) return;
      watched.add(el);
      obs.observe(el);
    });
  scan();
  let pending = 0;
  new MutationObserver(() => {
    cancelAnimationFrame(pending);
    pending = requestAnimationFrame(scan);
  }).observe(document.body, { childList: true, subtree: true });
}

/* ── Header: mark the section in view ── */
function initActiveLinks() {
  const links = $$<HTMLAnchorElement>(".nav-link");
  const sections = links.map((a) => document.querySelector(a.getAttribute("href") ?? ""));
  let ticking = false;
  const update = () => {
    let current = -1;
    sections.forEach((section, index) => {
      if (section && section.getBoundingClientRect().top < innerHeight * 0.4) current = index;
    });
    links.forEach((a, index) => {
      if (index === current) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
    document.documentElement.classList.toggle("is-scrolled", scrollY > 8);
    ticking = false;
  };
  addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();
}
