import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Project } from "./types";
import { projects as originalProjects } from "./data/projects";
import { profile } from "./data/profile";
import { matchesQuery, validateProject } from "./lib/projects";
import { initMotion, scrollToTarget, setAmbientPaused, setScrollLock } from "./lib/motion";
import { Header } from "./components/Header";
import { Hero, Services } from "./components/Hero";
import { Preloader } from "./components/Preloader";
import { Work } from "./components/Work";
import { About } from "./components/About";
import { Contact, Education, Footer } from "./components/Sections";
import { ProjectModal } from "./components/ProjectModal";

export function App() {
  const [projects, setProjects] = useState<Project[]>(originalProjects);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toasts, setToasts] = useState<{ id: number; text: string }[]>([]);
  const searchRef = useRef<HTMLInputElement>(null);

  const [paused, setPaused] = useState(false);
  const motion = { paused, onToggle: () => setPaused((p) => !p) };

  useEffect(() => initMotion(), []);
  useEffect(() => setAmbientPaused(paused), [paused]);

  // Projects added with the local admin (public/projects.json) appear first.
  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}projects.json`, { cache: "no-store" })
      .then((r) => {
        if (!r.ok) throw new Error("Projects unavailable");
        return r.json();
      })
      .then((items: unknown) => {
        if (!Array.isArray(items)) throw new Error("Invalid projects");
        const additions = items.map(validateProject);
        setProjects([...additions, ...originalProjects]);
      })
      .catch(() => console.warn("Additional projects unavailable; showing original projects."));
  }, []);

  const visible = useMemo(
    () =>
      projects
        .map((item, index) => ({ item, index }))
        .filter(({ item }) => (filter === "all" || item.category === filter) && matchesQuery(item, query))
        .map(({ index }) => index),
    [projects, filter, query],
  );

  const toast = useCallback((text: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, text }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4500);
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      toast("E-mail address copied");
    } catch {
      toast(`Copying was blocked. Write to ${profile.email}`);
    }
  }, [toast]);

  const pickSkill = (skill: string) => {
    setQuery(skill);
    setFilter("all");
    scrollToTarget("#work");
  };

  const modalOpen = modalIndex !== null;
  useEffect(() => setScrollLock(modalOpen || menuOpen), [modalOpen, menuOpen]);

  return (
    <>
      <a className="skip-link" href="#work">
        Skip to work
      </a>
      <Preloader />

      <div className="page" inert={modalOpen}>
        <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <main id="top" inert={menuOpen}>
          <Hero onCopyEmail={copyEmail} motion={motion} />
          <Services />
          <About
            motion={motion}
            isClickable={(skill) => projects.some((p) => matchesQuery(p, skill))}
            onPickSkill={pickSkill}
            onCopyEmail={copyEmail}
          />
          <Work
            projects={projects}
            visible={visible}
            filter={filter}
            setFilter={setFilter}
            query={query}
            setQuery={setQuery}
            onOpen={setModalIndex}
            searchRef={searchRef}
          />
          <Education />
          <Contact onCopyEmail={copyEmail} />
        </main>
        <div inert={menuOpen}>
          <Footer onNotify={toast} />
        </div>
      </div>

      <ProjectModal
        projects={projects}
        visible={visible}
        index={modalIndex}
        onChange={setModalIndex}
        onClose={() => setModalIndex(null)}
      />

      <div className="toast-container" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="toast">
            {t.text}
          </div>
        ))}
      </div>
    </>
  );
}
