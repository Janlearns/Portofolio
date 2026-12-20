import { useEffect, useRef } from "react";
import { profile } from "../data/profile";
import { Roll } from "./Icons";
import { scrollToTarget } from "../lib/motion";

// Same order as the sections on the page; the active-link logic relies on it.
const NAV = [
  { href: "#services", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#education", label: "Education" },
];
const CONTACT = { href: "#contact", label: "Contact" };

interface Props {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}

export function Header({ menuOpen, setMenuOpen }: Props) {
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", menuOpen);
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
      if (event.key !== "Tab" || !panelRef.current || !toggleRef.current) return;
      const focusable = [toggleRef.current, ...panelRef.current.querySelectorAll<HTMLElement>("a[href]")];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const onResize = () => innerWidth > 760 && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      removeEventListener("resize", onResize);
    };
  }, [menuOpen, setMenuOpen]);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="site-header" id="siteHeader">
        <a href="#top" className="logo" aria-label={`${profile.name}, back to top`}>
          <span className="logo-mark" aria-hidden="true">
            <svg viewBox="0 0 40 40">
              <circle cx="20" cy="20" r="19" />
              <circle className="eye" cx="14" cy="16" r="2.4" />
              <circle className="eye" cx="26" cy="16" r="2.4" />
              <path d="M12 24c2.2 3.4 5 5 8 5s5.8-1.6 8-5" />
            </svg>
          </span>
          <span className="logo-word">{profile.name}</span>
        </a>
        <a href={profile.cv} target="_blank" rel="noopener" className="header-cv text-link">
          Read my CV
        </a>
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="menuPanel"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <span className="menu-toggle-icon" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </header>

      {/* Floating pill nav pinned to the bottom of the screen (tablet & desktop) */}
      <nav className="dock" aria-label="Main navigation">
        <div className="dock-links">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              <Roll>{item.label}</Roll>
            </a>
          ))}
        </div>
        <a href={CONTACT.href} className="dock-me">
          <img src={profile.photo} alt="" width={36} height={36} />
          <span className="dock-cta">
            <Roll>Contact me</Roll>
          </span>
        </a>
      </nav>

      <div ref={panelRef} className="menu-panel" id="menuPanel" data-lenis-prevent aria-hidden={!menuOpen} inert={!menuOpen}>
        <nav aria-label="Mobile navigation">
          {[...NAV, CONTACT].map((item) => (
            <a key={item.href} href={item.href} className="menu-link"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                scrollToTarget(item.href);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="menu-foot">
          {profile.socials.map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noopener">
              {s.name}
            </a>
          ))}
          <a href={profile.cv} target="_blank" rel="noopener">
            Read my CV
          </a>
        </div>
      </div>
    </>
  );
}
