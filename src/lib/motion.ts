/* Motion layer (GSAP + ScrollTrigger + SplitText + Lenis):
   preloader → hero entrance, smooth scroll, the pinned 3D photo card that swings and flips,
   masked heading reveals, blur-in rows, simple reveals and the dock's active link. */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { initNeural } from "./neural";
import { runPreloader } from "./preloader";

gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });

// Tells the inline failsafe in index.html that the preloader is handled here.
(window as Window & { __motionPreloader?: boolean }).__motionPreloader = true;

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];

const EASE_OUT = "power3.out";
let lenis: Lenis | null = null;
let locked = false;
let started = false;

export function setScrollLock(value: boolean) {
  locked = value;
  if (!lenis) return;
  if (value) lenis.stop();
  else if (!document.documentElement.classList.contains("is-preloading")) lenis.start();
}

/** Pauses what moves on its own (CSS reads the class, the hero canvas listens for the event). */
export function setAmbientPaused(value: boolean) {
  document.documentElement.classList.toggle("motion-paused", value);
  document.dispatchEvent(new Event("ambientchange"));
}

/** Smooth-scrolls to an in-page target, even right after the scroll lock is released. */
export function scrollToTarget(hash: string) {
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;
  if (lenis) lenis.scrollTo(target, { offset: -24, force: true });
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
  const net = $<HTMLCanvasElement>(".hero-net");
  if (net) initNeural(net, reduced);

  if (reduced) {
    root.classList.remove("is-preloading");
    root.classList.add("is-ready");
    return;
  }

  /* ── Smooth scroll (same settings as the reference: lerp 0.1) ── */
  lenis = new Lenis({ lerp: 0.1, anchors: { offset: -24 } });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  /* ── Preloader, then hero entrance ── */
  heroPreState();
  if (root.classList.contains("is-preloading")) {
    lenis.stop();
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    scrollTo(0, 0);
  }
  runPreloader().then(() => {
    root.classList.add("is-ready");
    if (!locked) lenis?.start();
    heroEntrance();
  });

  document.fonts.ready.then(() => {
    initCardFlight();
    initSplitHeadings();
    initBlurRows();
    initWordFill();
    initScrollProgress();
    ScrollTrigger.refresh();
  });

  initMarqueeVelocity(lenis);
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    initCardTilt();
    initPointerGlow();
  }

  // Content arriving later (projects.json, images, "show all") changes the page height.
  let refreshTimer = 0;
  new ResizeObserver(() => {
    clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
  }).observe(document.body);
}

/* ── Hero ── */
function heroPreState() {
  gsap.set(".hero-name .mask-inner", { yPercent: 110 });
  gsap.set(".card-enter", { y: 80, scale: 0.85, autoAlpha: 0 });
  gsap.set([".hero-label", ".hero-sub", ".card-pin .hand-note"], { autoAlpha: 0, y: 16 });
  gsap.set(".dock", { yPercent: 160 });
}

function heroEntrance() {
  gsap
    .timeline()
    .to(".card-enter", { y: 0, scale: 1, autoAlpha: 1, duration: 1.1, ease: "expo.out", clearProps: "transform,opacity,visibility" }, 0)
    .to(".hero-name .mask-inner", { yPercent: 0, duration: 1.1, stagger: 0.08, ease: EASE_OUT }, 0.1)
    .to([".hero-label", ".hero-sub"], { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.05, ease: EASE_OUT }, 0.35)
    .to(".card-pin .hand-note", { autoAlpha: 1, y: 0, duration: 0.6, ease: "back.out(2)" }, 0.9)
    .to(".dock", { yPercent: 0, duration: 0.8, ease: EASE_OUT, clearProps: "transform" }, 0.5);
}

/* ── The photo card stays pinned while the services scroll past:
      it swings right and tilts, flips to its badge side, breathes, then flips home. ── */
