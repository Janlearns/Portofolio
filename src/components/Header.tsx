import { useEffect, useRef } from "react";
import { profile } from "../data/profile";
import { cvUrl } from "../data/extras";
import { scrollToTarget } from "../lib/motion";

// Same order as the sections on the page; the active-link logic relies on it.
export const NAV = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#services", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

interface Props {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}

export function Header({ menuOpen, setMenuOpen }: Props) {
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", menuOpen);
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
    const onResize = () => innerWidth > 900 && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      removeEventListener("resize", onResize);
    };
  }, [menuOpen, setMenuOpen]);

  return (
    <header className="site-header">
      <div className="header-bar">
        <a href="#top" className="logo" aria-label={`${profile.name}, back to top`}>
          <span className="logo-mark" aria-hidden="true">
            R
          </span>
          <span className="logo-word">{profile.name}</span>
        </a>

        <nav className="nav" aria-label="Main navigation">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
          <a href={cvUrl} target="_blank" rel="noopener" className="nav-cv">
            Read my CV
          </a>
        </nav>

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
            <i />
          </span>
        </button>
      </div>

      <div ref={panelRef} className="menu-panel" id="menuPanel" data-lenis-prevent aria-hidden={!menuOpen} inert={!menuOpen}>
        <nav aria-label="Mobile navigation">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="menu-link"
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
          <a href={cvUrl} target="_blank" rel="noopener">
            Read my CV
          </a>
        </div>
      </div>
    </header>
  );
}
