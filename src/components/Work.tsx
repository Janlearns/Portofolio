import { useEffect, useMemo, useState, type CSSProperties, type RefObject } from "react";
import type { Project } from "../types";
import { hasPage } from "../lib/projects";
import { Icon, Roll } from "./Icons";
import { Cover } from "./Cover";
import { scrollToTarget } from "../lib/motion";

interface Props {
  projects: Project[];
  visible: number[];
  filter: string;
  setFilter: (value: string) => void;
  query: string;
  setQuery: (value: string) => void;
  onOpen: (index: number) => void;
  searchRef: RefObject<HTMLInputElement | null>;
}

/** Collapsed grid: four usable tiles, then a faded row that hints at the rest. */
const PREVIEW = 4;
const PEEK = 2;

interface TileProps {
  item: Project;
  index: number;
  order: number;
  peek: boolean;
  onOpen: (index: number) => void;
}

function Tile({ item, index, order, peek, onOpen }: TileProps) {
  return (
    <article className={`tile${peek ? " tile--peek" : ""}`} inert={peek} style={{ "--delay": `${(order % 2) * 80}ms` } as CSSProperties}>
      <button type="button" className="tile-media" onClick={() => onOpen(index)} aria-label={`Open ${item.title}`}>
        <Cover title={item.title} category={item.category} slot={order} />
        <span className="tile-view" aria-hidden="true">
          View
        </span>
      </button>
      <div className="tile-caption">
        <div>
          <h3 className="tile-title">
            <button type="button" onClick={() => onOpen(index)}>
              {item.title}
            </button>
          </h3>
          <span className="tile-cat">{item.category}</span>
        </div>
        <div className="tile-links">
          {item.githubLink && (
            <a href={item.githubLink} target="_blank" rel="noopener" className="tile-link" aria-label={`${item.title} on GitHub`}>
              <Icon name="github" size={16} />
            </a>
          )}
          {hasPage(item) && (
            <a href={item.link} target="_blank" rel="noopener" className="tile-link" aria-label={`Open the ${item.title} page in a new tab`}>
              <svg viewBox="0 0 16 16" width={14} height={14} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M4 12 12 4M5.5 4H12v6.5" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Work({ projects, visible, filter, setFilter, query, setQuery, onOpen, searchRef }: Props) {
  const [expanded, setExpanded] = useState(false);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) => counts.set(p.category, (counts.get(p.category) ?? 0) + 1));
    return [["all", projects.length] as const, ...counts.entries()];
  }, [projects]);

  // "/" focuses search from anywhere on the page.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.key !== "/" || target.closest("input, textarea, select") || document.querySelector(".modal.open")) return;
      event.preventDefault();
      searchRef.current?.focus({ preventScroll: true });
      searchRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [searchRef]);

  const filtered = filter !== "all" || !!query;
  const collapsed = !expanded && !filtered && visible.length > PREVIEW + PEEK;
  const shown = collapsed ? visible.slice(0, PREVIEW + PEEK) : visible;

  const reset = () => {
    setQuery("");
    setFilter("all");
    searchRef.current?.focus();
  };

  return (
    <section className="section work" id="work">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">Selected work</h2>
          <p className="section-note reveal" role="status" aria-live="polite">
            {filtered ? `Showing ${visible.length} of ${projects.length} projects.` : "Models, experiments and things that talk back."}
          </p>
        </div>

        <div className="work-controls reveal">
          <div className="filter-pills" role="group" aria-label="Filter projects by category">
            {categories.map(([category, count]) => (
              <button
                key={category}
                type="button"
                className="pill"
                aria-pressed={category === filter}
                onClick={() => setFilter(category)}
              >
                {category === "all" ? "All" : category} <span className="pill-count">{count}</span>
              </button>
            ))}
          </div>
          <div className="search-wrap">
            <label className="search">
              <span className="search-label">Search</span>
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Escape" && setQuery("")}
                placeholder="PyTorch, CNN, RAG"
                aria-keyshortcuts="/"
              />
              <kbd aria-hidden="true">/</kbd>
            </label>
            {filtered && visible.length > 0 && (
              <button type="button" className="text-link" onClick={reset}>
                Reset
              </button>
            )}
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="work-empty">
            <p>
              No project matches{query ? ` “${query}”` : ""}
              {filter !== "all" ? ` in ${filter}` : ""}.
            </p>
            <button type="button" className="btn btn--dark" onClick={reset}>
              <Roll>Show every project</Roll>
            </button>
          </div>
        ) : (
          <div className={`work-grid-wrap${collapsed ? " is-faded" : ""}`}>
            <div className="work-grid">
              {shown.map((index, order) => (
                <Tile
                  key={projects[index].title + index}
                  item={projects[index]}
                  index={index}
                  order={order}
                  peek={collapsed && order >= PREVIEW}
                  onOpen={onOpen}
                />
              ))}
            </div>
            {collapsed && (
              <div className="work-more">
                <p className="work-more-kicker">there’s more</p>
                <button type="button" className="work-more-btn" onClick={() => setExpanded(true)}>
                  See all {visible.length} projects
                </button>
              </div>
            )}
          </div>
        )}
        {expanded && !filtered && visible.length > PREVIEW + PEEK && (
          <div className="work-less">
            <button
              type="button"
              className="btn"
              onClick={() => {
                setExpanded(false);
                scrollToTarget("#work");
              }}
            >
              <Roll>Show fewer projects</Roll>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