function initCardFlight() {
  const pin = $(".card-pin");
  const card = $(".scroll-card");
  const hero = $("#hero");
  const services = $("#services");
  const back = $(".scroll-card-back");
  if (!pin || !card || !hero || !services || !back) return;

  const mm = gsap.matchMedia();
  mm.add("(min-width: 1000px)", () => {
    // Links on the badge side are only focusable while that side faces the visitor.
    const syncBack = () => {
      const angle = ((gsap.getProperty(card, "rotationY") as number) * Math.PI) / 180;
      back.inert = Math.cos(angle) > 0;
    };
    const xRight = () => {
      // Park the card centred in the right-hand gutter next to the services column.
      const r = pin.getBoundingClientRect();
      const target = innerWidth * 0.78;
      return Math.max(0, target - (r.left + r.width / 2 - (gsap.getProperty(pin, "x") as number)));
    };

    const tl = gsap.timeline({
      defaults: { ease: "power1.inOut" },
      onUpdate: syncBack,
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        endTrigger: services,
        end: "bottom center",
        scrub: 1.2,
        pin,
        pinSpacing: false,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });
    tl.to(card, { x: xRight, y: 70, rotationZ: 8, duration: 0.2 })
      .to(card, { rotationY: 180, rotationZ: 0, duration: 0.45, ease: "power2.inOut" })
      .to(card, { scale: 1.12, duration: 1.2 })
      .to(card, { scale: 1, duration: 0.4 })
      .to(card, { rotationY: 180, duration: 0.8, ease: "none" })
      .to(card, { rotationY: 360, duration: 0.3, ease: "power2.inOut" });

    // The hand-written note belongs to the hero only.
    const note = gsap.fromTo(".card-pin .hand-note", { autoAlpha: 1 }, {
      autoAlpha: 0,
      ease: "none",
      immediateRender: false,
      scrollTrigger: { trigger: hero, start: "top top", end: "+=200", scrub: true },
    });

    // Fade the card out as the About section arrives.
    const fade = gsap.fromTo(
      pin,
      { autoAlpha: 1 },
      {
        autoAlpha: 0,
        ease: "none",
        immediateRender: false,
        scrollTrigger: { trigger: "#about", start: "top 85%", end: "top 45%", scrub: true },
      },
    );

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
      note.scrollTrigger?.kill();
      fade.scrollTrigger?.kill();
      gsap.set([card, pin, ".card-pin .hand-note"], { clearProps: "all" });
      back.inert = !card.classList.contains("is-flipped");
    };
  });
}

/* ── Big headings: lines slide up out of a mask ── */
function initSplitHeadings() {
  $$(".section-title, .help-title").forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.1,
          stagger: 0.09,
          ease: EASE_OUT,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        }),
    });
  });
}

/* ── Rows sharpen out of a blur as they scroll into view ── */
function initBlurRows() {
  $$(".blur-in").forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0.08, filter: "blur(8px)" },
      {
        autoAlpha: 1,
        filter: "blur(0px)",
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 88%", end: "top 60%", scrub: true },
      },
    );
  });
}

/* ── The About paragraph inks in word by word as you read down ── */
function initWordFill() {
  $$(".about-text").forEach((el) => {
    const split = SplitText.create(el, { type: "words" });
    gsap.fromTo(
      split.words,
      { opacity: 0.18 },
      { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 50%", scrub: true } },
    );
  });
}

function initScrollProgress() {
  gsap.fromTo(".scroll-progress", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
}

/* ── Marquees speed up with the scroll, then settle (they are CSS animations) ── */
function initMarqueeVelocity(scroller: Lenis) {
  const tracks = $$(".marquee-track");
  let rate = 1;
  gsap.ticker.add(() => {
    const target = 1 + Math.min(Math.abs(scroller.velocity) / 6, 5);
    if (Math.abs(target - rate) < 0.01) return;
    rate += (target - rate) * 0.1;
    tracks.forEach((track) => track.getAnimations().forEach((a) => (a.playbackRate = rate)));
  });
}

/* ── The photo card leans toward the cursor; a soft glare follows it ── */
function initCardTilt() {
  const area = $(".card-enter");
  const tilt = $(".card-tilt");
  const card = $(".scroll-card");
  if (!area || !tilt || !card) return;
  const rx = gsap.quickTo(tilt, "rotationX", { duration: 0.5, ease: "power3" });
  const ry = gsap.quickTo(tilt, "rotationY", { duration: 0.5, ease: "power3" });
  area.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    const px = gsap.utils.clamp(0, 1, (e.clientX - r.left) / r.width);
    const py = gsap.utils.clamp(0, 1, (e.clientY - r.top) / r.height);
    rx((0.5 - py) * 14);
    ry((px - 0.5) * 18);
    card.style.setProperty("--gx", `${px * 100}%`);
    card.style.setProperty("--gy", `${py * 100}%`);
  });
  area.addEventListener("pointerleave", () => {
    rx(0);
    ry(0);
  });
}

/* ── Share the cursor position with CSS: glow on the main-focus card, "View" badge on project images ── */
function initPointerGlow() {
  document.documentElement.classList.add("has-pointer");
  document.addEventListener(
    "pointermove",
    (e) => {
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>(".service-lead, .tile-media") : null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    },
    { passive: true },
  );
}

/* ── Simple reveals (also picks up elements React adds later) ── */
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
    $$(".reveal, .tile").forEach((el) => {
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

/* ── Dock: highlight the section in view ── */
function initActiveLinks() {
  const links = $$<HTMLAnchorElement>(".nav-link, .dock-me");
  const sections = links.map((a) => $(a.getAttribute("href") ?? ""));
  let ticking = false;
  const update = () => {
    let current = -1;
    sections.forEach((section, index) => {
      if (section && section.getBoundingClientRect().top < innerHeight * 0.5) current = index;
    });
    links.forEach((a, index) => {
      a.classList.toggle("is-active", index === current);
      if (index === current) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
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
