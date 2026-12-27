import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Project } from "./types";
import { projects as originalProjects } from "./data/projects";
import { profile } from "./data/profile";
import { matchesFilter, matchesQuery, validateProject } from "./lib/projects";
import { initMotion, scrollToTarget, setScrollLock } from "./lib/motion";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About, Services } from "./components/About";
import { Work } from "./components/Work";
import { Contact, Education, Footer, Outro } from "./components/Sections";
import { ProjectModal } from "./components/ProjectModal";
import { DemoPage, type Demo } from "./components/DemoPage";

export function App() {
  const [projects, setProjects] = useState<Project[]>(originalProjects);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [demo, setDemo] = useState<Demo | null>(null);
  const [demoOpen, setDemoOpen] = useState(false);
  const [toasts, setToasts] = useState<{ id: number; text: string }[]>([]);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => initMotion(), []);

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
        .filter(({ item }) => matchesFilter(item, filter) && matchesQuery(item, query))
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
    scrollToTarget("#allWork");
  };

  const modalOpen = modalIndex !== null;
  useEffect(() => setScrollLock(modalOpen || menuOpen || demoOpen), [modalOpen, menuOpen, demoOpen]);

  return (
    <>
      <a className="skip-link" href="#work">
        Skip to work
      </a>

      <div className="page" inert={modalOpen}>
        <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <main id="top" inert={menuOpen}>
          <Hero />
          <About />
          <Work
            projects={projects}
            visible={visible}
            filter={filter}
            setFilter={setFilter}
            query={query}
            setQuery={setQuery}
            onOpen={setModalIndex}
            onTry={(next) => {
              setDemo(next);
              setDemoOpen(true);
            }}
            searchRef={searchRef}
          />
          <Services isClickable={(skill) => projects.some((p) => matchesQuery(p, skill))} onPickSkill={pickSkill} />
          <Education />
          <Outro onCopyEmail={copyEmail} />
          <Contact onNotify={toast} />
        </main>
        <div inert={menuOpen}>
          <Footer />
        </div>
      </div>

      <ProjectModal
        projects={projects}
        visible={visible}
        index={modalIndex}
        onChange={setModalIndex}
        onClose={() => setModalIndex(null)}
      />
      <DemoPage demo={demo} open={demoOpen} onClose={() => setDemoOpen(false)} />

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
